"""Build app data from the CEFR-J word list and the Russian Wiktionary dump.

Usage: python3 -I tools/build_data.py raw/cefrj.csv raw/en.jsonl raw/ru2en.json raw/cmudict.dict docs/data
Writes core.json (A1-B2 words with full cards) and dict.json (every other
English entry, short form, for search).
"""
import csv
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from english_forms import (IRREGULAR_COMPARATIVES, IRREGULAR_PLURALS,  # noqa: E402
                           comparative, plural, verb_forms)
from ipa_ru import ipa_to_russian  # noqa: E402
from manual_translations import MANUAL  # noqa: E402
from cmu_ipa import ipa_for, load_cmu  # noqa: E402

POS_FROM_CEFR = {
    "noun": "n", "verb": "v", "be-verb": "v", "do-verb": "v", "have-verb": "v",
    "modal auxiliary": "modal", "adjective": "adj", "adverb": "adv",
    "preposition": "prep", "pronoun": "pron", "determiner": "det",
    "conjunction": "conj", "number": "num", "interjection": "intj",
    "infinitive-to": "part",
}
POS_FROM_WIKT = {
    "noun": "n", "verb": "v", "adj": "adj", "adv": "adv", "prep": "prep",
    "pron": "pron", "conj": "conj", "num": "num", "intj": "intj", "interj": "intj",
    "phrase": "phr", "article": "det", "particle": "part", "abbrev": "abbr",
    "prefix": "prefix", "suffix": "suffix", "onomatopeia": "intj", "unknown": "",
}
# Wiktionary parts of speech that may stand for a CEFR part of speech.
WIKT_MATCH = {
    "n": {"n"}, "v": {"v"}, "modal": {"v"}, "adj": {"adj"}, "adv": {"adv"},
    "prep": {"prep"}, "pron": {"pron"}, "det": {"det", "pron", "adj", "num"},
    "conj": {"conj"}, "num": {"num"}, "intj": {"intj"}, "part": {"part", "prep"},
}
RELATED_POS = {"существительные": "n", "прилагательные": "adj", "глаголы": "v", "adverb": "adv"}
ARCHAIC_RE = re.compile(r"\b(thee|thou|thy|ye|unto|hath|doth|shalt|thine)\b", re.I)
MIN_DERIVATION_BASE = 4
LATIN_RE = re.compile(r"[A-Za-z]")
CYRILLIC_RE = re.compile(r"[А-Яа-яЁё]")
NAME_GLOSS_RE = re.compile(r"фамилия|личное имя|мужское имя|женское имя|топоним|название (города|реки|штата)", re.I)
WORD_RE = re.compile(r"^[a-z][a-z'-]*$")
MAX_GLOSSES = 5
MAX_GLOSS_LEN = 140
MAX_EXAMPLES = 2
MAX_EXAMPLE_LEN = 140
MAX_FAMILY = 18
MAX_NYMS = 6
DERIVATION_SUFFIXES = ["ness", "ly", "ful", "less", "ment", "er", "or", "ion", "able",
                       "ity", "al", "ish", "ive", "ism", "ist", "hood", "ship", "y"]
DERIVATION_PREFIXES = ["un", "in", "im", "dis", "mis", "re", "over", "under", "ir", "il", "non"]


def clean_gloss(text):
    text = re.sub(r"\s+", " ", text or "").strip(" ;,.")
    if text.count(")") > text.count("("):
        text = text.split(")", 1)[1].strip(" ;,.")
    if not text or text.startswith("?") or len(text) > MAX_GLOSS_LEN:
        return ""
    return text


def load_wiktionary(path):
    entries = {}
    for line in open(path, encoding="utf-8"):
        d = json.loads(line)
        word = d.get("word", "")
        if d.get("lang_code") != "en" or d.get("pos") == "name" or not word:
            continue
        entries.setdefault(word, []).append(d)
    return entries


def first_ipa(records):
    for d in records:
        for s in d.get("sounds", []):
            ipa = s.get("ipa", "")
            if ipa and "plural" not in s.get("tags", []):
                return ipa.strip("[]/")
    return ""


def glosses_of(records):
    out = []
    for d in records:
        for sense in d.get("senses", []):
            for g in sense.get("glosses", []):
                g = clean_gloss(g)
                if g and g not in out:
                    out.append(g)
    return out[:MAX_GLOSSES]


def examples_of(records):
    scored = []
    for rank, d in enumerate(records):
        for sense in d.get("senses", []):
            for ex in sense.get("examples", []):
                text, tr = ex.get("text", "").strip(), ex.get("translation", "").strip()
                if not text or len(text) > MAX_EXAMPLE_LEN or ARCHAIC_RE.search(text):
                    continue
                penalty = (0 if tr else 2) + (3 if ex.get("ref") else 0) + rank * 4
                scored.append((penalty, len(text), [text, tr]))
    scored.sort(key=lambda x: (x[0], x[1]))
    return [s[2] for s in scored[:MAX_EXAMPLES]]


