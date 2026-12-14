"""Rule-based English inflection with irregular exceptions.

Wiktionary covers forms only partly, so every word also gets forms built by
spelling rules; the tables below override the rules for irregular words.
"""

IRREGULAR_VERBS = {
    # base: (past, past participle)
    "arise": ("arose", "arisen"), "awake": ("awoke", "awoken"), "be": ("was/were", "been"),
    "bear": ("bore", "born/borne"), "beat": ("beat", "beaten"), "become": ("became", "become"),
    "begin": ("began", "begun"), "bend": ("bent", "bent"), "bet": ("bet", "bet"),
    "bind": ("bound", "bound"), "bite": ("bit", "bitten"), "bleed": ("bled", "bled"),
    "blow": ("blew", "blown"), "break": ("broke", "broken"), "breed": ("bred", "bred"),
    "bring": ("brought", "brought"), "broadcast": ("broadcast", "broadcast"),
    "build": ("built", "built"), "burn": ("burnt/burned", "burnt/burned"),
    "burst": ("burst", "burst"), "buy": ("bought", "bought"), "cast": ("cast", "cast"),
    "catch": ("caught", "caught"), "choose": ("chose", "chosen"), "cling": ("clung", "clung"),
    "come": ("came", "come"), "cost": ("cost", "cost"), "creep": ("crept", "crept"),
    "cut": ("cut", "cut"), "deal": ("dealt", "dealt"), "dig": ("dug", "dug"),
    "do": ("did", "done"), "draw": ("drew", "drawn"), "dream": ("dreamt/dreamed", "dreamt/dreamed"),
    "drink": ("drank", "drunk"), "drive": ("drove", "driven"), "eat": ("ate", "eaten"),
    "fall": ("fell", "fallen"), "feed": ("fed", "fed"), "feel": ("felt", "felt"),
    "fight": ("fought", "fought"), "find": ("found", "found"), "flee": ("fled", "fled"),
    "fling": ("flung", "flung"), "fly": ("flew", "flown"), "forbid": ("forbade", "forbidden"),
    "forecast": ("forecast", "forecast"), "foresee": ("foresaw", "foreseen"),
    "forget": ("forgot", "forgotten"), "forgive": ("forgave", "forgiven"),
    "freeze": ("froze", "frozen"), "get": ("got", "got/gotten"), "give": ("gave", "given"),
    "go": ("went", "gone"), "grind": ("ground", "ground"), "grow": ("grew", "grown"),
    "hang": ("hung", "hung"), "have": ("had", "had"), "hear": ("heard", "heard"),
    "hide": ("hid", "hidden"), "hit": ("hit", "hit"), "hold": ("held", "held"),
    "hurt": ("hurt", "hurt"), "keep": ("kept", "kept"), "kneel": ("knelt", "knelt"),
    "know": ("knew", "known"), "lay": ("laid", "laid"), "lead": ("led", "led"),
    "lean": ("leant/leaned", "leant/leaned"), "leap": ("leapt/leaped", "leapt/leaped"),
    "learn": ("learnt/learned", "learnt/learned"), "leave": ("left", "left"),
    "lend": ("lent", "lent"), "let": ("let", "let"), "lie": ("lay", "lain"),
    "light": ("lit", "lit"), "lose": ("lost", "lost"), "make": ("made", "made"),
    "mean": ("meant", "meant"), "meet": ("met", "met"), "mislead": ("misled", "misled"),
    "mistake": ("mistook", "mistaken"), "misunderstand": ("misunderstood", "misunderstood"),
    "overcome": ("overcame", "overcome"), "overhear": ("overheard", "overheard"),
    "oversleep": ("overslept", "overslept"), "overtake": ("overtook", "overtaken"),
    "pay": ("paid", "paid"), "prove": ("proved", "proven/proved"), "put": ("put", "put"),
    "quit": ("quit", "quit"), "read": ("read", "read"), "rebuild": ("rebuilt", "rebuilt"),
    "rid": ("rid", "rid"), "ride": ("rode", "ridden"), "ring": ("rang", "rung"),
    "rise": ("rose", "risen"), "run": ("ran", "run"), "saw": ("sawed", "sawn/sawed"),
    "say": ("said", "said"), "see": ("saw", "seen"), "seek": ("sought", "sought"),
    "sell": ("sold", "sold"), "send": ("sent", "sent"), "set": ("set", "set"),
    "sew": ("sewed", "sewn/sewed"), "shake": ("shook", "shaken"), "shed": ("shed", "shed"),
    "shine": ("shone", "shone"), "shoot": ("shot", "shot"), "show": ("showed", "shown"),
    "shrink": ("shrank", "shrunk"), "shut": ("shut", "shut"), "sing": ("sang", "sung"),
    "sink": ("sank", "sunk"), "sit": ("sat", "sat"), "sleep": ("slept", "slept"),
    "slide": ("slid", "slid"), "smell": ("smelt/smelled", "smelt/smelled"),
    "speak": ("spoke", "spoken"), "speed": ("sped", "sped"), "spell": ("spelt/spelled", "spelt/spelled"),
    "spend": ("spent", "spent"), "spill": ("spilt/spilled", "spilt/spilled"),
    "spin": ("spun", "spun"), "spit": ("spat", "spat"), "split": ("split", "split"),
    "spoil": ("spoilt/spoiled", "spoilt/spoiled"), "spread": ("spread", "spread"),
    "spring": ("sprang", "sprung"), "stand": ("stood", "stood"), "steal": ("stole", "stolen"),
    "stick": ("stuck", "stuck"), "sting": ("stung", "stung"), "stink": ("stank", "stunk"),
    "strike": ("struck", "struck"), "strive": ("strove", "striven"), "swear": ("swore", "sworn"),
    "sweep": ("swept", "swept"), "swell": ("swelled", "swollen"), "swim": ("swam", "swum"),
    "swing": ("swung", "swung"), "take": ("took", "taken"), "teach": ("taught", "taught"),
    "tear": ("tore", "torn"), "tell": ("told", "told"), "think": ("thought", "thought"),
    "throw": ("threw", "thrown"), "tread": ("trod", "trodden"), "undergo": ("underwent", "undergone"),
    "understand": ("understood", "understood"), "undertake": ("undertook", "undertaken"),
    "undo": ("undid", "undone"), "upset": ("upset", "upset"), "wake": ("woke", "woken"),
    "wear": ("wore", "worn"), "weave": ("wove", "woven"), "weep": ("wept", "wept"),
    "win": ("won", "won"), "wind": ("wound", "wound"), "withdraw": ("withdrew", "withdrawn"),
    "withstand": ("withstood", "withstood"), "write": ("wrote", "written"),
    "bid": ("bid", "bid"), "knit": ("knitted/knit", "knitted/knit"), "stride": ("strode", "stridden"),
    "wed": ("wed/wedded", "wed/wedded"), "plead": ("pleaded/pled", "pleaded/pled"),
    "dive": ("dived/dove", "dived"), "sow": ("sowed", "sown/sowed"), "seek": ("sought", "sought"),
    "slay": ("slew", "slain"), "forsake": ("forsook", "forsaken"), "dwell": ("dwelt", "dwelt"),
    "sling": ("slung", "slung"), "slink": ("slunk", "slunk"), "wring": ("wrung", "wrung"),
    "smite": ("smote", "smitten"), "thrive": ("thrived/throve", "thrived/thriven"), "cleave": ("cleft/cleaved", "cleft/cleaved"),
    "slit": ("slit", "slit"), "inlay": ("inlaid", "inlaid"), "spellbind": ("spellbound", "spellbound"), "spit": ("spat", "spat"), "stave": ("stove/staved", "stove/staved"),
}

