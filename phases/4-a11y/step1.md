# Step 1: interactive-a11y

## 읽어야 할 파일

먼저 아래 파일들을 읽고 프로젝트의 아키텍처와 설계 의도를 파악하라:

- `docs/ARCHITECTURE.md`
- `docs/ADR.md`
- `src/components/ui/ProjectList.tsx` — 프로젝트 카드 버튼 구조 확인
- `src/components/ui/TechStackClient.tsx` — 필터 탭 구조 확인
- `src/components/layout/Nav.tsx` — 모바일 메뉴 구조 확인
- `src/components/ui/TechIcon.tsx` — 아이콘 컴포넌트 확인
- `src/app/layout.tsx` — skip nav 추가 위치 확인
- `phases/4-a11y/index.json` — step 0 summary 확인 후 작업

이전 step에서 만들어진 코드를 꼼꼼히 읽고, 설계 의도를 이해한 뒤 작업하라.

## 작업

모달 외 인터랙티브 요소 전반의 접근성을 개선한다.

### 1. Skip Navigation 링크 추가 (`src/app/layout.tsx`)

키보드 사용자가 Nav를 건너뛰고 바로 본문으로 이동할 수 있도록 한다.

```tsx
<a
  href="#main-content"
  className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-surface focus:border focus:border-line focus:rounded-lg focus:text-sm focus:font-mono"
>
  본문으로 바로가기
</a>
```

메인 콘텐츠 영역(`<main>` 또는 page.tsx의 최상위 요소)에 `id="main-content"` 추가.

### 2. 프로젝트 카드 aria-label (`src/components/ui/ProjectList.tsx`)

```tsx
<motion.button
  aria-label={project.title}
  ...
>
```

### 3. TechStack 탭 ARIA (`src/components/ui/TechStackClient.tsx`)

탭 패턴(`role="tablist"`, `role="tab"`)을 적용한다.

- 탭 컨테이너에 `role="tablist"`
- 각 탭 버튼에 `role="tab"`, `aria-selected={active === category}`
- 탭 패널에 `role="tabpanel"`, `aria-label` 또는 `aria-labelledby`

### 4. Nav 모바일 메뉴 focus 관리 (`src/components/layout/Nav.tsx`)

모바일 메뉴가 열릴 때 첫 번째 메뉴 항목으로 focus를 이동한다.

```tsx
const firstItemRef = useRef<HTMLAnchorElement>(null)

useEffect(() => {
  if (isOpen) firstItemRef.current?.focus()
}, [isOpen])
```

### 5. cursor: pointer 보완

인터랙티브하지만 pointer cursor가 없는 요소를 확인하고 `cursor-pointer` 클래스를 추가한다.

- TechStack 탭 버튼
- 더보기 버튼 (이미 있는지 확인 후 추가)

## Acceptance Criteria

```bash
npm run build
npm test
```

## 검증 절차

1. Tab 키로 페이지 탐색 시 "본문으로 바로가기" 링크가 나타나는가?
2. 프로젝트 카드 버튼에 aria-label이 있는가?
3. TechStack 탭에 role="tablist", role="tab" 적용됐는가?
4. 모바일 메뉴 열릴 때 첫 번째 항목으로 focus가 이동하는가?
5. `phases/4-a11y/index.json` step 1 업데이트:
   - 성공 → `"status": "completed"`, `"summary": "산출물 한 줄 요약"`
   - 차단 → `"status": "blocked"`, `"blocked_reason": "구체적 사유"` 후 즉시 중단

## 금지사항

- TechStack 탭의 기존 필터 동작 로직을 변경하지 마라. ARIA 속성만 추가한다.
- Nav의 기존 스크롤 동작 및 스타일을 변경하지 마라.
- 기존 테스트를 깨뜨리지 마라.
