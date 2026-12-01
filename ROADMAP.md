# 개발자 웹 이력서 개발 로드맵

HTML, CSS, JavaScript, Tailwind CSS로 만드는 개발자 웹 이력서 프로젝트의 개발 계획입니다.
각 단계는 체크리스트로 진행 상황을 관리합니다.

---

## 1. 목표

- 개발자 본인의 경력, 기술 스택, 프로젝트를 한 페이지로 보여주는 정적 웹 이력서 제작
- 데스크톱과 모바일 모두에서 보기 좋은 반응형 레이아웃 구현
- 별도 빌드 서버 없이 정적 호스팅(GitHub Pages, Netlify 등)에 바로 배포 가능하게 구성

## 2. 기술 스택

| 영역 | 기술 | 비고 |
| --- | --- | --- |
| 마크업 | HTML5 | 시맨틱 태그 사용 (`header`, `main`, `section`, `footer`) |
| 스타일 | Tailwind CSS | CDN 또는 CLI 방식 중 선택 |
| 동작 | JavaScript (ES6+) | 다크 모드 토글, 메뉴 토글, 스크롤 효과 등 |
| 배포 | GitHub Pages / Netlify | 정적 파일 호스팅 |

## 3. 예상 폴더 구조

```
claude-code-mastery/
├── index.html          # 메인 이력서 페이지
├── css/
│   └── style.css       # Tailwind 입력 파일 및 커스텀 스타일
├── js/
│   └── main.js         # 동작 스크립트
├── assets/
│   ├── images/         # 프로필 사진, 프로젝트 썸네일
│   └── files/          # 이력서 PDF 등
├── ROADMAP.md
└── README.md
```

## 4. 이력서 콘텐츠 구성 (일반 템플릿)

| 섹션 | 내용 |
| --- | --- |
| Header | 이름, 직무(예: Frontend Developer), 한 줄 소개, 연락처, GitHub/Blog 링크 |
| About | 자기소개 3~4문장, 관심 분야 |
| Skills | 언어 / 프레임워크 / 도구 / 기타로 분류한 기술 스택 |
| Experience | 회사명, 직무, 재직 기간, 주요 업무 3~5개 |
| Projects | 프로젝트명, 설명, 사용 기술, 담당 역할, 링크 (2~4개) |
| Education | 학교, 전공, 기간 |
| Contact | 이메일, GitHub, LinkedIn 등 |

> 실제 정보는 `index.html`의 텍스트를 직접 교체하거나, 추후 `js/data.js`에 데이터를 분리해 관리할 수 있습니다.

---

## 5. 단계별 개발 계획

### Phase 0. 준비 (환경 설정)

- [ ] Git 저장소 초기화 및 `.gitignore` 작성 (`node_modules`, `dist` 등)
- [ ] Tailwind CSS 설정 방식 결정
  - [ ] 방식 A: CDN 스크립트 로드 (가장 간단, 학습/프로토타입용)
  - [ ] 방식 B: Tailwind CLI 또는 npm으로 빌드 (운영 배포 권장)
- [ ] 폴더 구조 생성 (`css/`, `js/`, `assets/`)
- [ ] 이력서에 쓸 실제 자료 정리 (프로필 사진, 경력, 프로젝트 목록)

### Phase 1. 마크업 (HTML 구조)

- [ ] `index.html` 기본 골격 작성 (`<!DOCTYPE html>`, `meta viewport`, `title`, `description`)
- [ ] 섹션별 시맨틱 구조 작성
  - [ ] Header (이름, 직무, 연락처)
  - [ ] About
  - [ ] Skills
  - [ ] Experience
  - [ ] Projects
  - [ ] Education
  - [ ] Contact / Footer
- [ ] 각 섹션에 `id` 부여 (내비게이션 앵커 링크용)
- [ ] 접근성 기본 점검 (이미지 `alt`, 제목 계층 `h1 → h2 → h3`, 링크 텍스트)

### Phase 2. 스타일링 (Tailwind CSS)

- [ ] 디자인 방향 정하기 (컬러 팔레트 2~3색, 폰트 1~2종)
- [ ] Tailwind 설정 파일에 색상/폰트 커스텀 값 등록 (`tailwind.config.js` 또는 CDN 설정 블록)
- [ ] 공통 레이아웃 적용
  - [ ] 최대 너비 컨테이너 (`max-w-4xl mx-auto px-4`)
  - [ ] 섹션 간 여백 및 구분선
