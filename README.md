# Korea Unlocked

Weekend quests for K-pop fans visiting Korea. Every city has a difficulty level, from Level 1 Seoul to Level 5 Ulleungdo. Pick a level, open a city, and tap "Show in Korean" to show the place name to a taxi driver.

K-pop 을 좋아해서 한국에 온 외국인을 위한 영문 주말 여행 안내입니다. 서버와 DB 없이 HTML, CSS, JavaScript 로만 만들었습니다.

- 기획 문서: [상위기획서](docs/상위기획서.md), [워크플로우](docs/워크플로우.md), [화면기획서](docs/화면기획서.md), [와이어프레임](docs/와이어프레임.svg)
- 데이터: `data/places.json` (레벨 5개, 도시 6개, 장소 29개. 설명과 팬 팁은 위키백과를 읽고 직접 썼습니다)
- 그림: `art.js` (랜드마크를 SVG 로 직접 그렸습니다)
- 자동 검사: PR 마다 GitHub Actions(`.github/workflows/check.yml`)가 `scripts/check_data.py` 로 데이터를 검사합니다. 내 컴퓨터에서는 `python3 scripts/check_data.py` 로 똑같이 돌립니다.
- 내 컴퓨터에서 보기: 이 폴더에서 `python3 -m http.server 8000` 을 실행하고 http://localhost:8000 을 엽니다.

## 점검 기록 (2026-12-12, 화면기획서 9절)

| 번호 | 점검 | 결과 |
|---|---|---|
| 1 | 색 대비 | 글자와 바탕 짝 30개를 계산했습니다. 글자는 모두 4.5:1 이상(가장 낮은 것이 팁 강조 5.09:1), 별과 초점 테두리는 3:1 이상입니다 |
| 2 | 키보드 | Tab 으로 건너뛰기 링크, 메뉴, 도시 카드로 옮겨 가고 Enter 로 도시를 바꿨습니다. 바꾸면 도시 제목으로 초점이 갑니다 |
| 3 | 공유 주소 | `#busan` 으로 열면 Busan 이 골라진 채로 열리고 탭 제목이 "Busan, Level 2 \| Korea Unlocked"였습니다. 다른 도시를 고른 뒤 뒤로 가기를 누르면 Busan 으로 돌아왔습니다 |
| 4 | 휴대폰 폭 375px | 가로 스크롤이 없었고, 44px 보다 낮은 버튼과 링크가 없었습니다. 메뉴는 휴대폰에서 위에 붙지 않습니다 |
| 5 | 6개 도시 | 6개 도시를 차례로 눌러 장소 카드가 6, 5, 4, 5, 5, 4장(모두 29장) 나오고 모든 카드에 팬 팁이 있었습니다. 화면 글자에서 "coming soon", "not included", "this version", "준비", 옛 이름을 찾았을 때 하나도 없었습니다. 데이터의 설명과 팁 58문장 중 같은 문장은 없었습니다 |
| 6 | Show in Korean | Enter 로 열면 "하회마을"과 "여기로 가 주세요."가 크게 나왔고, Esc 로 닫으면 누른 버튼으로 초점이 돌아왔습니다 |
| 7 | 메뉴, 건너뛰기 | 도시를 고른 뒤 건너뛰기 링크를 눌러도 고른 도시가 그대로였습니다 |
| 8 | 불러오기 실패 | 실패 안내와 "Try again" 버튼이 나왔고, 다시 시도하면 도시 카드가 다시 나왔습니다 |
| 9 | 움직임 줄이기 | `prefers-reduced-motion: reduce` 규칙(애니메이션, 전환, 부드러운 스크롤 끔)이 스타일에 들어 있는 것을 확인했습니다. 설정을 실제로 켠 화면은 보지 않았습니다 |