def nyms_of(records, key):
    out = []
    for d in records:
        for item in d.get(key, []):
            w = item.get("word", "")
            if WORD_RE.match(w) and w not in out:
                out.append(w)
    return out[:MAX_NYMS]


def wiktionary_forms(records):
    found = {}
    for d in records:
        for f in d.get("forms", []):
            tags = f.get("tags", [])
            form = f.get("form", "").replace(", ", "/")
            if not WORD_RE.match(form.split("/")[0]):
                continue
            if tags == ["plural"]:
                found["plural"] = form
            elif tags == ["past"]:
                found["past"] = form
            elif tags == ["past", "participle"]:
                found["participle"] = form
    return found


def regular_plural(word):
    if word.endswith(("s", "sh", "ch", "x", "z")):
        return word + "es"
    if word.endswith("y") and len(word) > 1 and word[-2] not in "aeiou":
        return word[:-1] + "ies"
    return word + "s"


def trusted_plural(word, wikt_plural):
    """Wiktionary plurals contain template errors (catchs, deers), so one is used
    only when it follows a known irregular pattern; otherwise the rules decide."""
    if word in IRREGULAR_PLURALS:
        return IRREGULAR_PLURALS[word]
    candidates = set()
    if word.endswith("man"):
        candidates.add(word[:-3] + "men")
    if word.endswith("person"):
        candidates.add(word[:-6] + "people")
    if word.endswith("child"):
        candidates.add(word + "ren")
    if word.endswith("f"):
        candidates.add(word[:-1] + "ves")
    if word.endswith("fe"):
        candidates.add(word[:-2] + "ves")
    if word.endswith("is"):
        candidates.add(word[:-2] + "es")
    if word.endswith("us"):
        candidates.add(word[:-2] + "i")
    if word.endswith(("on", "um")):
        candidates.add(word[:-2] + "a")
    if word.endswith("o"):
        candidates.add(word + "es")
    first = wikt_plural.split("/")[0]
    if first in candidates:
        return wikt_plural
    return plural(word)


def plausible_irregular(word, form):
    """Wiktionary verb forms carry template errors (rubed, anticipateed). A form is
    kept only when it looks like a real irregular one: forsook, strode, cut."""
    first = form.split("/")[0]
    if not first or not WORD_RE.match(first) or len(first) < 3 or first[:2] != word[:2]:
        return ""
    if first != word and first.startswith(word):
        return ""
    if first.endswith("ed") or (first.endswith("d") and first.startswith(word[:-1])):
        return ""
    return form


def build_forms(word, pos, records):
    if " " in word:
        return [], False
    wikt = wiktionary_forms(records)
    if pos in ("v", "modal"):
        if pos == "modal":
            return [], False
        forms, irregular = verb_forms(word)
        past = plausible_irregular(word, wikt.get("past", ""))
        if not irregular and past:
            participle = plausible_irregular(word, wikt.get("participle", "")) or past
            forms[1][1], forms[2][1] = past, participle
            irregular = True
        return forms, irregular
    if pos == "n":
        form = trusted_plural(word, wikt.get("plural", ""))
        return [["мн. число", form]], form != regular_plural(word)
    if pos in ("adj", "adv") and (pos == "adj" or word in ("well", "badly", "far", "fast", "hard", "late", "early", "soon")):
        comp, sup = comparative(word)
        if pos == "adv" and comp.startswith("more "):
            return [], False
        return [["сравн. степень", comp], ["превосх. степень", sup]], word in IRREGULAR_COMPARATIVES
    return [], False


def dict_forms(word, poses, records):
    """Compact forms for the search dictionary: verb forms, or an irregular plural."""
    if " " in word or not WORD_RE.match(word):
        return ""
    verb_records = [d for d in records if d["pos"] == "verb"]
    if "v" in poses:
        forms, _ = build_forms(word, "v", verb_records or records)
        return "|".join(f[1] for f in forms)
    if "n" in poses:
        wikt_plural = wiktionary_forms(records).get("plural", "")
        if wikt_plural and wikt_plural != plural(word):
            return "pl:" + wikt_plural
    return ""


def related_links(records):
    """Yields (word, pos or '') morphologically related to the entry."""
    for d in records:
        for item in d.get("related", []):
            tags = item.get("raw_tags", []) + item.get("tags", [])
            pos = next((RELATED_POS[t] for t in tags if t in RELATED_POS), "")
            yield item.get("word", ""), pos
        for item in d.get("derived", []):
            yield item.get("word", ""), ""


def shares_stem(a, b):
    stem_a, stem_b = a[:max(3, min(5, len(a) - 1))], b[:max(3, min(5, len(b) - 1))]
    return stem_a in b or stem_b in a


