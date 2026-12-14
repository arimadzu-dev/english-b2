"""Reverse index from the Russian Wiktionary: English word -> Russian headwords
whose translation lists name it. Fills translations missing from English entries.

Usage: gzcat raw/ruwikt.jsonl.gz | python3 -I tools/extract_ru_to_en.py raw/ru2en.json
"""
import json
import sys

MAX_PER_WORD = 6


def main(out_path):
    index = {}
    for line in sys.stdin:
        if '"lang_code": "ru"' not in line or '"translations"' not in line:
            continue
        d = json.loads(line)
        if d.get("lang_code") != "ru" or d.get("pos") == "name":
            continue
        for t in d.get("translations", []):
            if t.get("lang_code") != "en":
                continue
            for en in t.get("word", "").split(","):
                en = en.strip()
                if not en:
                    continue
                bucket = index.setdefault(en, [])
                if d["word"] not in bucket and len(bucket) < MAX_PER_WORD:
                    bucket.append(d["word"])
    with open(out_path, "w", encoding="utf-8") as fh:
        json.dump(index, fh, ensure_ascii=False)
    print(len(index), "English words")


if __name__ == "__main__":
    main(sys.argv[1])
