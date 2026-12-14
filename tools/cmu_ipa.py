"""CMU Pronouncing Dictionary (ARPAbet, American English) to IPA.

Used only where Wiktionary gives no transcription.
"""
import re

ARPABET = {
    "AA": "ɑ", "AE": "æ", "AO": "ɔ", "AW": "aʊ", "AY": "aɪ", "EH": "e", "EY": "eɪ",
    "IH": "ɪ", "IY": "i", "OW": "oʊ", "OY": "ɔɪ", "UH": "ʊ", "UW": "u",
    "B": "b", "CH": "tʃ", "D": "d", "DH": "ð", "F": "f", "G": "ɡ", "HH": "h", "JH": "dʒ",
    "K": "k", "L": "l", "M": "m", "N": "n", "NG": "ŋ", "P": "p", "R": "r", "S": "s",
    "SH": "ʃ", "T": "t", "TH": "θ", "V": "v", "W": "w", "Y": "j", "Z": "z", "ZH": "ʒ",
}
VARIANT_RE = re.compile(r"\(\d+\)$")


def load_cmu(path):
    """word -> first ARPAbet pronunciation as a list of phones."""
    out = {}
    for line in open(path, encoding="utf-8"):
        parts = line.split("#")[0].split()
        if len(parts) < 2:
            continue
        word = VARIANT_RE.sub("", parts[0])
        out.setdefault(word, parts[1:])
    return out


def arpabet_to_ipa(phones, spelling=""):
    # American "o" as in coffee, college is written ɑ in CMU; Russian-letter
    # transcriptions traditionally show it as "о", so spelled-with-o words get ɒ.
    o_word = "o" in spelling and "a" not in spelling
    stressed_vowels = sum(1 for p in phones if p[-1] == "1")
    out = []
    for p in phones:
        base, stress = (p[:-1], p[-1]) if p[-1].isdigit() else (p, "")
        if base == "AH":
            sym = "ʌ" if stress in ("1", "2") else "ə"
        elif base == "ER":
            sym = "ɝ" if stress in ("1", "2") else "ɚ"
        elif base == "AA" and o_word:
            sym = "ɒ"
        else:
            sym = ARPABET.get(base, "")
        if stress == "1" and len([x for x in phones if x[-1].isdigit()]) > 1 and stressed_vowels:
            sym = "ˈ" + sym
        out.append(sym)
    return "".join(out)


def ipa_for(text, cmu):
    """IPA for a word or phrase; empty if any word is unknown."""
    words = [w for w in re.split(r"[\s-]+", text.lower()) if w]
    pieces = []
    for w in words:
        phones = cmu.get(w)
        if not phones:
            return ""
        pieces.append(arpabet_to_ipa(phones, w))
    return " ".join(pieces)