def candidate_derivations(word):
    if len(word) < MIN_DERIVATION_BASE:
        return set()
    bases = {word}
    if word.endswith("y"):
        bases.add(word[:-1] + "i")
    if word.endswith("e"):
        bases.add(word[:-1])
    out = {b + s for b in bases for s in DERIVATION_SUFFIXES}
    out |= {p + word for p in DERIVATION_PREFIXES}
    return out


def main(cefr_path, wikt_path, ru2en_path, cmu_path, out_dir):
    wikt = load_wiktionary(wikt_path)
    ru2en = json.load(open(ru2en_path, encoding="utf-8"))
    cmu = load_cmu(cmu_path)

    def ipa_of(word, records):
        return first_ipa(records) or ipa_for(word, cmu)

    def translations(word, records, pos=""):
        found = glosses_of(records)
        if found:
            return found
        reverse = ru2en.get(word, [])[:4]
        if reverse:
            return [", ".join(reverse)]
        manual = MANUAL.get(f"{word}:{pos}")
        return [manual] if manual else []

    def pos_of(word):
        for d in wikt.get(word, []):
            p = POS_FROM_WIKT.get(d["pos"], "")
            if p and p != "phr":
                return p
        return ""

    def short_gloss(word):
        g = glosses_of(wikt.get(word, []))
        return g[0][:50] if g else ""

    # Graph of related words in both directions.
    graph = {}
    for word, records in wikt.items():
        if not WORD_RE.match(word):
            continue
        for other, _ in related_links(records):
            if WORD_RE.match(other) and other in wikt and other != word and shares_stem(word, other):
                graph.setdefault(word, set()).add(other)
                graph.setdefault(other, set()).add(word)

    rows = list(csv.DictReader(open(cefr_path, encoding="utf-8")))
    core, core_level, seen = [], {}, set()
    for row in rows:
        variants = [v.strip() for v in row["headword"].split("/") if v.strip()]
        pos = POS_FROM_CEFR.get(row["pos"].strip())
        if not variants or not pos or row["CEFR"] not in ("A1", "A2", "B1", "B2"):
            continue
        word = next((v for v in variants if v in wikt), variants[0])
        key = (word, pos)
        if key in seen:
            continue
        seen.add(key)
        core_level.setdefault(word, row["CEFR"])
        core.append((word, pos, row["CEFR"]))

    out_core = []
    for idx, (word, pos, level) in enumerate(core):
        records = wikt.get(word, [])
        matched = [d for d in records if POS_FROM_WIKT.get(d["pos"], "") in WIKT_MATCH[pos]]
        matched.sort(key=lambda d: -len(d.get("senses", [])))
        use = matched or records
        forms, irregular = build_forms(word, pos, use)

        family = set(graph.get(word, set()))
        for first in list(family):
            family |= {w for w in graph.get(first, set()) if shares_stem(word, w)}
        family |= {c for c in candidate_derivations(word) if c in wikt}
        family.discard(word)
        ranked = sorted(family, key=lambda w: (w not in core_level, len(w), w))[:MAX_FAMILY]
        fam = [[w, pos_of(w), short_gloss(w), core_level.get(w, "")] for w in ranked]

        out_core.append({
            "id": idx, "w": word, "p": pos, "l": level, "ipa": ipa_of(word, use), "ru": ipa_to_russian(ipa_of(word, use)),
            "tr": translations(word, use, pos), "ex": examples_of(use), "f": forms, "irr": irregular,
            "fam": [f for f in fam if f[2]], "syn": nyms_of(use, "synonyms"),
            "ant": nyms_of(use, "antonyms"),
        })

    core_words = {e["w"] for e in out_core}
    out_dict = []
    for word in set(wikt) | {w for w in ru2en if WORD_RE.match(w)}:
        records = wikt.get(word, [])
        if word in core_words or len(word) > 40 or not LATIN_RE.search(word) or CYRILLIC_RE.search(word):
            continue
        g = translations(word, records)[:3]
        if not g or all(NAME_GLOSS_RE.search(x) for x in g):
            continue
        poses = sorted({POS_FROM_WIKT.get(d["pos"], "") for d in records} - {""})
        out_dict.append([word, ",".join(poses), ipa_to_russian(ipa_of(word, records)),
                         "; ".join(g)[:160], dict_forms(word, poses, records)])
    out_dict.sort(key=lambda r: r[0].lower())

    os.makedirs(out_dir, exist_ok=True)
    with open(os.path.join(out_dir, "core.json"), "w", encoding="utf-8") as fh:
        json.dump(out_core, fh, ensure_ascii=False, separators=(",", ":"))
    with open(os.path.join(out_dir, "dict.json"), "w", encoding="utf-8") as fh:
        json.dump(out_dict, fh, ensure_ascii=False, separators=(",", ":"))
    no_tr = sum(1 for e in out_core if not e["tr"])
    print(f"core: {len(out_core)} words, {no_tr} without translation; dict: {len(out_dict)} entries")


if __name__ == "__main__":
    main(*sys.argv[1:6])
