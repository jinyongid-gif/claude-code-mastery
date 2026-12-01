# 계획: 개발자 웹 이력서 다크 모던 리디자인

## Context
현재 `index.html`은 `max-w-3xl` 단일 컬럼에 indigo 포인트와 얇은 `border-t` 구분선만 쓰는 기본 템플릿 느낌입니다. 요청은 (1) 다크모드, (2) 레이아웃·간격 일관성, (3) 모던하고 세련된 스타일입니다. Dribbble 레퍼런스는 빈 응답(HTTP 202, 본문 0자)이라 열 수 없었습니다. 사용자와 합의한 방향은 다음과 같습니다.

- 스타일: **다크 + 미니멀 모노톤** (무채색 중심, 포인트 컬러 최소화)
- 다크 범위: **다크가 기본, 라이트/다크 토글 유지**
- 레이아웃: **와이드(`max-w-6xl`) + 히어로 재구성**, 콘텐츠와 섹션 구성은 유지

레퍼런스 스크린샷을 나중에 받으면 토큰(색·반경·간격)만 조정하면 되도록 디자인 토큰을 한곳에 모읍니다.

## 사전 확인된 문제
- `css/style.css`는 `<link>`로 로드되는 일반 CSS인데 `@apply`를 씁니다. Tailwind Play CDN은 `<style type="text/tailwindcss">` 블록만 처리하므로 `.card`, `.skill-badge`, `.sns-card` 스타일이 적용되지 않았을 가능성이 큽니다. 코드만 읽고 내린 판단이라 브라우저에서 한 번 확인합니다. 어느 쪽이든 새 CSS는 `@apply` 없이 순수 CSS + CSS 변수로 작성합니다.
- `tailwind.config.js`는 0바이트이고 CDN 방식에서는 쓰이지 않습니다. 설정은 `index.html`의 `tailwind.config` 블록에 두고 이 파일은 건드리지 않습니다.

## 디자인 시스템 (토큰)
`css/style.css`의 `:root`(라이트)와 `.dark`(다크)에 RGB 채널 변수로 정의하고, `index.html`의 `tailwind.config.theme.extend.colors`에서 `rgb(var(--x) / <alpha-value>)`로 매핑합니다. 마크업에는 `dark:` 이중 클래스 대신 `bg-bg text-fg border-line` 같은 시맨틱 클래스만 씁니다.

| 토큰 | 다크 | 라이트 |
| --- | --- | --- |
| `bg` | `#09090b` | `#fafafa` |
| `surface` | `#111113` | `#ffffff` |
| `surface-2` (hover) | `#18181b` | `#f4f4f5` |
| `line` / `line-strong` | `#27272a` / `#3f3f46` | `#e4e4e7` / `#d4d4d8` |
| `fg` | `#fafafa` | `#09090b` |
| `muted` | `#a1a1aa` | `#52525b` |
| `subtle` | `#8b8b95` (대비 4.5:1 이상 확보) | `#71717a` |

- 포인트는 `fg` 자체(주 버튼은 흰 배경+검정 글자)로 하고, 색은 "Available" 상태 점의 emerald 하나만 허용합니다.
- 반경: 카드 `16px`(`rounded-2xl`), 이미지 `12px`, 버튼·뱃지 `full`. 이 세 가지만 씁니다.
- 간격은 8px 배수만 사용합니다. 섹션 세로 패딩은 `py-16 md:py-24`, 섹션 제목과 본문 사이는 `mb-12`, 카드 padding은 `p-6`, 카드 gap은 `gap-6`로 전 섹션 통일합니다.
- 컨테이너는 `max-w-6xl px-6`으로 헤더, main, 푸터가 모두 같은 폭을 씁니다.
- 폰트는 Pretendard Variable(jsDelivr, 한글+영문)을 본문에, JetBrains Mono(Google Fonts)를 eyebrow·날짜·태그 라벨에 씁니다. `preconnect`와 시스템 폰트 fallback을 둡니다.
- 타이포는 h1 `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-4xl font-semibold tracking-tight`, 본문 `text-base leading-7 text-muted`입니다.
- 섹션 헤더 패턴을 하나로 통일합니다. eyebrow(`01 — About`, mono, `text-xs uppercase tracking-widest text-subtle`) 다음에 h2가 옵니다.
- 배경 장식은 히어로 상단에 흰색 6% 투명도의 radial glow와 아주 옅은 격자 패턴을 둡니다. 모두 모노톤입니다.

## 변경 파일

### 1. `index.html` (마크업·클래스 전면 정리, 콘텐츠 텍스트는 유지)
- `<head>`: 폰트 링크 추가, `theme-color` 메타 추가, Tailwind 설정에 색 토큰 매핑과 `fontFamily` 추가.
- 다크 기본 적용: 깜빡임 방지 스크립트를 `saved ? saved === 'dark' : true`로 바꿔 저장값이 없으면 다크로 시작합니다. 시스템 설정은 더 이상 따르지 않습니다.
- 헤더: 고정, `bg/80 backdrop-blur`, 하단 1px `line`, 내부 `max-w-6xl`. 로고는 `HK.dev`에 점 하나를 붙입니다. 활성 링크는 `fg`로 표시합니다. 테마 토글과 햄버거는 40px 원형 고스트 버튼으로 맞춥니다.
- Hero(`lg:grid-cols-[1.2fr_1fr]`):
  - 왼쪽: "Available for work" 칩, 대형 h1(홍길동), 직무, 소개문, CTA 2개(주: Contact, 보조: GitHub), 하단 통계 3개(5년+ 경력 / 12+ 프로젝트 / 40% 로딩 개선). 숫자는 기존 경력·프로젝트 내용에서 가져옵니다.
  - 오른쪽: 프로필 이미지를 `rounded-3xl` 테두리 프레임과 은은한 glow 안에 배치합니다. 모바일에서는 위로 올라오며 크기를 줄입니다.