- [ ] 컴포넌트 스타일링
  - [ ] Skills 뱃지 (`rounded-full`, `bg-*`, `text-*`)
  - [ ] Experience / Projects 카드 (`shadow`, `hover:` 효과)
  - [ ] 링크 및 버튼 hover / focus 스타일
- [ ] 반응형 대응 (`sm:`, `md:`, `lg:` 브레이크포인트)
  - [ ] 모바일 (375px 기준) 레이아웃 확인
  - [ ] 태블릿 / 데스크톱 레이아웃 확인
- [ ] 커스텀 CSS가 필요한 부분만 `css/style.css`에 작성

### Phase 3. 동작 (JavaScript)

- [ ] 모바일 내비게이션 메뉴 토글 (햄버거 버튼)
- [ ] 부드러운 스크롤 및 현재 섹션 내비게이션 하이라이트
- [ ] 다크 모드 토글
  - [ ] 사용자 선택을 `localStorage`에 저장
  - [ ] 저장값이 없으면 `prefers-color-scheme` 값 사용
- [ ] 이메일 복사 버튼 (클릭 시 클립보드 복사 + 안내 문구)
- [ ] (선택) 스킬 바 / 경력 항목 스크롤 애니메이션 (`IntersectionObserver`)
- [ ] 콘솔 에러 없이 동작하는지 확인

### Phase 4. 콘텐츠 완성

- [ ] 실제 프로필 정보 입력
- [ ] 프로젝트 2~4개 상세 내용 작성 (문제 → 해결 → 결과 형식 권장)
- [ ] 프로젝트 스크린샷 또는 썸네일 추가 (`assets/images/`)
- [ ] 오탈자 및 링크 유효성 점검
- [ ] 이력서 PDF 다운로드 링크 준비 (선택)

### Phase 5. 품질 점검

- [ ] 브라우저 호환성 확인 (Chrome, Safari, Firefox)
- [ ] 반응형 확인 (모바일 / 태블릿 / 데스크톱)
- [ ] 접근성 점검 (키보드 탐색, 대비율, 스크린리더 기본 확인)
- [ ] 성능 점검 (이미지 최적화, 불필요한 스크립트 제거)
- [ ] HTML 유효성 검사 (W3C Validator)
- [ ] Lighthouse 점수 확인 (Performance / Accessibility / SEO)
- [ ] SEO 기본 메타 태그 (`title`, `description`, Open Graph)

### Phase 6. 배포

- [ ] 빌드 결과 확인 (Tailwind CLI 사용 시 `css/output.css` 생성)
- [ ] GitHub 저장소에 push
- [ ] GitHub Pages 또는 Netlify에 배포
- [ ] 배포 URL에서 최종 동작 확인
- [ ] README.md에 배포 링크, 실행 방법, 사용 기술 정리

### Phase 7. 유지보수 및 확장 (선택)

- [ ] 경력 / 프로젝트가 추가될 때마다 콘텐츠 업데이트
- [ ] 다국어 지원 (한국어 / 영어)
- [ ] 블로그 또는 포트폴리오 페이지 추가
- [ ] 방문자 통계 연동 (Google Analytics 등, 개인정보 정책 확인 필요)

---

## 6. 완료 기준 (Definition of Done)

- 모든 섹션이 데스크톱과 모바일에서 깨지지 않고 표시됨
- 다크 모드 토글과 모바일 메뉴가 정상 동작함
- Lighthouse Accessibility 점수 90점 이상
- 배포 URL로 접속해 모든 링크가 동작함
- 콘솔 에러가 없음

## 7. 진행 현황

| 단계 | 상태 |
| --- | --- |
| Phase 0. 준비 | 🔄 진행 중 (폴더 구조 완료, Git 초기화 미진행) |
| Phase 1. 마크업 | ✅ 완료 (SNS 섹션 포함) |
| Phase 2. 스타일링 | ✅ 완료 |
| Phase 3. 동작 | ✅ 완료 |
| Phase 4. 콘텐츠 | 🔄 진행 중 (더미 데이터 입력됨, 실제 정보 교체 필요) |
| Phase 5. 품질 점검 | ⬜ 미진행 |
| Phase 6. 배포 | ⬜ 미진행 |

> 상태 표기: ⬜ 미진행 · 🔄 진행 중 · ✅ 완료