# Verbs made from an irregular verb with a prefix keep its forms: overthrow -> overthrew.
VERB_PREFIXES = ("re", "over", "under", "out", "mis", "fore", "with", "up", "be", "un", "inter", "co")


def irregular_verb(verb):
    if verb in IRREGULAR_VERBS:
        return IRREGULAR_VERBS[verb]
    for prefix in VERB_PREFIXES:
        base = verb[len(prefix):]
        if verb.startswith(prefix) and len(base) >= 2 and base in IRREGULAR_VERBS:
            past, participle = IRREGULAR_VERBS[base]
            add = lambda forms: "/".join(prefix + f for f in forms.split("/"))  # noqa: E731
            return add(past), add(participle)
    return None, None

IRREGULAR_PLURALS = {
    "child": "children", "man": "men", "woman": "women", "person": "people",
    "foot": "feet", "tooth": "teeth", "goose": "geese", "mouse": "mice",
    "ox": "oxen", "sheep": "sheep", "fish": "fish", "deer": "deer", "series": "series",
    "species": "species", "aircraft": "aircraft", "crisis": "crises",
    "analysis": "analyses", "thesis": "theses", "hypothesis": "hypotheses",
    "phenomenon": "phenomena", "criterion": "criteria", "medium": "media/mediums",
    "datum": "data", "cactus": "cacti", "fungus": "fungi", "nucleus": "nuclei",
    "knife": "knives", "wife": "wives", "life": "lives", "leaf": "leaves",
    "half": "halves", "wolf": "wolves", "shelf": "shelves", "thief": "thieves",
    "loaf": "loaves", "calf": "calves", "self": "selves", "scarf": "scarves",
    "potato": "potatoes", "tomato": "tomatoes", "hero": "heroes", "echo": "echoes",
    "volcano": "volcanoes", "photo": "photos", "piano": "pianos", "radio": "radios",
    "kilo": "kilos", "video": "videos", "zoo": "zoos",
    "businessman": "businessmen", "fireman": "firemen", "policeman": "policemen",
    "salesman": "salesmen", "chairman": "chairmen", "postman": "postmen",
    "spokesman": "spokesmen", "gentleman": "gentlemen", "fisherman": "fishermen",
}

