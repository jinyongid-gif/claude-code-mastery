# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

HTML, CSS, JavaScript, Tailwind CSS(CDN)로 만든 **빌드 과정이 없는 정적 개발자 웹 이력서**입니다. 콘텐츠와 UI 문구는 한국어입니다. 현재 정보는 자리표시(홍길동, `hong@example.com`)입니다.

## 명령어

빌드, 린트, 테스트 도구는 없습니다(`package.json` 없음).

```bash
python3 -m http.server 8000   # 로컬 확인 (http://localhost:8000)
```

`index.html`을 브라우저로 직접 열어도 동작합니다.

## 아키텍처 (여러 파일을 읽어야 보이는 부분)

### 테마(다크/라이트) 흐름

색상은 세 곳이 맞물려 동작합니다.

1. `css/style.css`의 `:root`(라이트)와 `.dark`(다크)에 RGB 채널 값(`--bg`, `--fg`, `--line` 등)을 정의합니다.
2. `index.html`의 인라인 `tailwind.config`가 이 변수를 `rgb(var(--x) / <alpha-value>)` 형태로 참조해 `bg-surface`, `text-muted` 같은 유틸리티를 만듭니다. 색 값은 여기서 직접 쓰지 않습니다.
3. `<html>`의 `.dark` 클래스가 어느 쪽 값을 쓸지 정합니다.
   - `index.html` `<head>`의 인라인 스크립트가 렌더 전에 실행되어 `.dark`를 붙입니다. 저장값이 `'light'`가 아니면 다크가 기본입니다.
   - `js/main.js`의 `setTheme()`가 토글 버튼을 처리하고 `localStorage('theme')`에 저장하며, `meta[name="theme-color"]`도 갱신합니다.

색을 바꿀 때는 `css/style.css`의 토큰을 먼저 수정하고, 토큰에 없는 새 색이 필요할 때만 `tailwind.config`에 항목을 추가합니다.

### JavaScript와 DOM 연결

`js/main.js`는 하나의 IIFE이며 `var`와 `function`을 쓰는 ES5 스타일입니다. 아래 id/class에 의존하므로 HTML에서 이름을 바꾸면 스크립트도 함께 고쳐야 합니다.

| 훅 | 용도 |
| --- | --- |
| `#theme-toggle` | 다크/라이트 전환 |
| `#menu-toggle`, `#mobile-menu` | 모바일 햄버거 메뉴 |
| `.nav-link`, `main section[id]` | IntersectionObserver로 현재 섹션 내비 강조 (`is-active`) |
| `.reveal` | 스크롤 시 페이드인 (`is-visible`), 모션 축소 설정은 CSS에서 처리 |
| `#copy-email`, `#copy-status` | 이메일 복사 버튼과 상태 메시지 |

### 주의할 중복

- **내비게이션이 두 벌**입니다. 데스크톱(`<nav>` 안 링크)과 모바일 메뉴(`#mobile-menu`의 `<li>`)에 같은 링크가 있으므로 섹션을 추가하거나 이름을 바꾸면 둘 다 수정해야 합니다.
- **이메일 주소가 세 곳**에 있습니다: `js/main.js`의 `EMAIL` 상수, `index.html`의 `mailto:` 링크, 표시 텍스트. 하나를 바꾸면 나머지도 맞춰야 합니다.
- 루트의 `tailwind.config.js`는 비어 있고 사용되지 않습니다. 설정은 `index.html`에만 있습니다.

## 파일 수정 위치

콘텐츠별 수정 위치는 `README.md`의 "내용 수정 방법" 표를 참조하세요. 이 문서에 다시 옮기지 않습니다.

## 관례

- `js/main.js`는 ES5 스타일(`var`, `function`, IIFE)을 유지합니다. 파일 전체를 최신 문법으로 바꾸지 않습니다.
- 스타일은 Tailwind 유틸리티와 `css/style.css`의 토큰을 우선 사용하고, 임의의 hex 값을 흩뿌리지 않습니다.
- 이미지는 `assets/images/`의 SVG 자리표시를 실제 파일로 교체할 때 `index.html`의 `src`도 함께 수정합니다.