- About: 데스크톱은 `lg:grid-cols-3`(왼쪽 제목, 오른쪽 `col-span-2` 본문). 관심 분야는 별도 뱃지 줄로 분리합니다.
- Skills: 4개 그룹을 `sm:grid-cols-2 lg:grid-cols-4` 카드로 배치하고 뱃지는 테두리형 pill입니다.
- Experience: 타임라인을 유지하되 카드 안에서 날짜(mono)를 좌측 열로 둡니다. 현재 직장 점은 `fg`, 과거 직장 점은 `line-strong`입니다.
- Projects: 현재 프로젝트가 2개뿐이라 `md:grid-cols-2` 큰 카드로 구성합니다(가짜 프로젝트를 추가해 3열을 채우지 않습니다). 이미지는 `aspect-video`, 호버 시 이미지 `scale-105`와 테두리 강조를 줍니다. 기술 태그는 mono 소형 pill, 링크는 화살표 아이콘 포함입니다.
- Education: 같은 카드 패턴 1개에 섹션 헤더 패턴을 동일하게 적용합니다.
- SNS: `grid-cols-2 sm:grid-cols-3 lg:grid-cols-6`, 높이가 같은 아이콘 카드입니다.
- Contact: 중앙 정렬 대형 패널(`rounded-3xl`, glow). 헤딩, 이메일 주 버튼, "이메일 복사" 보조 버튼 순서입니다.
- Footer: `max-w-6xl` 안에서 좌측 저작권, 우측 "맨 위로" 링크를 둡니다.
- 유지할 훅(JS·접근성): `#theme-toggle`, `#menu-toggle`, `#mobile-menu`, `#copy-email`, `#copy-status`, `.nav-link`, `.reveal`, `section[id]`, 각 `aria-*`와 `alt`.

### 2. `css/style.css` (재작성, `@apply` 제거)
- `:root`/`.dark` 토큰 변수, `color-scheme`, `body` 기본 색과 폰트.
- 컴포넌트 클래스: `.card`, `.skill-badge`, `.sns-card`, `.btn-primary`, `.btn-ghost`, `.eyebrow`, `.section`, `.hero-glow`를 순수 CSS로 작성합니다.
- 기존 유지: `.reveal` 페이드인(stagger용 `--d` 지연 변수 추가), `.nav-link.is-active`(색 대신 `fg`와 하단 점), `prefers-reduced-motion` 처리, `scroll-margin-top`.
- `:focus-visible` 링을 전역 통일합니다(`fg` 2px, offset은 `bg`).
- 트랜지션은 200ms ease로 통일합니다.

### 3. `assets/images/profile.svg`, `project-1.svg`, `project-2.svg` (재색상)
- 현재 indigo·fuchsia 파스텔 배경은 모노톤 다크와 충돌합니다. zinc 계열(`#18181b`, `#27272a`, `#3f3f46`, 밝은 포인트 `#fafafa`)로 다시 칠합니다. 형태와 `aria-label`은 유지합니다.

### 4. `js/main.js` (기능 변경 없음, 소규모)
- 동작은 그대로 둡니다. `setTheme`에서 `meta[name=theme-color]` 값만 함께 갱신하는 한 줄을 추가합니다.

### 5. `README.md` (문구 수정)
- "저장값이 없으면 시스템 설정 사용"을 "기본 다크, 토글로 변경 가능"으로 고칩니다. 색상 수정 위치를 `css/style.css` 토큰으로 안내합니다.

변경하지 않는 파일: `tailwind.config.js`, `ROADMAP.md`, `test.txt`, `test2.txt`, `welcome.txt`.

## 구현 순서
1. `css/style.css` 토큰과 컴포넌트 클래스 작성
2. `index.html` 헤드·Tailwind 설정·다크 기본 스크립트
3. 헤더 → Hero → 나머지 섹션 → Footer 순으로 마크업 교체
4. SVG 3개 재색상
5. `main.js` 한 줄, README 문구

## 검증
- `python3 -m http.server 8000`으로 띄우고 브라우저로 확인합니다(브라우저 자동화 도구가 있으면 스크린샷까지 확인).
- 뷰포트 375 / 768 / 1280px에서 다크와 라이트 모두 확인합니다. 가로 스크롤이 없고, 섹션 간격과 컨테이너 폭이 모두 같아야 합니다.
- 첫 방문(localStorage 비움)에 다크로 시작하고, 토글 후 새로고침해도 선택이 유지되는지 봅니다. 깜빡임이 없어야 합니다.
- 햄버거 메뉴 열기·닫기, 스크롤에 따른 활성 링크, 페이드인, 이메일 복사 동작을 확인합니다. 콘솔 에러는 0건이어야 합니다.
- 키보드 Tab 이동 시 모든 대화형 요소에 포커스 링이 보여야 합니다. `prefers-reduced-motion` 환경에서 애니메이션이 꺼지는지 확인합니다.
- 본문과 muted 텍스트의 대비가 4.5:1 이상인지 확인합니다(`muted` `#a1a1aa` on `#09090b`는 약 8:1).
- `css/style.css`에 `@apply`가 남아 있지 않은지 `grep`으로 확인합니다.
