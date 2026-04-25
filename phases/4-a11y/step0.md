# Step 0: modal-a11y

## 읽어야 할 파일

먼저 아래 파일들을 읽고 프로젝트의 아키텍처와 설계 의도를 파악하라:

- `docs/ARCHITECTURE.md`
- `docs/ADR.md`
- `src/components/ui/ProjectModal.tsx` — 현재 모달 구현 전체 확인
- `src/components/ui/ProjectList.tsx` — 모달을 여는 쪽 확인 (onClose 콜백 등)
- `phases/4-a11y/index.json` — step 상태 확인

## 작업

`ProjectModal`에 WAI-ARIA 다이얼로그 패턴을 적용한다.

### 1. role / aria 속성 추가

모달 컨테이너(`motion.div`)에 아래 속성을 추가한다:

```tsx
role="dialog"
aria-modal="true"
aria-labelledby="modal-title"
```

모달 제목 `<h2>`에 `id="modal-title"` 추가.

### 2. 초기 focus 이동

모달이 열릴 때 닫기 버튼으로 focus를 이동한다.

```tsx
// 닫기 버튼에 ref 추가
const closeRef = useRef<HTMLButtonElement>(null)

useEffect(() => {
  closeRef.current?.focus()
  // ... 기존 overflow·keydown 로직 유지
}, [onClose, onPrev, onNext])
```

### 3. focus trap 구현

모달 내부에서 Tab / Shift+Tab 키가 모달 밖으로 나가지 않도록 한다.
라이브러리 없이 직접 구현한다.

- `useEffect` 안의 keydown 핸들러에 Tab 키 처리 추가
- 모달 내 focusable 요소 목록: `button`, `a[href]`, `[tabindex]:not([tabindex="-1"])`
- Tab: 마지막 요소에서 첫 번째로 순환
- Shift+Tab: 첫 번째 요소에서 마지막으로 순환

### 4. 모달 닫힌 후 focus 복귀

모달을 열었던 프로젝트 카드 버튼으로 focus가 돌아와야 한다.

`ProjectList.tsx`에서 모달을 열 때 `triggerRef`를 모달에 전달하거나,
`document.activeElement`를 저장 후 `closeModal` 시 `.focus()` 호출한다.

```tsx
// ProjectModal.tsx
interface ProjectModalProps {
  // 기존 props 유지
  triggerRef?: React.RefObject<HTMLElement>
}

// onClose 시 triggerRef?.current?.focus() 호출
```

### 5. 이전/다음 버튼 aria-label 추가

```tsx
<button aria-label="이전 프로젝트" ...>
<button aria-label="다음 프로젝트" ...>
```

## Acceptance Criteria

```bash
npm run build
npm test
```

## 검증 절차

1. `role="dialog"`, `aria-modal="true"`, `aria-labelledby` 적용됐는가?
2. 모달 열릴 때 닫기 버튼으로 focus가 이동하는가?
3. Tab 키가 모달 안에서 순환하는가?
4. 모달 닫힌 후 카드 버튼으로 focus가 복귀하는가?
5. `phases/4-a11y/index.json` step 0 업데이트:
   - 성공 → `"status": "completed"`, `"summary": "산출물 한 줄 요약"`
   - 차단 → `"status": "blocked"`, `"blocked_reason": "구체적 사유"` 후 즉시 중단

## 금지사항

- focus-trap-react 등 외부 라이브러리를 설치하지 마라. 의존성 최소화.
- 기존 Escape 키, Arrow 키 동작을 깨뜨리지 마라.
- 기존 테스트를 깨뜨리지 마라.
