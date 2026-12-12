"""data/places.json 을 검사한다. GitHub Actions 와 내 컴퓨터에서 똑같이 돈다.

- 레벨, 도시, 장소마다 꼭 있어야 할 값이 비어 있지 않은지
- 레벨 1-5 에 도시가 하나 이상 있는지, 모든 도시에 장소가 있는지
- 같은 설명이나 같은 팬 팁이 두 번 나오지 않는지
- 참고 자료(source) 주소가 실제로 열리는지 (--offline 이면 건너뜀)
"""
import json
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "data" / "places.json"
NEED = {
    "levels": ["level", "name", "rule"],
    "cities": ["id", "name", "nameKo", "level", "landmark", "tagline", "there", "around", "english", "vibe"],
    "places": ["city", "name", "nameKo", "kind", "desc", "tip", "source"],
}
LANDMARKS = {"tower", "bridge", "busstop", "hallasan", "mask", "ferry"}

errors = []


def bad(msg):
    errors.append(msg)
    print(f"::error::{msg}")


def opens(url):
    req = urllib.request.Request(url, method="GET", headers={"User-Agent": "weekend-places-check/1.0 (GitHub Actions)"})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=20) as res:
                return res.status
        except urllib.error.HTTPError as e:
            if e.code in (429, 503) and attempt < 2:
                time.sleep(2 + attempt * 3)
                continue
            return e.code
        except Exception as e:  # 연결 실패
            if attempt < 2:
                time.sleep(2)
                continue
            return str(e)


def main():
    offline = "--offline" in sys.argv
    data = json.loads(DATA.read_text(encoding="utf-8"))

    for group, keys in NEED.items():
        for i, item in enumerate(data.get(group, [])):
            label = item.get("name") or item.get("id") or f"{group}[{i}]"
            for k in keys:
                if item.get(k) in (None, ""):
                    bad(f"{group}: {label} 에 {k} 가 없습니다")

    levels = {l["level"] for l in data["levels"]}
    if levels != {1, 2, 3, 4, 5}:
        bad(f"레벨은 1-5 가 모두 있어야 합니다. 지금: {sorted(levels)}")

    ids = {c["id"] for c in data["cities"]}
    for c in data["cities"]:
        if c.get("level") not in levels:
            bad(f"cities: {c['name']} 의 level {c.get('level')} 이 levels 에 없습니다")
        if c.get("landmark") not in LANDMARKS:
            bad(f"cities: {c['name']} 의 landmark '{c.get('landmark')}' 그림이 art.js 에 없습니다")
    for lv in sorted(levels):
        if not any(c["level"] == lv for c in data["cities"]):
            bad(f"레벨 {lv} 에 도시가 없습니다")
    for c in data["cities"]:
        if not any(p["city"] == c["id"] for p in data["places"]):
            bad(f"{c['name']} 에 장소가 없습니다")
    for p in data["places"]:
        if p.get("city") not in ids:
            bad(f"places: {p.get('name')} 의 city '{p.get('city')}' 가 cities 에 없습니다")

    for key in ("desc", "tip"):
        seen = {}
        for p in data["places"]:
            t = p.get(key)
            if t in seen:
                bad(f"places: {p['name']} 의 {key} 가 {seen[t]} 와 같습니다")
            seen[t] = p["name"]

    if offline:
        print("주소 검사는 건너뜁니다(--offline).")
    else:
        for p in data["places"]:
            status = opens(p["source"])
            if status != 200:
                bad(f"places: {p['name']} 의 source 가 열리지 않습니다 ({status}) {p['source']}")
            time.sleep(0.3)

    print(f"레벨 {len(data['levels'])}개, 도시 {len(data['cities'])}개, 장소 {len(data['places'])}개를 검사했습니다.")
    if errors:
        print(f"문제 {len(errors)}개")
        sys.exit(1)
    print("문제 없음")


if __name__ == "__main__":
    main()
