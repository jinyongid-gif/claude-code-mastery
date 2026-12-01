# 개발자 웹 이력서

HTML, CSS, JavaScript, Tailwind CSS로 만든 정적 개발자 웹 이력서입니다. 빌드 과정 없이 바로 실행할 수 있습니다.

## 사용 기술

- HTML5 (시맨틱 태그)
- Tailwind CSS (CDN)
- JavaScript (ES6+)

## 주요 기능

- 반응형 레이아웃 (모바일 / 태블릿 / 데스크톱)
- 다크 모드 기본 적용, 토글로 라이트 모드 전환 (선택 값은 `localStorage`에 저장)
- 모바일 햄버거 메뉴
- 현재 보고 있는 섹션 내비게이션 하이라이트
- 스크롤 시 섹션 페이드인 (모션 축소 설정 시 비활성화)
- 이메일 복사 버튼
- SNS 링크 섹션 (GitHub, YouTube, Instagram, LinkedIn, X, Blog)

## 실행 방법

### 방법 1: 파일 바로 열기

`index.html`을 브라우저로 열면 됩니다.

### 방법 2: 로컬 서버 실행 (권장)

```bash
python3 -m http.server 8000
```

브라우저에서 `http://localhost:8000` 으로 접속합니다.

## 내용 수정 방법

| 수정할 내용 | 위치 |
| --- | --- |
| 이름, 직무, 소개, 연락처 | `index.html` Header 섹션 |
| 자기소개 | `index.html` About 섹션 |
| 기술 스택 | `index.html` Skills 섹션의 `skill-badge` 항목 |
| 경력 / 프로젝트 / 학력 | `index.html` Experience, Projects, Education 섹션 |
| SNS 주소 | `index.html` SNS 섹션의 각 `<a href="...">` |
| 이메일 주소 | `index.html`의 `mailto:` 링크 및 `js/main.js`의 `EMAIL` 상수 |
| 프로필 사진 | `assets/images/profile.svg`를 실제 사진(`.jpg`/`.png`)으로 교체하고 `index.html`의 `src` 수정 |
| 프로젝트 스크린샷 | `assets/images/project-1.svg`, `project-2.svg`를 실제 이미지로 교체 |
| 이력서 PDF | `assets/files/`에 파일 추가 후 링크 연결 |
| 색상 / 스타일 | 색상 토큰은 `css/style.css`의 `:root`(라이트) / `.dark`(다크), 폰트와 Tailwind 확장은 `index.html`의 `tailwind.config` 블록 |

## 배포 방법

정적 파일이므로 아래 서비스에 그대로 올리면 됩니다.

- **GitHub Pages**: 저장소 Settings → Pages → Branch를 `main` 루트로 지정
- **Netlify**: 저장소를 연결하거나 프로젝트 폴더를 드래그 앤 드롭

## 폴더 구조

```
.
├── index.html          # 메인 이력서 페이지
├── css/
│   └── style.css       # 커스텀 스타일
├── js/
│   └── main.js         # 동작 스크립트
├── assets/
│   ├── images/         # 프로필 사진, 프로젝트 썸네일
│   └── files/          # 이력서 PDF 등
├── ROADMAP.md          # 개발 로드맵
└── README.md
```
