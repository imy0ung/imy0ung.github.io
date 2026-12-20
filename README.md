# 정진영 포트폴리오 홈페이지 (github.io)

## 폴더 구조
```
index.html            메인 페이지 (한 페이지 요약)
projects/beacon.html  BEACON 상세 페이지
style.css             공통 디자인 (색은 맨 위 :root 변수만 바꾸면 됨)
main.js               화면에 보이는 영상만 재생하는 코드
images/               사진·그림
videos/               짧은 루프 영상 (5~10초)
files/                CV PDF
```

## 채워 넣을 것 (HTML에서 `TODO`로 검색)
| 위치 | 할 일 |
|---|---|
| BEACON 상태 표시 | 재투고하면 index.html·beacon.html·Publications의 "재투고 준비 중" / "resubmission in preparation"을 "Under Review"로 변경 |
| beacon.html "My Role" | 실제 기여 범위에 맞게 수정 |
| `og:image` | 배포 후 전체 주소로 변경 (카톡·슬랙 링크 미리보기용) |

## 영상 파일 이름 (이 이름으로 `videos/`에 넣으면 자동으로 나옵니다)
| 파일 | 상태 | 들어갈 곳 |
|---|---|---|
| `field_spot1~3.mp4`, `field_scout1.mp4` | ✅ 들어감 | 메인 Field Tests, BEACON 상세 페이지 |
| `beacon_teaser.mp4` | ✅ 들어감 | 메인 BEACON 카드 (Spot 화장실 찾기 성공 구간 10초) |
| `elevator_robot.mp4` | ✅ 들어감 | 메인 층간 배송 로봇 카드 (LIMO + Scout 나란히, 12초) |
| `elevator_limo_full.mp4` · `elevator_scout_full.mp4` · `elevator_system.mp4` | ✅ 들어감 | 층간 배송 카드의 전체 영상 링크 |
| `vln_robot.mp4` · `vln_map.mp4` | ✅ 들어감 | 메인 VLN 카드 (주행 영상 + 지도 화면 링크) |
| `xai_zson.mp4` | ✅ 들어감 | 메인 경량 ZSON 카드 (RGB + XAI 유사도 지도, 1.5배속) |

Point-DiNO·PPO 카드는 포스터 그림(`images/point_dino.jpg`, `images/ppo.jpg`)을 쓰고, 포스터 PDF는 `files/`에 있습니다.
영상이 없으면 그 자리에 파일 이름 안내가 보이고, 넣는 순간 영상으로 바뀝니다.
필요 없는 카드는 `<article class="project"> ... </article>` 통째로 지우면 됩니다.

### 영상 압축 (ffmpeg)
```bash
# 5~10초 루프용: 가로 960px, 소리 제거, 약 1~4MB
ffmpeg -ss 00:00:12 -t 8 -i 원본.mp4 -vf "scale=960:-2,fps=30" -an \
  -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart videos/beacon_teaser.mp4
```
- `-ss` 시작 시점, `-t` 길이(초). 파일이 5MB를 넘으면 `-crf` 숫자를 28~30으로 올리세요.
- GitHub는 파일 하나가 100MB를 넘으면 올라가지 않고, 사이트 전체는 1GB 이하로 유지해야 합니다.

## 배포
1. GitHub에서 저장소를 **`아이디.github.io`** 라는 이름으로 만들기 (Public)
2. 이 폴더의 파일을 전부 올리기 (웹에서 드래그 앤 드롭으로도 가능)
3. Settings → Pages → Branch를 `main` / `/ (root)`로 지정 후 Save
4. 1~2분 뒤 `https://아이디.github.io` 접속해서 확인

## 미리보기
`index.html`을 브라우저로 바로 열어도 확인할 수 있습니다.