IRREGULAR_COMPARATIVES = {
    "good": ("better", "best"), "well": ("better", "best"), "bad": ("worse", "worst"),
    "badly": ("worse", "worst"), "far": ("further/farther", "furthest/farthest"),
    "little": ("less", "least"), "many": ("more", "most"), "much": ("more", "most"),
    "old": ("older/elder", "oldest/eldest"),
}

VOWELS = set("aeiou")
# Stressed final syllable verbs that double the last consonant: refer -> referred.
DOUBLING_EXCEPTIONS_LONG = {
    "admit", "commit", "control", "occur", "omit", "permit", "prefer", "refer",
    "regret", "submit", "transfer", "forget", "begin", "upset", "equip", "compel",
    "expel", "patrol", "propel", "rebel", "acquit", "deter", "incur", "recur",
}
NO_DOUBLE_FINALS = set("wxy")


def _is_cvc(word):
    """Ends consonant-vowel-consonant, e.g. stop, plan."""
    if len(word) < 3:
        return False
    a, b, c = word[-3], word[-2], word[-1]
    return a not in VOWELS and b in VOWELS and c not in VOWELS and c not in NO_DOUBLE_FINALS


def _doubles(word):
    if word in DOUBLING_EXCEPTIONS_LONG:
        return True
    syllables = sum(1 for i, ch in enumerate(word)
                    if ch in VOWELS and (i == 0 or word[i - 1] not in VOWELS))
    return syllables == 1 and _is_cvc(word)


def third_person(verb):
    if verb in ("have",):
        return "has"
    if verb in ("go", "do"):
        return verb + "es"
    if verb.endswith(("s", "sh", "ch", "x", "z", "o")):
        return verb + "es"
    if verb.endswith("y") and len(verb) > 1 and verb[-2] not in VOWELS:
        return verb[:-1] + "ies"
    return verb + "s"


def past_regular(verb):
    if verb.endswith("ic"):
        return verb + "ked"  # panic -> panicked
    if verb.endswith("e"):
        return verb + "d"
    if verb.endswith("y") and len(verb) > 1 and verb[-2] not in VOWELS:
        return verb[:-1] + "ied"
    if _doubles(verb):
        return verb + verb[-1] + "ed"
    return verb + "ed"


def ing_form(verb):
    if verb == "be":
        return "being"
    if verb.endswith("ie"):
        return verb[:-2] + "ying"
    if verb.endswith("ic"):
        return verb + "king"
    if verb.endswith("e") and not verb.endswith(("ee", "ye", "oe")) and len(verb) > 2:
        return verb[:-1] + "ing"
    if _doubles(verb):
        return verb + verb[-1] + "ing"
    return verb + "ing"


def plural(noun):
    if noun in IRREGULAR_PLURALS:
        return IRREGULAR_PLURALS[noun]
    if noun.endswith(("s", "sh", "ch", "x", "z")):
        return noun + "es"
    if noun.endswith("y") and len(noun) > 1 and noun[-2] not in VOWELS:
        return noun[:-1] + "ies"
    return noun + "s"


def comparative(adj):
    """Returns (comparative, superlative)."""
    if adj in IRREGULAR_COMPARATIVES:
        return IRREGULAR_COMPARATIVES[adj]
    syllables = sum(1 for i, ch in enumerate(adj)
                    if ch in VOWELS | {"y"} and (i == 0 or adj[i - 1] not in VOWELS | {"y"}))
    short = syllables == 1 or (syllables == 2 and adj.endswith("y"))
    if not short or adj.endswith(("ed", "ing", "ful", "less", "ous", "ive", "al")):
        return ("more " + adj, "most " + adj)
    if adj.endswith("e"):
        return (adj + "r", adj + "st")
    if adj.endswith("y") and adj[-2] not in VOWELS:
        return (adj[:-1] + "ier", adj[:-1] + "iest")
    if _is_cvc(adj) and syllables == 1:
        return (adj + adj[-1] + "er", adj + adj[-1] + "est")
    return (adj + "er", adj + "est")


def verb_forms(verb):
    past, participle = irregular_verb(verb)
    regular = past is None
    if regular:
        past = participle = past_regular(verb)
    forms = [
        ["he/she/it", third_person(verb) if verb != "be" else "is"],
        ["Past Simple", past],
        ["Past Participle (V3)", participle],
        ["-ing", ing_form(verb)],
    ]
    return forms, not regular
