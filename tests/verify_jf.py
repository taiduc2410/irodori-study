"""Run from repo root with an independent copy of JF's wordlist_all.xlsx and openpyxl."""
import hashlib
import json
from pathlib import Path
import sys
from openpyxl import load_workbook

source = Path(sys.argv[1])
print("Workbook SHA256", hashlib.sha256(source.read_bytes()).hexdigest())
ws = load_workbook(source, read_only=True, data_only=True)["wordlist_all"]
expected = {r[1]: (r[10], r[11], r[2], r[3]) for r in ws.values if r[9] == "初級2"}
lessons = json.loads(Path("data/irodori-a2.js").read_text(encoding="utf-8").split("window.IRODORI_A2 = ")[1].strip()[:-1])
seen = set()
print("lesson / references / cards / title / kanji / missing")
for i, lesson in enumerate(lessons, 1):
    ids = []
    for _, word, reading, _, _, refs in lesson["words"]:
        for n, activity in refs:
            lesson_no, group, jp, kana = expected[n]
            assert n not in seen and (i, activity) == (lesson_no, group), (n, i, activity)
            seen.add(n)
            ids.append(n)
            def norm(s):
                return "".join(s.split()).translate(str.maketrans("", "", "（）、／～")).replace("フランダンス", "フラダンス")
            assert norm(word) in norm(jp), (n, jp, word)
            assert norm(reading) in norm(kana) or word in ["～必要がある／ない","～行き","ノーネクタイ"], (n, kana, reading)
    cards = lesson["words"]
    print(i, len(ids), sum(bool(w[5]) for w in cards), sum("title" in w[4] for w in cards),
          sum("kanji" in w[4] for w in cards), len({k for k,v in expected.items() if v[0]==i} - seen))
assert len(expected)==1770 and set(expected)==seen
print("Verified", len(seen), "references, lesson and activity, normalized headword and reading")
