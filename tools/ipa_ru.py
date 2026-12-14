"""Approximate Russian-letter transcription of English IPA, e.g. dɪˈsaɪd -> дисáйд.

Russian letters cannot show every English sound; this is the conventional
school-style approximation. The stressed vowel gets an acute accent.
"""
import unicodedata

ACUTE = "́"
# Longest symbols first, so diphthongs win over single vowels.
VOWELS = [
    ("aɪə", "айэ"), ("aʊə", "ауэ"), ("eɪ", "эй"), ("aɪ", "ай"), ("ɔɪ", "ой"), ("aʊ", "ау"),
    ("əʊ", "оу"), ("əu", "оу"), ("oʊ", "оу"), ("ɪə", "иэ"), ("eə", "эа"), ("ɛə", "эа"), ("ʊə", "уэ"),
    ("ɝ", "ёр"), ("ɚ", "эр"), ("ɜ", "ё"), ("iː", "и"), ("uː", "у"), ("ɑː", "а"), ("ɔː", "о"),
    ("ɪ", "и"), ("i", "и"), ("e", "е"), ("ɛ", "е"), ("æ", "э"), ("ɑ", "а"), ("ɒ", "о"),
    ("ɔ", "о"), ("ʊ", "у"), ("u", "у"), ("ʌ", "а"), ("ə", "э"), ("ɐ", "а"), ("a", "а"),
    ("o", "о"), ("ɵ", "о"), ("ɘ", "э"), ("y", "ю"),
]
CONSONANTS = [
    ("tʃ", "ч"), ("dʒ", "дж"), ("ʧ", "ч"), ("ʤ", "дж"), ("ŋk", "нк"), ("ŋɡ", "нг"), ("ŋg", "нг"),
    ("ŋ", "нг"), ("θ", "с"), ("ð", "з"), ("ʃ", "ш"), ("ʒ", "ж"), ("p", "п"), ("b", "б"),
    ("t", "т"), ("d", "д"), ("k", "к"), ("ɡ", "г"), ("g", "г"), ("f", "ф"), ("v", "в"),
    ("s", "с"), ("z", "з"), ("h", "х"), ("x", "х"), ("m", "м"), ("n", "н"), ("l", "л"),
    ("ɫ", "л"), ("r", "р"), ("ɹ", "р"), ("ɾ", "т"), ("w", "у"), ("ʍ", "у"), ("c", "к"),
]
# j + vowel -> iotated letter.
IOTATED = {"у": "ю", "а": "я", "е": "е", "э": "е", "о": "ё", "ё": "ё"}
SKIP = set("ːˑ.()[]/ʔ'̩̯͡‿̃")
RU_VOWELS = set("аеёиоуыэюя")


def _tokens(ipa):
    """Splits IPA into (kind, russian) tokens; kind is 'v', 'c', 'j' or 'stress'."""
    i, out = 0, []
    while i < len(ipa):
        ch = ipa[i]
        if ch in "ˈ'":
            out.append(("stress", ""))
            i += 1
            continue
        if ch == " ":
            out.append(("space", " "))
            i += 1
            continue
        if ch == "j":
            out.append(("j", ""))
            i += 1
            continue
        if ch in SKIP or ch == "ˌ" or unicodedata.combining(ch):
            i += 1
            continue
        for table, kind in ((VOWELS, "v"), (CONSONANTS, "c")):
            match = next((pair for pair in table if ipa.startswith(pair[0], i)), None)
            if match:
                out.append((kind, match[1]))
                i += len(match[0])
                break
        else:
            i += 1
    return out


def ipa_to_russian(ipa):
    if not ipa:
        return ""
    ipa = ipa.split(",")[0].strip()
    tokens = _tokens(ipa)
    result, stress_next, prev = [], False, None
    for idx, (kind, ru) in enumerate(tokens):
        if kind == "stress":
            stress_next = True
            continue
        if kind == "space":
            result.append(" ")
            prev = None
            continue
        if kind == "j":
            nxt = next((t for t in tokens[idx + 1:] if t[0] != "stress"), None)
            if nxt and nxt[0] == "v" and nxt[1][0] in IOTATED:
                prev = "j-after-c" if prev == "c" else "j"
                continue
            result.append("й")
            prev = "c"
            continue
        if kind == "v":
            if prev in ("j", "j-after-c"):
                if prev == "j-after-c":
                    result.append("ь")
                ru = IOTATED[ru[0]] + ru[1:]
            elif ru[0] == "е" and prev != "c":
                ru = "э" + ru[1:]
            if stress_next:
                ru = ru[0] + ACUTE + ru[1:]
                stress_next = False
        result.append(ru)
        prev = kind
    return "".join(result)


if __name__ == "__main__":
    for sample in ["dɪˈsaɪd", "gəu", "ˈhæpi", "ʧaɪld", "ˈmjuːzɪk", "ðə", "θɪŋk", "jes",
                   "ˈwɪndəʊ", "bɜːd", "dɪˈsɪʒn", "ˈjuːʒuəl", "ˈkɒmpjuːtə", "ɪkˈspɪərɪəns"]:
        print(sample, "→", ipa_to_russian(sample))
