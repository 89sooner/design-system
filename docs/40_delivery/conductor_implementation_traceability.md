# Conductor Design System 구현 추적 원장

> 상태: review | 버전: v1.06 | 갱신일: 2026-12-22

## 1. 목적과 갱신 규칙

이 문서는 문서와 코드를 잇는 살아있는 원장이다. **REL-001이 완료되었다.** WP-001 ~ WP-007이 `done`이며, `@conductor-by-89soone/tokens`가 토큰 소스·빌드 파이프라인·`buildTokens`·`checkContrast`·`lint:tokens`를 모두 제공한다. WP를 완료할 때마다 코딩 에이전트가 이 문서를 갱신한다.

**REL-001 종료 기준 충족 근거** (2026-07-10, 클린 체크아웃에서 실행):

| 게이트 | 결과 |
| --- | --- |
| `pnpm lint` / `lint:deps` / `build` / `typecheck` / `test` / `lint:tokens` / `check:contrast` | 7개 전부 exit 0 |
| 테스트 | 278 passed / 17 files |
| 빌드 시간 | 6.5초 (NFR-001 예산 180초) |
| 토큰 산출 | 276 정의 → 테마 블록당 CSS 202 선언(다크·명시 라이트·OS 라이트 폴백), `tokens.{js,d.ts,json}`, `breakpoints.{js,d.ts}` |
| 대비 검사 | 다크·라이트 각 40/40, 합계 80/80 통과, 미달 0건, 제외 165 토큰 (M-3, FR-A11Y-004 AC-1 충족) |
| 산출 `.d.ts`의 `any` | 0건 (M-6) |

WP-010이 라이트 팔레트와 테마 결정 CSS를 추가해 두 테마를 전제하는 AC를 검증했다. 문서 사이트의 테마 토글 및 SSR 인라인 스니펫 소비는 WP-018 범위다.

- 커밋과 PR 본문에 `Refs: WP-### FR-<AREA>-###` 줄을 남긴다. 관련 FR이 여러 개면 공백으로 나열한다.
- WP를 완료하면 §2 WP 상태 표의 상태를 `todo`에서 `in_progress`를 거쳐 `done`으로 갱신하고, 커밋/PR·검증 결과·갱신일 열을 채운다.
- WP가 구현한 FR은 §3 매핑 표에서 상태를 `not_started`에서 `implemented` 또는 `verified`로 갱신하고 구현 모듈·테스트 파일 열을 채운다.
- 문서와 코드가 어긋나면 조용히 코드만 바꾸지 않는다. §4의 절차에 따라 DEV를 등록하고 `../00_governance/change_control.md`의 CR로 연결한다.
- 이 문서는 기록 문서이며 범위를 결정하지 않는다. 범위 변경은 `change_control.md`에서만 시작한다.

## 2. WP 상태 표

WP-001 ~ WP-028의 이름·REL·선행 관계는 `conductor_work_packages.md`에서 정의한다. 이 표는 각 WP의 진행 상태만 추적하며 WP 정의를 다시 만들지 않는다. 이름과 REL 열은 `conductor_work_packages.md`의 정의를 옮겨 적은 것이며, 그쪽이 바뀌면 여기도 함께 갱신한다.

| WP ID | 이름 | REL | 상태 | 커밋/PR | 검증 결과 | 갱신일 |
| --- | --- | --- | --- | --- | --- | --- |
| WP-001 | 모노레포 부트스트랩 | REL-001 | done | `8c85504` | `pnpm build` 6.7초(예산 180초), `pnpm typecheck` 통과, `pnpm test` 17/17 통과, `pnpm lint` 통과, `pnpm lint:deps` 4패키지·6에지·위반 0건. FR-DX-001 AC-1 음성 테스트: `tokens → react` 주입 시 `DEP_DIRECTION` + `DEP_CYCLE` 오류와 exit 1, 되돌린 뒤 exit 0 | 2026-07-10 |
| WP-002 | 토큰 스키마와 다크 팔레트 소스 | REL-001 | done | `8c85504` | 276 토큰 정의(primitive 74 / semantic 87 / component 115). 소스 `tokens.css`의 `:root` 프로퍼티가 별칭 2개 제외 전부 1:1 존재. 상태 7·심각도 4 아이콘 메타데이터 11건. 계층 검사기 음성 테스트: semantic → component 주입 시 `error[TOK-TIER]` + 위반 키 쌍 + exit 1. 동일 계층 별칭 4개 통과(CR-008) | 2026-07-10 |
| WP-003 | 토큰 참조 해석기와 CSS 산출 | REL-001 | done | `8c85504` | `dist/tokens.css` 202 선언, 전부 `--cdt-` 접두사, primitive 유출 0, 잔존 `var()` 체인 0. 별칭 해석 확인: `--cdt-surface-2` == `--cdt-surface-subtle`, `--cdt-border` == `--cdt-border-default`, `--cdt-status-running` == `--cdt-accent`. 음성 테스트(실제 주입): 순환 → `error[TOK-CYCLE]` + `surface.base → surface.canvas → surface.base` + exit 1; 미존재 키 → `error[TOK-UNKNOWN-REF]` + `from:`/`to:` + exit 1. 두 경우 모두 `no output written`, 이전 `tokens.css` 바이트 동일 보존(원자적 쓰기). 복원 후 재빌드 결과 원본과 바이트 동일 | 2026-07-10 |
| WP-004 | TypeScript·JSON 산출과 타입 | REL-001 | done | `8c85504` | `dist/tokens.js`, `tokens.d.ts`(287줄), `tokens.json`(202 토큰), `breakpoints.{js,d.ts}` 산출. 산출 `.d.ts` 3종의 `any` 0건. `tokens.json`이 key·tier·usage·description 메타데이터 보유. `usage` 분류 검증: `status.neutralEnd`=decorative(CR-006), `status.queued`=nonText, `focusRing`=nonText, `border.control`=nonText | 2026-07-10 |
| WP-005 | 타이포·z-index·브레이크포인트 스케일 | REL-001 | done | `8c85504` | `font.size` 7단계(10/11/12/13/14/16/20px)와 대응 `font.lineHeight`, `z` 6단계(0/10/20/30/40/50, 중복 0), `breakpoint` 3단계(560/800/1080px). `breakpoints` 객체 별도 export(`./breakpoints` 진입점). `@media` 조건 내 `var(--cdt-breakpoint-*)` 0건. 치환기가 `var()` 형태와 `{breakpoint.sm}` 별칭 형태를 모두 처리 | 2026-07-10 |
| WP-006 | 토큰 린트와 계약 테스트 | REL-001 | done | `8c85504` | `pnpm lint:tokens` 동작. 픽스처 음성 테스트 4종 실증: 색 리터럴(`#ff0000`, `rgba()`) → `error[TOK-LITERAL]` + 파일:줄:열 + exit 1; px/ms/z-index/font-size 리터럴 4종 검출; **FR-THM-005 AC-3** — `--cdt-text-faint`가 `--cdt-surface-elevated` 배경 위에 칠해지면 `text-faint-on-elevated` 위반(2.94:1 명시) + exit 1; `/* cdt-allow-literal: <사유> */` 주석이 통과시키고 `--report`가 사유와 함께 출력. 테마 계약 테스트는 대칭 차집합 검사를 두 테마 픽스처로 증명하고 `themeSpecific` 예외를 리포트에 노출 | 2026-07-10 |
| WP-007 | 대비 검사기와 검사 쌍 정의 | REL-001 | done | `8c85504` | `contrast-pairs.ts`에 40쌍 선언(CP-001 ~ CP-041, **CP-025 결번 보존** — CR-006). `pnpm check:contrast` 40/40 통과, 미달 0건, 제외 165 토큰(사유 포함). WCAG 2.1 상대 휘도 + alpha 합성. **오케스트레이터의 독립 WCAG 구현으로 40쌍 전부 교차 검증 — 불일치 0건(허용 오차 0.02).** 음성 테스트(실제 주입): `text.muted`를 `#3a4555`로 바꾸자 CP-006(2.03)·CP-007(1.59)·CP-040(1.69) 3쌍 실패, `check:contrast` exit 1, **빌드도 exit 1**, 쌍 ID·테마·측정값·기준값 출력. 복원 후 `contrast-report.json` 바이트 동일 | 2026-07-10 |
| WP-008 | `@conductor-by-89soone/css` 레이어 골격과 리셋 | REL-002 | done | `e151ccb` | 클린 체크아웃에서 게이트 7개 전부 exit 0(빌드 14초), 테스트 319 passed / 19 files. `dist/index.css` 9,163바이트 → **gzip 2,575바이트**(NFR-001 예산 20,480). `dist/component.css` gzip 2,392바이트. 두 산출물 모두 `!important` 0건, 레이어 밖 규칙 0건, `@import` 잔존 0건, 비-`--cdt-` 커스텀 프로퍼티 0건. **음성 테스트(실제 주입)**: `!important` → `error[CSS-IMPORTANT]` + exit 1; 레이어 밖 규칙 → `error[CSS-UNLAYERED]` + exit 1; 원격 `@import` → `error[CSS-REMOTE-FONT]` + exit 1(리졸버 단계); `@font-face src: url(https://)` 및 프로토콜 상대 `//` → `error[CSS-REMOTE-FONT]` + exit 1(AST 단계); 비-`--cdt-` 커스텀 프로퍼티 → `error[CSS-CUSTOM-PROPERTY]` + exit 1. 5회 실패 전부에서 `dist/` 바이트 동일 보존(원자적 쓰기). `lint:tokens` 스캔 대상이 6 → 14 파일로 늘어 처음으로 실질 동작; 허용 주석 제거 시 `px-literal` 2건, 색 리터럴 주입 시 `color-literal` 1건으로 exit 1 실증 | 2026-07-11 |
| WP-009 | 레이아웃 프리미티브 클래스 | REL-002 | done | `e151ccb` | 5개 클래스가 `cdt.layout`에 존재하고 색상 선언 0건. `cdt-split-layout`은 md 토큰(800px), `cdt-card-grid`는 sm 토큰(560px)에서 단일 컬럼. 카드 최소 열은 `--cdt-card-grid-min-column`(320px) 사용. CSS 빌드가 공개 `@conductor-by-89soone/tokens/breakpoints` 값으로 미디어 참조를 치환하며 산출물의 breakpoint CSS 변수 0건. CSS 57/57, 전체 330/330 테스트 통과. lint/lint:deps/build/typecheck/test/lint:tokens/check:contrast 전부 exit 0. gzip index 2,772B, component 2,589B. CR-012로 검증 명령의 stale dist 결함 수정 | 2026-07-11 |
| WP-010 | 라이트 팔레트와 테마 결정 계약 | REL-002 | done | `0d6c149`, `58b2a17` | `palette.light.ts`가 명세 6절의 파생값을 다크 메타데이터와 같은 키 집합으로 선언하고, component 재정의 8건(글래스 대안·정책 비활성 텍스트 등)을 적용. `tokens.css`는 명시 `data-cdt-theme` 속성을 우선하고 속성 부재 시 OS light만 라이트로 폴백하며 무효값은 다크로 귀결. `pnpm check:contrast` 다크·라이트 80/80, `pnpm test` 332/332, typecheck·lint:tokens 통과 | 2026-07-11 |
| WP-011 | `@conductor-by-89soone/react` 골격과 공통 계약 | REL-002 | done | `a46af8d` | React 18/19·react-dom·lucide peer 계약과 `sideEffects: false` 선언. 첫 레지스트리 소비자 스모크에서 0.x caret가 0.400.x만 허용하는 DEV-019를 발견해 실제 개발·문서 범위인 `lucide-react >=0.400.0 <2`로 정정하고 patch changeset을 추가했다(CR-026) | 2026-07-17 |
| WP-012 | 액션·표면 컴포넌트군 | REL-002 | done | `f1534a1` | Button·IconButton·Card·CardGrid·Panel과 `cdt.component` CSS 구현. variant/loading/disabled/blocked, IconButton 필수 aria-label, Card 요소 자동 선택·중첩 대화형 경고, 공유 계약·SSR registry까지 검증. React 48/48, CSS 60/60, lint:tokens 통과 | 2026-07-11 |
| WP-013 | 상태 표시 컴포넌트군 | REL-002 | done | `66ea60a` | Badge·StatusBadge·SeverityTag와 상태·심각도 토큰/CSS, React·CSS 테스트 구현 | 2026-07-11 |
| WP-014 | 데이터 표시 컴포넌트군 | REL-002 | done | `94a190c` | Table·Timeline·CodeBlock·Kbd와 토큰/CSS, React·CSS 테스트 구현 | 2026-07-11 |
| WP-015 | 오버레이 컴포넌트군 | REL-002 | done | `95f8bba` | Radix Dialog·Drawer·Tooltip·DropdownMenu와 CSS·SSR/상호작용 테스트 구현 | 2026-07-11 |
| WP-016 | 폼 컴포넌트군 | REL-002 | done | `ce00050` | `pnpm --filter @conductor-by-89soone/react test -- form` 121/121, CSS 72/72, build/typecheck/test/lint:deps/lint:tokens/check:contrast 통과. `pnpm lint`는 이번 WP와 무관한 기존 `testing/contract.test.tsx` ESLint 오류 3건으로 실패 | 2026-07-11 |
| WP-017 | 피드백 컴포넌트군 | REL-002 | done | `ce00050` | `feedbackMeter.*`와 semantic `surface.track`을 추가해 CR-013 해소. build/typecheck/test(467)/CSS(72)/lint:tokens/check:contrast 통과; `pnpm lint`의 기존 오류 3건은 WP-016부터 동일 | 2026-07-11 |
| WP-018 | 문서 사이트 셸과 테마 토글 | REL-003 | done | `2ff2b0d` | Vite 정적 빌드, React Router 셸, 테마 저장/OS 폴백/첫 페인트 스니펫, 모바일 Drawer. Playwright 4/4 통과 | 2026-07-11 |
| WP-019 | Getting Started와 Foundations 화면 | REL-003 | done | `2ff2b0d` | Getting Started 설치/캐스케이드/SSR 안내와 `tokens.json` 기반 Foundations 5화면, 설명 누락 빌드 경고, Playwright 6/6 통과 | 2026-07-11 |
| WP-020 | 컴포넌트 카탈로그와 라이브 프리뷰 | REL-003 | done | `2ff2b0d` | `.d.ts` 기반 ComponentMeta·props 표, 공개 27개 카탈로그/상세 라우트, variant×tone 프리뷰, 오류 경계. Playwright 9/9 통과 | 2026-07-11 |
| WP-021 | 토큰 참조 화면 | REL-003 | done | `2ff2b0d` | 전체 공개 토큰의 두 테마 값·키 필터·대비 리포트·장식 전용 사유·리포트 누락 폴백. Playwright 11/11 통과 | 2026-07-11 |
| WP-022 | Patterns·Accessibility 화면과 코드 복사 | REL-003 | done | `2ff2b0d` | W-040 권장/금지 실제 렌더·상태/심각도/밀도/오버레이 규칙, W-050 대비·키보드·axe 허용 목록, W-021 코드 복사와 폴백. Playwright 15/15 통과 | 2026-07-11 |
| WP-023 | 셸 컴포넌트군 | REL-003 | done | `5ced36a` | AppShell·NavList·TopBar와 shell token/CSS, public registry/SSR/공통 계약을 구현하고 docs 자체 셸을 공개 컴포넌트 소비로 전환. 전체 485/485, React 142/142, CSS 76/76, Playwright 16/16, lint·lint:tokens·typecheck·contrast·strict validator 통과 | 2026-07-12 |
| WP-024 | 접근성 검사 CI 잡 | REL-003 | done | `1bdfe8b` | Vitest browser + Playwright Chromium에서 공개 30개·49상태×2테마 axe, 30개 키보드 경로, overlay Escape/이탈, focus-visible, cascade를 검증. 정상 164 passed/1 fixture skipped, critical `button-name` fixture는 exit 1. main Node 22가 Dialog 진입 opacity 4.6% 프레임을 잡던 DEV-021은 유한 animation 완료 뒤 axe를 실행해 해소했고 로컬 전체 게이트 4회 연속 통과(CR-028). 무한 Spinner는 대기만 제외하고 계속 감사한다. axe JSON/실패 screenshot CI 아티팩트 30일 보존 | 2026-07-17 |
| WP-025 | 번들 크기 검사 CI 잡 | REL-003 | done | `f0318f9` | `size-limit` 11.2 기반 `pnpm size` 게이트. Button 단독 527바이트/4KB, CSS 7,720바이트/20KB, React·CSS `sideEffects` 계약을 검증한다. 1바이트 제한 음성 픽스처는 exit 1과 기여 청크를, 누락 진입점 픽스처는 측정 실패 exit 1을 실증한다. `size-report.json`은 CI 아티팩트로 30일 보존 | 2026-07-12 |
| WP-026 | 시각 회귀 검사 | REL-004 | done | `6a5d5a4` | digest 고정 Playwright 1.61.1 Noble 컨테이너에서 대표 12개 컴포넌트×2테마=24 기준 이미지를 비교한다. 정상 3회가 각 25/25(diff 0), 36% Button 차이 픽스처는 exit 1과 actual/expected/diff를 생성했다. 일반 실행은 기준 이미지를 갱신하지 않고 `--update`만 허용한다 | 2026-07-12 |
| WP-027 | Changesets와 npm 배포 워크플로 | REL-004 | done | `4411aa1` | version PR #2와 OIDC Release run 29569125471로 0.1.0 3종·SLSA provenance v1 게시, actual rollback 323.8초. React 0.1.1도 version PR #4와 Release run 29586062062로 OIDC 게시·provenance·annotated tag 검증을 통과했다. DEV-018 tag 무음 실패는 CR-025, DEV-022 CRLF 파싱은 CR-029, DEV-023 version commit 이중 Changeset 검사는 구조 분류 후 skip하는 CR-030으로 해소 | 2026-07-17 |
| WP-028 | 문서 사이트 정적 배포 | REL-004 | done | `705410e` | 라우트 코드 분할(첫 청크 361kB→셸만)과 랜딩 프리렌더로 Fast 3G LCP p75 1,793ms/2,500ms 달성. `pnpm lighthouse`가 정적 서빙 렌더·외부 도메인 요청 0건·LCP 예산을 게이트하고, `deploy-docs.yml`이 main push의 triggering SHA를 GitHub Pages 원자적 스냅샷으로 자동 배포한다. 수동 `ref`는 롤백/재배포에만 쓴다(CR-032). 프리렌더 격리 A/B에서 클라이언트 전용은 3,580ms로 예산 초과 | 2026-07-18 |

상태값: `todo` / `in_progress` / `done` / `blocked`

### CR-018 교차 WP 유지보수 (2026-07-15)

사용자 요청에 따른 컴포넌트 시각 정제는 새 WP를 만들지 않고 기존 WP-005·WP-008·WP-012~017·WP-020·WP-024·WP-026의 유지보수로 수행했다. 공개 React API와 Radix 접근성 책임은 유지했다. additive `radius.pill` 토큰은 API 추출 기준과 Changeset에 기록했다.

| 범위 | 결과 |
| --- | --- |
| 시각 구현 | Card/Overlay 깊이, Button variant×tone, Table 계층, Form/Select/Switch 상태, Banner 중립 표면 + 상태 rail, EmptyState/Meter/Progress 정제 |
| DEV-011 | `radius.pill` 누락, `Select.Content` 자식 유실, Button 조합 우선순위 오류를 실제 Chromium 스냅샷에서 발견해 수정 |
| 토큰/대비 | 338개(primitive 74 / semantic 89 / component 175), CSS 264 선언, 다크·라이트 80/80 통과 |
| 정적 검증 | build·typecheck·lint·lint:deps·lint:tokens(42파일, 위반 0)·check:api(3리포트, `any` 0)·check:changesets 통과 |
| 단위/접근성 | Vitest 488/488, axe/keyboard 134 passed + 음성 픽스처 1 skipped, 허용 예외 0 |
| 브라우저 | 문서 E2E 16/16, 고정 Chromium 시각 회귀 25/25(diff 0), 다크·라이트 기준 이미지 24장 갱신 |
| 예산 | Button 527B/4KB, CSS 8.11KiB/20KiB |
| 문서 | validator `--report`·`--strict` 모두 구조·추적성 오류 0 |

### CR-019 교차 WP 유지보수 (2026-07-15)

공식 디자인 시스템과 접근성 문서의 반복 패턴을 Conductor의 기존 공개 API 안에서 적용했다. 채택 수치는 만족도의 직접 측정이 아니라 지속 사용의 보조 신호로만 사용했고, 실제 변경은 기존 컴포넌트의 계층·라벨·상태·합성 결함에 한정했다.

| 범위 | 결과 |
| --- | --- |
| 시각 구현 | Button 14px 행동 라벨, Field 라벨 `text.secondary`/600, 대화형 Card pressed 평면 복귀, 카탈로그 정적 Panel + 명시적 링크 |
| DEV-012 | 장식 그림자가 포커스 링을 덮고 전환 첫 프레임이 투명해지던 결함을 component-layer `focusRing` + `transition: none`으로 해소 |
| 토큰/대비 | 338개(primitive 74 / semantic 89 / component 175), CSS 264 선언, 다크·라이트 80/80 통과 |
| 정적 검증 | build·typecheck·lint·lint:deps·lint:tokens(42파일, 위반 0)·check:api(3리포트, `any` 0)·check:changesets·check:secrets 통과 |
| 단위/접근성 | Vitest 488/488, CSS 78/78, React 142/142, axe/keyboard 134 passed + 음성 픽스처 1 skipped |
| 브라우저 | 문서 E2E 16/16, 고정 Chromium 시각 회귀 25/25(diff 0), 변경 기준 이미지 10장 갱신 |
| 예산 | Button 527B/4KB, CSS 8.15KiB/20KiB |
| 문서 | validator `--report`·`--strict` 모두 구조·추적성 오류 0 |

### CR-021 QA·hydration 종결 유지보수 (2026-07-15)

승인된 SRS와 화면 QA를 실제 소스에 다시 대조해 미구현 화면 예시와 예외 흐름을 완성했다. 공개 패키지 API·요구사항 범위는 바꾸지 않았으며, 루트 전용 프리렌더를 딥링크에서도 hydrate하던 DEV-014는 hydration 경계 수정과 실제 브라우저 회귀 테스트로 종결했다.

| 범위 | 결과 |
| --- | --- |
| 소비자 흐름 | `@conductor-by-89soone/css` 누락 개발 경고 1회, 설치 → CSS → theme → Button 문서 순서, SSR 브라우저 전역 금지 안내 |
| Foundation/카탈로그 | 의미별 token preview, `clamp()` 제목, 실제 split/card-grid, live reduced-motion 계산값·상태 비교, React 없는 primary Button 계산 스타일 대조 |
| hydration | 공개 30개 전수 server node 보존·recoverable error 0. `/`은 프리렌더 DOM을 보존하고 딥링크는 루트 전용 마크업을 제거한 뒤 hydration 경고 없이 client mount |
| 화면 QA | 12개 화면 × 다크/라이트 × 560/800/1080에서 clipping·문서 overflow 0. 두 테마의 모든 화면에서 DOM 순서와 Tab 순서 일치 및 focus-visible box-shadow 확인 |
| 접근성/이상 흐름 | 공개 30개·상태/심각도 그레이스케일 3장, preview error·Clipboard 거부·대비 리포트 누락·localStorage 차단·정적 progress fallback 검증 |
| 정적/단위 게이트 | build·typecheck·lint·lint:deps·lint:tokens(45파일, 위반 0)·contrast 80/80·API 3리포트(`any` 0)·changeset 3개·secret 243파일 통과. Vitest 489/489 |
| 브라우저 게이트 | 문서 E2E 37/37, axe/hydration 164 passed + 음성 픽스처 1 skipped, 고정 Chromium 시각 회귀 27/27(diff 0) |
| 예산/문서 | Button 552B/4KB, CSS 8.15KiB/20KiB. Lighthouse performance 98, LCP 최근 7회 p75 1,917ms, CLS 0.000, 외부 요청 0. validator `--report`·`--strict` 오류 0 |
| 릴리스 잔여 | 실제 npm semver publish, OIDC trusted publishing, npm/Pages 10분 롤백 리허설만 외부 게이트로 남김 |

### CR-022 실제 릴리스 권한·도구체인 감사 (2026-07-15)

GitHub 연결 계정 `89sooner`가 private 저장소 `89sooner/design-system`의 admin임을 확인했다. 로컬 `gh` 토큰은 만료됐고 npm CLI는 미로그인 상태다. npm registry 조회에서 `@conductor-by-89soone/tokens`, `@conductor-by-89soone/css`, `@conductor-by-89soone/react`는 모두 404로 미게시 상태였으며, npm 조직·2FA·Trusted Publisher 설정은 계정 소유자의 대화형 작업으로 남겼다.

| 범위 | 결과 |
| --- | --- |
| 도구체인 | npm 공식 최소 Node 22.14.0/npm 11.5.1을 확인하고 release job을 Node 22.14.0/npm 11.18.0으로 고정 |
| provenance | 저장소가 private이면 npm provenance가 생성되지 않으므로 release preflight가 게시 전에 명시적으로 실패하도록 고정 |
| 최초 게시 | 존재하지 않는 패키지는 Trusted Publisher 등록이 불가능하다. `0.0.0` 3종을 `bootstrap` dist-tag로 1회 대화형 게시한 뒤 패키지별 `release.yml` 신뢰 관계를 등록하는 순서를 문서화 |
| 게시 dry-run | `pnpm --filter <package> publish --dry-run --tag bootstrap --access public --no-git-checks`를 tokens → css → react 순서로 통과. CSS/React tarball에서 `workspace:*`가 `0.0.0`으로 치환됨을 확인. Changesets는 정식 릴리스 3종 모두 minor로 계산 |
| 권한 경계 | GitHub admin은 검증됨. npm org 생성·2FA·최초 publish·Trusted Publisher 등록, GitHub repository public 전환과 Pages source 설정은 사용자 대화형 작업 |
| 공개 전 보안 | 기존 scanner가 현재 추적 파일만 보던 DEV-016을 수정해 추적·미추적 247개 파일과 전체 Git 이력을 검사. 실제 이력 0건, 합성 GitHub PAT 1건은 exit 1 확인 |
| 정식 릴리스 | bootstrap 이후 version PR 병합 → `release.yml` 수동 실행 → OIDC/provenance 확인 순서. 장기 `NPM_TOKEN`은 생성·저장하지 않음 |

### 첫 공개 릴리스·롤백 실증 (2026-07-17)

| 범위 | 실제 결과 |
| --- | --- |
| GitHub | `89sooner/design-system` public, version PR #2 병합 SHA `1c6f628`, main CI run 29567731136 성공 |
| npm 정식 릴리스 | Release run 29569125471 성공. `@conductor-by-89soone/{tokens,css,react}@0.1.0`을 OIDC로 게시했고 세 버전 모두 SLSA provenance v1 attestation 보유 |
| git 태그 | 첫 게시에서 Changesets의 annotated tag 생성이 Git identity 부재로 무음 실패한 DEV-018을 복구했다. 세 0.1.0 annotated tag가 릴리스 SHA를 가리키며, 향후에는 `check:release-tags`가 로컬·원격 object를 모두 강제한다(CR-025) |
| npm 소비자 스모크 | workspace 밖 `/tmp` 소비자에 레지스트리 0.1.0 3종·React 19를 설치하고 CSS import, dark theme, Button, tokens 사용을 `tsc --noEmit`으로 통과. 이 과정에서 lucide peer 범위 DEV-019를 발견·정정(CR-026) |
| npm 롤백 | 0.1.0 3종 deprecate와 `latest: 0.1.0 → 0.0.0` 실제 9단계가 323.8초에 완료. 레지스트리 원문으로 상태를 확인한 뒤 deprecation을 해제하고 `bootstrap=0.0.0`, `latest=0.1.0`, provenance 유지 상태로 복구 |
| Pages | `https://89sooner.github.io/design-system/` HTTP 200. 직전 정상 커밋 재배포 run 29568304495(214초)에서 구 scope를 확인하고 main 복원 run 29568605076(203초)에서 현재 scope를 확인 |
| React 0.1.1 | version PR #4 merge SHA `15024d2`, main CI run 29585593781 성공. 수동 Release run 29586062062가 OIDC로 게시했고 `latest=0.1.1`, deprecated 없음, SLSA provenance v1, npm signature, annotated remote tag가 merge SHA와 일치 |
| 0.1.1 소비자 스모크 | 격리 앱에서 npm 레지스트리 React 0.1.1·CSS/tokens 0.1.0·lucide-react 0.400.0을 설치해 `tsc --noEmit` 및 React 19 `renderToStaticMarkup` 통과 |

### CR-036 dataviz 차트 계열 색 (2026-08-29)

PR Search 소비처의 `DEV-380`이 트리거다: 화면 계약이 최대 20계열을 색으로 구분하라고 요구하는데 Conductor에 계열용 색 토큰이 없었다. semantic 색 계열 `dataviz`를 추가했다.

| 범위 | 실제 결과 |
| --- | --- |
| 토큰 | `dataviz.series.1`~`20`(범주형)과 `dataviz.sequential.1`~`5`(순서형), 두 테마 각각 정의. `palette.dark.ts`(정본)·`palette.light.ts`(6절 파생), `usage`는 25키 모두 `nonText`. `schema.ts` `FIXED_GROUP_SIZES`에 `dataviz: 25`로 개수를 빌드에서 강제 |
| 대비 | 새 쌍 CP-043~CP-117(25키 × 3표면 `base`·`canvas`·`raised`). `pnpm check:contrast` 232/232 통과, 미달 0. 실측 최악 3.28(라이트 `sequential.1`), 범주형 다크 6.27~7.34·라이트 3.32~3.87, 순서형 다크 3.39~12.58·라이트 3.28~10.25 |
| 시험 | `palette.dark.test.ts` 화이트리스트에 25키 추가, `contrast-pairs.test.ts` 개수 41→116·연속성 42→117. `pnpm test` 522/522 통과, `pnpm typecheck` 통과 |
| 산출물 | `pnpm lint:tokens` 위반 0, `pnpm size` PASS(css 8.84 KiB/20 KiB), CSS 변수 `--cdt-dataviz-series-1`~`20`·`--cdt-dataviz-sequential-1`~`5` 방출 확인. 다크·라이트 두 값 존재 |
| 문서 | SRS v1.5(FR-TOK-005 AC-6, §12.1), 토큰 명세(§5.14, §8.2, §8.6), CR-036. 함께 CR-035가 남긴 §8.2 CP-042 행 누락·개수·§8.6 표기를 정정 |
| 릴리스 | `.changeset/dataviz-series-tokens.md`(tokens minor + css minor). `pnpm check:changesets` 통과. 실제 publish는 version PR 병합 후 수동 승인 게이트를 따른다 |
### PR #14·#15·#16·#18 머지 후 리뷰 종결 (2026-09-03)

0.3.0 발행 뒤 도착한 리뷰 여덟 건을 전수로 판정했다. 판정은 넷이며, 근거 없이 코드를 고치지도 근거 없이 닫지도 않았다.

| 리뷰 | 판정 | 근거 |
| --- | --- | --- |
| #14 P1 `motion.spin` CR 누락 · #15 P1 `DEV-032`·`DEV-033` CR 누락 | GOVERNANCE_VALID | 원장의 처리 CR 칸이 비어 있는 것이 사실이었다. `CR-037`이 사후 정정했다 |
| #14 P2 Meter RTL 채움 방향 | REPRODUCED | RTL 문서에서 트랙 480~880일 때 채움이 481~580.5 — 논리 시작(880)이 아니라 물리 왼쪽에서 자랐다. `DEV-035` |
| #15 P2 제거 버튼 조작 대상 | REPRODUCED | 실측 18×18. `IconButton` compact 계약은 34px다. `DEV-036` |
| #15 P2 Drawer RTL 방향 | REPRODUCED | RTL 컨테이너 300~900에서 `--right` 서랍이 801~1301(오른쪽 밖)부터 출발해 화면을 가로질렀다. 안착 위치는 301~801이다. `DEV-037` |
| #15 P2 `aria-sort="other"` | REPRODUCED | `other`와 `none`이 같은 `↕`(opacity 0.4)를 냈다. `DEV-038` |
| #16 P1 · #18 P2 배지 제거 버튼 포커스 링 | ALREADY_FIXED | `components.css`의 `.cdt-badge__dismiss.cdt-btn:not(:disabled):focus-visible`(0,4,0)이 hover 규칙 뒤에 이미 있었다. 키보드 Tab으로 만든 `:focus-visible`에서 focus 단독·hover 동시·active 동시 세 경로 모두 `rgba(79,91,213,.8) 0 0 0 3px`를 유지한다(LTR·RTL 동일). 코드 변경 0 |

`DEV-035`~`DEV-038`의 수정 결과는 브라우저 계산값으로 재확인했다.

| 범위 | 실제 결과 |
| --- | --- |
| Meter | RTL에서 채움이 779.5~879로 트랙 오른쪽 끝(880)에 붙는다. LTR은 21~120.5로 변화 없다 |
| Drawer | RTL에서 `--right`가 -199~301(왼쪽 밖), `--left`가 899~1399(오른쪽 밖)에서 출발한다. 둘 다 자기 안착 가장자리 바깥이다 |
| 제거 버튼 | `elementFromPoint`로 중심에서 상하좌우 16px·대각 11px·17px까지 버튼이 잡히고 19px에서 벗어난다(34×34). 인접 배지의 중심과 왼쪽 가장자리는 그대로 자기 요소를 가리킨다 |
| 정렬 표시기 | `other`의 `::after` `content`가 `none`이다. `none`은 `↕`(0.4), `ascending`은 `↑`(1)로 변화 없다 |
| 시험 | `bundle.test.ts`에 회귀 여덟(describe 셋). 변이 다섯 전부 킬 — 미터 원점 되돌림·keyframe 물리 리터럴·RTL 부호 미반전·적중 영역 축소·`[aria-sort]` catch-all 복귀 |
| 검증 | `pnpm test` 580/580 · `test:a11y` 164 통과(1 skipped) · `check:contrast` 232 중 0 실패 · `check:api` 3 report 정상 · `lint` 0건 · `lint:tokens` 0 위반 · `size` PASS(css 9.52 KiB/20 KiB) · docs e2e 41 통과 · `typecheck`·`build` 통과 |
| 릴리스 | `.changeset/rtl-direction-aware-motion.md`·`.changeset/dismiss-target-and-sort-indicator.md`(둘 다 css patch). `check:changesets` 2건 0 위반 |

### 0.3.1 발행과 릴리스 태그 게이트 정정 (2026-09-03)

`CR-037`·`DEV-035`~`DEV-038`을 담은 patch 릴리스다. version PR #22가 `css`·`react`를 0.3.1로 올렸고 `tokens`는 바뀐 것이 없어 0.3.0에 머물렀다.

| 단계 | 결과 |
| --- | --- |
| 발행 전 게이트 | `check:changesets --require-empty` 통과 · `pnpm audit --audit-level high` **통과**(high 이상 0건, 이전 라운드에서 0.3.0을 막았던 권고는 #19가 해소했다) · `check:secrets` 273파일 0건 · `build`·`check:api` 통과 |
| npm | `@conductor-by-89soone/css@0.3.1`·`@conductor-by-89soone/react@0.3.1` 발행 확인. `tokens`는 0.3.0 그대로 |
| **`check:release-tags`** | **실패** — `tokens@0.3.0`의 태그가 release HEAD가 아니라고 잡았다. `DEV-040` |
| 결과 | 발행은 성공했으나 `git push origin --tags`가 실행되지 않아 `css@0.3.1`·`react@0.3.1` 태그가 원격에 없는 상태로 남았다 |

게이트를 고치고 회귀 넷을 세웠다 — 임시 git 저장소를 실제로 만들어 확인한다.

| 시나리오 | 기대 |
| --- | --- |
| 버전이 오르지 않은 패키지의 태그가 이전 릴리스 커밋을 가리킨다 | 통과 (이것이 막혀 있던 정상 릴리스다) |
| 태그가 그 버전을 선언한 적 없는 커밋에 놓였다 | `declares version …, not …`로 실패 |
| 태그가 없다 | `local tag is missing`으로 실패 |
| 가벼운 태그(annotated 아님) | `expected an annotated tag object`로 실패 |

변이(판정을 무조건 실패로 되돌림) 1건 킬. `pnpm test` 584/584.

## 3. 요구사항 → 코드/테스트 매핑 표

`srs_final.md` §9에 승인된 FR 49개 전부를 나열한다. 구현 모듈·테스트 파일·WP 열은 코드가 작성될 때 채운다.

| FR ID | 구현 모듈 | 테스트 파일 | WP | 상태 |
| --- | --- | --- | --- | --- |
| FR-TOK-001 | `packages/tokens/src/lint-cli.ts`, 토큰 소스 5종 | `packages/tokens/src/*.test.ts`, 픽스처 음성 테스트 | WP-002, WP-006 | 검증됨 (AC-1~AC-3 + 허용 주석 예외. 색·px·**rem**·ms·z-index·font-size 리터럴을 파일:줄:열과 함께 exit 1로 차단. 대상은 `packages/css`·`packages/react`·`apps/docs/src`이며 생성물 디렉터리는 스캔에서 제외한다 — CR-033) |
| FR-TOK-002 | `src/schema.ts`, `src/build/tiers.ts` | `src/build/tiers.test.ts` | WP-002 | 검증됨 (AC-1~AC-6. CR-008 반영. 역방향 주입 시 exit 1 + 위반 키 쌍 실증) |
| FR-TOK-003 | `src/build/reference.ts`, `src/build/write.ts` | `src/build/reference.test.ts`, `src/build/build.test.ts` | WP-003 | 검증됨 (AC-1~AC-4 + 예외. 순환·미존재 키 주입 시 exit 1, 이전 산출물 보존 실증) |
| FR-TOK-004 | `src/build/names.ts`, `src/build/emit-css.ts` | `src/build/names.test.ts`, `src/build/emit-css.test.ts` | WP-003 | 검증됨 (AC-1~AC-4 + 이름 충돌 예외. 202 선언 전부 `--cdt-`, primitive 유출 0) |
| FR-TOK-005 | `src/palette.dark.ts`, `src/palette.light.ts`, `src/schema.ts` | `src/palette.dark.test.ts` | WP-002, WP-010 | 검증됨 (AC-1~AC-5. 두 테마가 동일 상태·심각도·미터 키와 icon 메타데이터를 유지. AC-6: dataviz `series` 20 + `sequential` 5 = 25키가 두 테마에 `nonText`로 존재하고 `FIXED_GROUP_SIZES.dataviz`로 개수를 강제, CP-043~CP-117로 3:1 검사 — CR-036) |
| FR-TOK-006 | `src/build/emit-ts.ts`, `src/build/emit-json.ts` | `src/build/emit-artifacts.test.ts` | WP-004 | 검증됨 (AC-1~AC-4. 산출 `.d.ts`의 `any` 0건) |
| FR-TOK-007 | `src/scales.ts` | `src/scales.test.ts` | WP-005 | 검증됨 (AC-1~AC-4) |
| FR-TOK-008 | `src/scales.ts` | `src/scales.test.ts` | WP-005 | 검증됨 (AC-1~AC-3) |
| FR-TOK-009 | `packages/tokens/src/scales.ts`, `src/build/media.ts`, `packages/css/build.mjs`, `packages/css/checks.mjs` | `packages/tokens/src/scales.test.ts`, `packages/css/test/bundle.test.ts`, `test/checks.test.ts` | WP-005, WP-009 | 검증됨 (AC-1~AC-3. CSS 소스의 `{breakpoint.sm}`·`{breakpoint.md}`가 공개 `@conductor-by-89soone/tokens/breakpoints` 값으로 560px·800px 리터럴 치환되고 산출 미디어 조건의 breakpoint CSS 변수 0건. `CSS-MEDIA-VAR` 음성 테스트 포함) |
| FR-THM-001 | `src/palette.dark.ts`, `src/token-source.ts`, `src/build/emit-css.ts` | `src/palette.dark.test.ts`, `src/build/emit-css.test.ts` | WP-002, WP-010 | 검증됨 (AC-1~AC-4. 다크 소스 1:1·별칭·키 대칭 및 `color-scheme: dark`) |
| FR-THM-002 | `src/palette.light.ts`, `src/token-source.ts`, `src/build/emit-css.ts`, `packages/css/src/components.css` | `src/theme-contract.test.ts`, `src/contrast/check.test.ts`, `src/build/emit-css.test.ts`, `src/palette.light.test.ts`, `packages/css/test/bundle.test.ts`, `component-css.browser.test.tsx` | WP-010, CR-065 | 검증됨 (AC-1~AC-5. 키 대칭, light color-scheme, 라이트 경계 무게 사다리(CR-065 정정 — 이전 기록 "불투명 라이트 경계 3:1 이상"은 `border.subtle` 1.04~1.23으로 사실이 아니었다, DEV-062), elevation alpha 차이, 표 머리글·배지 채움 방향) |
| FR-THM-003 | `src/token-source.ts`, `src/build/emit-css.ts`, `apps/docs/src/theme.ts` | `src/build/emit-css.test.ts`, `apps/docs/e2e/shell.spec.ts` | WP-010, WP-018 | 검증됨 (CSS 명시 속성 우선·OS 폴백·무효값 다크, 문서 사이트 토글이 속성만 변경하고 컴포넌트를 재마운트하지 않음) |
| FR-THM-004 | `src/contrast-pairs.ts`, `src/contrast-cli.ts` | `src/contrast-pairs.test.ts`, `src/contrast/check.test.ts` | WP-007, WP-010 | 검증됨 (AC-1~AC-4. 두 테마 232/232 통과(dataviz CP-043~CP-117 포함, CR-036), alpha 합성 포함. 금지 조합 FP-001·FP-002는 별칭 종점까지 해석해 `TOK-CP-FORBIDDEN`으로 차단하고 매 실행에 재측정한다 — CR-035. CR-064로 244/244(CP-122·CP-123 추가)) |
| FR-THM-005 | `src/palette.dark.ts`, `src/contrast-pairs.ts`, `src/lint-cli.ts` | `src/palette.dark.test.ts`, `src/contrast-pairs.test.ts` | WP-002, WP-006, WP-007 | 검증됨 (AC-1 focusRing 3.93/3.56, AC-2 border.control 3.23, AC-3 lint 차단 + 금지쌍 FP-001 실증, AC-4~AC-7 usage 분류. CR-035 반영: `status.neutralEnd`=nonText `#94a3b8`, CP-042로 다크 6.61 · 라이트 8.58, CP-025는 영구 결번. CR-064: AC-8 `text.placeholder`(body, `text.muted`와 같은 값) → `input.placeholder`, CP-122 다크 5.22·라이트 6.81, CP-123 다크 6.06·라이트 6.99, 브라우저 시험이 TextField·TextArea·NumberInput·PromptInput의 계산된 placeholder 대비를 두 테마에서 확인) |
| FR-CSS-001 | `packages/css/src/layers.css`, `src/reset.css`, `src/base.css`, `src/utility.css`, `packages/css/checks.mjs`, `build.mjs` | `packages/css/test/bundle.test.ts`, `test/checks.test.ts`, `packages/react/src/testing/a11y.browser.test.tsx` | WP-008, WP-024 | 검증됨 (AC-1~AC-4 + Radix 예외. 산출물 첫 줄이 5레이어 선언, `!important` 0건, 레이어 밖 규칙 0건. 음성 테스트로 `CSS-IMPORTANT`·`CSS-UNLAYERED`·`CSS-UNKNOWN-LAYER` 각각 exit 1 실증. AC-3은 Chromium에서 unlayered 소비자 규칙이 `cdt.component` Button 규칙을 덮는 계산값으로 확인) **CR-069**: AC-5 소비자 reset 레이어 안내 — `packages/css/README.md`, W-002, 시험 `consumer-layers.browser.test.tsx` |
| FR-CSS-002 | `packages/css/src/reset.css`, `src/utility.css` | `packages/css/test/bundle.test.ts` | WP-008 | 검증됨 (AC-1~AC-5 + 예외 처리. `box-sizing: border-box`가 `*`·`::before`·`::after`에, `font: inherit`가 `button`·`input`·`textarea`·`select`에, `:focus-visible`이 `var(--cdt-focus-ring)` 그림자와 투명 외곽선(CR-071 AC-3 정정, 이전 `outline: none`)에 적용. 원격 폰트 참조 0건을 두 단계(리졸버·AST)에서 차단. `cdt-sr-only`·`cdt-skip-link`가 `cdt.utility`에 존재. 예외 처리인 `./component.css`(리셋 제외 산출물)를 실제로 산출) |
| FR-CSS-003 | `packages/css/src/layout.css`, `packages/css/build.mjs` | `packages/css/test/bundle.test.ts` | WP-009 | 검증됨 (AC-1~AC-4. 5개 클래스가 `cdt.layout`에 존재, split 800px·card-grid 560px 반응형 단일 컬럼, 최소 열 토큰 값 320px의 `auto-fill`, 색상 속성 0건) |
| FR-CSS-004 | `packages/css/src/components.css`, `packages/react/src/action.tsx`, `src/surface.tsx` | `packages/css/test/bundle.test.ts`, `packages/react/src/testing/action.test.tsx`, `surface.test.tsx`, `a11y.browser.test.tsx` | WP-012, WP-024 | 검증됨 (AC-1~AC-4. 접두사/BEM·구조 셀렉터 금지를 정적 검사하고, raw `cdt-btn cdt-btn--primary`와 React `Button variant="primary"`의 핵심 계산 스타일이 Chromium에서 일치) |
| FR-CSS-005 | `packages/css/src/base.css`, `src/components.css` | `packages/css/test/bundle.test.ts`, `apps/docs/visual/visual.spec.ts` | WP-008, WP-026 | 검증됨 (AC-1~AC-4 및 예외 처리. CR-014로 컴포넌트 전환을 live `--cdt-motion-*`에 연결하고 테마 선언보다 감소 모드 재정의 명시도를 높였다. standalone Chromium에서 media match=true, 모션 토큰·transition·animation 계산값 전부 0s를 확인) |
| FR-CSS-006 | `packages/css/src/components.css`, `src/controls.css`, `src/agent.css`, `src/utility.css`, `packages/react/src/direction.tsx`, `src/date-picker.tsx`, `apps/docs/src/getting-started.tsx` | `packages/react/src/testing/direction.test.tsx`, `src/testing/component-css.browser.test.tsx`, `apps/docs/e2e/guides.spec.ts` | CR-074 | 검증됨 (AC-1~AC-5, 로컬. Radix 루트 `dir`·RTL ArrowLeft 다음 탭·DatePicker 달력 방향은 공급자를 뺀 빌드에서 실패함을 확인, Switch 손잡이 부호·`ltr isolate` 네 클래스는 브라우저 계산값. Select·메뉴는 같은 Radix 방향 컨텍스트를 읽지만 개별 시험은 없다) |
| FR-CMP-001 | `packages/react/src/cx.ts`, `src/types.ts`, `src/testing/contract.tsx`, `src/testing/public-components.ts` | `src/testing/contract.test.tsx`, `src/testing/public-components.test.ts`, 컴포넌트군별 테스트 | WP-011, WP-012~017, WP-023 | 검증됨 (공개 30개 전수에 ref 전달·className 병합·data/aria 통과·네이티브 props 공유 계약을 실행하고 registry가 테스트 파일·SSR을 강제) |
| FR-CMP-002 | `packages/react/src/action.tsx`, `packages/css/src/components.css` | `packages/react/src/testing/action.test.tsx`, `packages/css/test/bundle.test.ts` | WP-012 | 검증됨 (AC-1~AC-5 및 loading+disabled 예외. Button 3 variant, loading click 차단, IconButton aria-label 타입, native disabled/blocked) |
| FR-CMP-003 | `packages/react/src/surface.tsx`, `packages/css/src/components.css`, `src/data.tsx` | `packages/react/src/testing/surface.test.tsx`, `data.test.tsx`, `packages/css/test/bundle.test.ts` | WP-012, WP-014 | 검증됨 (AC-1~AC-4. Card의 대화형 요소 전환·상승·중첩 경고와 Table 자체 스크롤 컨테이너를 검증.) |
| FR-CMP-004 | `packages/react/src/status.tsx`, `packages/css/src/components.css`, `packages/tokens/src/components.ts` | `packages/react/src/testing/status.test.tsx`, `packages/css/test/bundle.test.ts` | WP-013 | 검증됨 (AC-1~AC-5. Badge·StatusBadge·SeverityTag가 색·아이콘·텍스트 세 채널을 렌더하고, 7개 상태/4개 심각도 타입 및 `aria-hidden` 아이콘을 테스트한다. queued·neutralEnd는 토큰 명세에 따라 점+텍스트 마커 형태를 쓴다.. CR-064: AC-7 배지·셀 버튼 `nowrap`, `StatusBadge appearance="plain"` — status 단위·component-css 브라우저 시험) |
| FR-CMP-005 | `packages/react/src/data.tsx`, `packages/css/src/components.css`, `packages/tokens/src/components.ts` | `packages/react/src/testing/data.test.tsx`, `a11y.browser.test.tsx`, `packages/css/test/bundle.test.ts` | WP-014, WP-024 | 검증됨 (AC-1~AC-5. Table 스크롤 컨테이너의 기본 `tabIndex=0`, 숫자 셀/이름 경고, Timeline의 네이티브 button·div 전환, CodeBlock region·모노스페이스 스크롤, Kbd를 단위·Chromium에서 검증.) CR-080: AC-7 셀 줄바꿈 — `component-css.browser.test.tsx`(320px 틀). |
| FR-CMP-006 | `packages/react/src/overlay.tsx`, `packages/css/src/components.css`, `packages/react/package.json` | `packages/react/src/testing/overlay.test.tsx`, `packages/css/test/bundle.test.ts` | WP-015 | 검증됨 (AC-1~AC-5. 정확 고정 Radix Dialog/Tooltip/DropdownMenu wrapper가 Dialog·Drawer의 포커스/Escape/복귀/스크롤 잠금, Tooltip focus/Escape, z 토큰과 자체 접근성 동작 0건을 검증.) |
| FR-CMP-007 | `packages/react/src/form.tsx`, `packages/css/src/components.css`, `packages/react/package.json` | `packages/react/src/testing/form.test.tsx`, `packages/css/test/bundle.test.ts` | WP-016 | 검증됨 (AC-1~AC-5. Field의 id/설명/오류 연결과 오류 invalid 상태, 이름 없는 입력 경고, Radix Select/Switch/Checkbox의 역할·상태, 40px/compact 42px 스타일 및 공개 공통 계약을 검증.) CR-080: AC-6 필드 배경 하나 — `component-css.browser.test.tsx`(두 테마 8종 같은 값). |
| FR-CMP-008 | `packages/react/src/feedback.tsx`, `packages/css/src/components.css`, `packages/tokens/src/components.ts` | `packages/react/src/testing/feedback.test.tsx`, `packages/css/test/bundle.test.ts` | WP-017 | 검증됨 (AC-1~AC-5. Banner live role/경고, EmptyState 슬롯, Meter threshold·range·텍스트, ProgressRing/Spinner 대체 텍스트와 reduced motion CSS를 검증.) |
| FR-CMP-009 | `packages/react/src/shell.tsx`, `packages/css/src/components.css`, `packages/tokens/src/components.ts` | `packages/react/src/testing/shell.test.tsx`, `packages/css/test/bundle.test.ts`, `apps/docs/e2e/shell.spec.ts` | WP-023 | 검증됨 (AC-1~AC-4. renderLink 위임·라우터 의존 0건·800px off-canvas의 scrim/Escape dismissal·skip-link focus 이동과 세 컴포넌트 공통 계약을 단위 및 실브라우저로 검증.) CR-077: 포커스를 받은 main은 링·강제 색 외곽선을 그리지 않는다 — `component-css.browser.test.tsx`(건너뛰기 링크 Enter → main → 다음 Tab), `packages/css/test/bundle.test.ts`(`outline: none` 규칙은 main 하나). |
| FR-DOC-001 | `apps/docs/src/main.tsx`, `App.tsx`, `entry-server.tsx`, `vite.config.ts`, `scripts/prerender.mjs`, `packages/react/src/shell.tsx`, `.github/workflows/deploy-docs.yml` | `apps/docs/e2e/shell.spec.ts`, `scripts/check-lighthouse.mjs` | WP-018, WP-023, WP-028 | 검증됨 (AC-1~AC-4. 모든 W-001~W-050 라우트가 공개 AppShell/NavList/TopBar 안에서 렌더되고 workspace 공개 진입점만 소비한다. AC-3·AC-4는 파일 서빙과 SPA 폴백만 있는 서버에서 셸 렌더와 외부 도메인 요청 0건을 프로덕션 산출물로 실측해 닫았다.) |
| FR-DOC-002 | `apps/docs/src/foundations.ts`, `App.tsx`, `scripts/check-foundation-tokens.mjs` | `apps/docs/e2e/foundations.spec.ts` | WP-019 | 검증됨 (AC-1~AC-3. generated `tokens.json`을 직접 읽어 그룹별 표·스와치를 생성하고, 키·계층·현재 테마 값·용도를 렌더한다. 설명 누락은 `설명 없음`과 빌드 경고로 처리) |
| FR-DOC-003 | `apps/docs/scripts/build-component-catalog.mjs`, `src/catalog.tsx`, `App.tsx` | `apps/docs/e2e/catalog.spec.ts` | WP-020, WP-023, WP-033 | 검증됨 (AC-1~AC-5. 공개 30개가 실제 DOM 프리뷰와 상세 라우트를 가지며 `.d.ts`에서 props 표를 생성한다. 프리뷰 누락은 빌드 실패, 렌더 오류는 경계로 격리. CR-048: AC-6 지침 47종과 `DOC-GUIDANCE` 검사, `src/content/component-guidance.json`) |
| FR-DOC-008 | `apps/docs/scripts/agent-docs.mjs`, `scripts/build-agent-docs.mjs`, `src/catalog.tsx`(Markdown 링크) | `apps/docs/src/agent-docs.test.ts` | WP-034 | 검증됨 (AC-1~AC-5. 생성 산출물 DESIGN.md·llms.txt·tokens.md·components/*.md, 64KB 상한 시험, 외부 도메인 링크 0건) |
| FR-DOC-009 | `apps/docs/src/blocks.ts`, `src/block-examples.tsx`, `App.tsx`, `shell.tsx`, `styles/base.css` | `apps/docs/src/blocks.test.ts`, `apps/docs/e2e/blocks.spec.ts`, `apps/docs/e2e/workspaces.spec.ts` | WP-035 | 검증됨 (AC-1~AC-5. 빈 상태 4유형, 결합 필터·칩·결과 수·0건 복귀·`aria-sort`, 필드·요약 오류와 포커스·미저장 변경·삭제 확인, 4폭×2테마 axe serious 0·넘침 0) |
| FR-DOC-010 | `packages/tokens/src/measure.ts`, `src/index.ts`, `apps/docs/src/theme-overrides.ts`, `src/theme-playground.tsx`, `App.tsx`, `shell.tsx` | `packages/tokens/src/measure.test.ts`, `apps/docs/src/theme-overrides.test.ts`, `apps/docs/e2e/playground.spec.ts`, `apps/docs/e2e/workspaces.spec.ts` | WP-036 | 검증됨 (AC-1~AC-5. 미리보기 한정 재정의와 별칭 전파, 기본 설정에서 9쌍이 보고서와 일치, 스니펫, 잘못된 입력 거부와 초기화, 4폭×2테마 axe serious 0·넘침 0) |
| FR-CMP-014 | `packages/react/src/toast.tsx`, `date-picker.tsx`, `command.tsx`, `pagination.tsx`, `labels.ts`, `packages/css/src/controls.css`, `apps/docs/src/catalog.tsx`(미리보기) | `packages/react/src/testing/controls.test.tsx`, `a11y.browser.test.tsx`(시나리오), `hydration.browser.test.tsx`, `apps/docs/e2e/controls.spec.ts` | WP-037, WP-046 | 검증됨 (AC-1~AC-5). AC-6(CR-079 IME 확정 Enter·두 번째 줄)은 `controls.test.tsx`에서 로컬·CI 통과(PR #100) |
| FR-CMP-015 | `packages/react/src/alert-dialog.tsx`, `selection.tsx`, `avatar.tsx`, `number-input.tsx`, `labels.ts`, `form.tsx`(Field 라벨 id), `packages/css/src/controls.css`, `apps/docs/src/catalog.tsx`(미리보기) | `packages/react/src/testing/selection.test.tsx`, `a11y.browser.test.tsx`(시나리오), `component-css.browser.test.tsx` | WP-038 | 검증됨 (AC-1~AC-6) |
| FR-CMP-016 | `packages/react/src/agent.tsx`, `labels.ts`, `packages/css/src/agent.css`, `apps/docs/src/catalog.tsx`(미리보기) | `packages/react/src/testing/agent.test.tsx`, `a11y.browser.test.tsx`(시나리오), `component-css.browser.test.tsx` | WP-039 | 검증됨 (AC-1~AC-10) CR-077: `participant` 역할, `assistant`·`system` 본문 행 폭 — `component-css.browser.test.tsx` 계산값 시험, `agent.test.tsx`, Message 두 테마 기준 이미지. |
| FR-DOC-004 | `apps/docs/src/token-reference.tsx`, `scripts/build-contrast-report.mjs` | `apps/docs/e2e/tokens.spec.ts` | WP-021 | 검증됨 (AC-1~AC-4와 리포트 누락 폴백. 빌드 산출 `tokens.json`·`contrast-report.json`을 소비하며 화면에서 대비율을 재계산하지 않음) |
| FR-DOC-005 | `apps/docs/index.html`, `src/theme.ts`, `src/App.tsx` | `apps/docs/e2e/shell.spec.ts` | WP-018 | 검증됨 (AC-1~AC-5와 localStorage 차단 폴백. 첫 페인트 스니펫이 React 전 루트 속성을 결정) |
| FR-DOC-006 | `apps/docs/src/guides.tsx`, `src/catalog.tsx` | `apps/docs/e2e/guides.spec.ts` | WP-022 | 검증됨 (AC-1~AC-3. 성공 공지·2초 복귀, polite live region, Clipboard 미지원 시 disabled/선택 가능 코드) |
| FR-DOC-007 | `apps/docs/src/guides.tsx` | `apps/docs/e2e/guides.spec.ts` | WP-022 | 검증됨 (권장/금지 실물 예, 금지 사유, 상태 7종·심각도 4종, Dialog/Drawer 기준, 생략 컴포넌트군 고지) |
| FR-A11Y-001 | `packages/css/src/reset.css`, `src/components.css` | `packages/css/test/bundle.test.ts`, `packages/react/src/testing/action.test.tsx`, `a11y.browser.test.tsx` | WP-008, WP-012, WP-024 | 검증됨 (공유 `:focus-visible` 토큰 규칙과 대체 표시 없는 `outline: none` 0건을 구조 검사하고, 다크·라이트 Chromium 키보드 포커스에서 실제 box-shadow 표시를 확인. focusRing 토큰 대비는 80/80 contrast gate에 포함. **CR-071**: 포커스 규칙 전부가 투명 외곽선을 두고 `outline: none` 0건을 번들 시험이 확인, AC-5는 `apps/docs/e2e/forced-colors.spec.ts`가 Chromium 강제 색 에뮬레이션에서 67개 미리보기의 포커스 가능한 요소 전수를 확인) |
| FR-A11Y-002 | `packages/react/src/data.tsx`, `src/overlay.tsx`, `src/shell.tsx`, `src/testing/a11y-scenarios.tsx` | `packages/react/src/testing/a11y.browser.test.tsx`, `data.test.tsx`, `overlay.test.tsx`, `shell.test.tsx`, `apps/docs/e2e/shell.spec.ts` | WP-014, WP-015, WP-023, WP-024 | 검증됨 (공개 30개 전수 keyboard scenario가 static/focus/toggle/overlay/skip-link 경로를 실행. Dialog·Drawer·DropdownMenu·Select는 Escape 후 trigger 복귀와 외부 Tab 이탈, AppShell은 non-modal Escape 후 외부 이탈, Table/Timeline 도달을 Chromium에서 검증) |
| FR-A11Y-003 | `packages/react/src/status.tsx`, `src/form.tsx`, `src/feedback.tsx`, `packages/css/src/components.css` | React/CSS 단위 테스트, `apps/docs/visual/visual.spec.ts`, 그레이스케일 기준 이미지 3장 | WP-013, WP-016, WP-017, WP-026 | 검증됨 (AC-1~AC-3 상태·심각도 세 채널, 폼 오류, Meter 수치 텍스트와 AC-4 공개 30개 전수·상태 7종·심각도 4종 그레이스케일 구분을 고정 Chromium 스냅샷으로 검증. **CR-071**: AC-5 강제 색 상태 표시를 `bundle.test.ts`(선언)와 `forced-colors.spec.ts`(계산값 15건), 강제 색 기준 이미지 9장으로 검증) |
| FR-A11Y-004 | `src/contrast-cli.ts`, `.github/workflows/ci.yml` | `src/contrast-pairs.test.ts`, `src/contrast/check.test.ts` | WP-007, WP-010 | 검증됨 (AC-1~AC-4. 두 테마 232/232 미달 0건 — dataviz 비텍스트 150건(CP-043~CP-117) 포함, CR-036. decorative 제외·focusRing/border.control/status.neutralEnd 3:1 검사. §2·§8 등 날짜가 박힌 과거 기록의 80/80·82/82는 그 시점 값이라 보존한다. CR-064로 두 테마 244/244) |
| FR-A11Y-005 | `packages/react/src/overlay.tsx`, `src/form.tsx`, `src/feedback.tsx`, `axe-allowlist.json` | `packages/react/src/testing/a11y.browser.test.tsx`, `overlay.test.tsx`, `form.test.tsx`, `feedback.test.tsx` | WP-015, WP-016, WP-017, WP-024 | 검증됨 (Banner alert/status, 장식 아이콘 숨김, Meter/Progress/Spinner 역할·live 상태와 공개 30개×주요 상태×두 테마의 axe serious/critical 0건을 검증. 허용 예외 0건이며 W-050이 실제 allowlist 파일을 표시) |
| FR-DX-001 | `scripts/check-deps.mjs`, 루트 `package.json` `build` 스크립트, `.github/workflows/ci.yml` | 의존 방향 음성 테스트, 각 패키지 스모크 테스트 | WP-001, WP-008 | 검증됨 (AC-1~AC-4. 클린 체크아웃 빌드 순서와 3분 예산, 역방향 의존 실패, 공개 진입점만을 통한 패키지 간 참조, 소스 상대경로 0건을 검증. 생성 타입 때문에 build 후 typecheck 순서를 CR-009로 고정) |
| FR-DX-002 | 각 패키지 `package.json`의 `exports`·`types`, `tsup` DTS 산출, `packages/react/src/types.ts`, `scripts/check-api.mjs` | `packages/*/src/index.test.ts`, `packages/react/src/index.test.ts`, `packages/tokens/src/build/emit-artifacts.test.ts`, `packages/*/etc/*.api.md`, 소비자 스모크(첫 공개 릴리스 표) | WP-001, WP-004, WP-011, WP-018, WP-027, WP-028 | 검증됨 (AC-1 `types`/`exports.types` 선언, AC-2 `any` 0건을 `check:api`가 상시 강제, AC-3은 workspace 밖 신규 앱이 tarball과 npm 레지스트리 0.1.0을 각각 설치해 `tsc --noEmit` 0 오류로 통과, AC-4 내부 타입 누출을 SRS가 지정한 공개 API 추출 리포트로 확인) |
| FR-DX-003 | `packages/tokens/package.json`, `packages/css/package.json`, `packages/react/package.json`, `packages/react/tsup.config.ts`, `scripts/check-size.mjs`, `.github/workflows/ci.yml` | `packages/tokens/src/index.test.ts`, `packages/css/test/exports.test.ts`, `packages/react/src/index.test.ts`, `pnpm size` 음성 픽스처 | WP-003, WP-008, WP-011, WP-025 | 검증됨 (AC-1~AC-4 및 예외 처리. 공개 exports·peer 선언과 React `sideEffects: false`·CSS `*.css` 보존을 검증한다. 멀티 엔트리 청크에서 Button 단독 gzip 527바이트/4KB, CSS 전체 7,720바이트/20KB이며 초과 시 exit 1과 기여 모듈을 출력한다.) |
| FR-DX-004 | `packages/react/src/testing/ssr.tsx`, `src/testing/public-components.ts`, `apps/docs/src/main.tsx`, `App.tsx` | `ssr.test.tsx`, `hydration.browser.test.tsx`, `apps/docs/e2e/shell.spec.ts` | WP-011, WP-018, WP-023 | 검증됨 (AC-1 공개 30개 renderToString 예외 0, AC-2 browser-global 접근 0, AC-3 공개 30개 server root 보존·recoverable error 0. 문서 `/` 프리렌더 DOM 보존과 딥링크 불일치 client mount 경계를 실제 Chromium에서 검증) |
| FR-DX-005 | `.changeset/config.json`, `scripts/check-changesets.mjs`, `scripts/is-version-packages-commit.mjs`, `scripts/check-api.mjs`, `scripts/check-release-tags.mjs`, `scripts/release-rollback.mjs`, `.github/workflows/release.yml` | `check:changesets`·version commit 양성/음성 분류·`check:api` 음성 픽스처, `changeset version`, 0.1.0/0.1.1 OIDC publish·provenance, annotated tag local/remote 검증, npm rollback 실증 | WP-027 | 검증됨 (AC-1 드리프트 exit 1 + major 규약, AC-2 CHANGELOG Refs와 LF/CRLF 동일 파싱, AC-3 react-only 0.1.1 bump 실증, AC-4 마이그레이션 노트 강제. 일반 commit의 `status --since`는 유지하고 이미 Changeset을 소비한 bot version commit만 구조 검증 후 skip. Release runs 29569125471·29586062062와 323.8초 실제 롤백으로 외부 경로까지 확인) CR-082: AC-3은 0.x(`linked`) 한정. `fixed` 리허설에서 changeset 없는 패키지도 함께 오르고 빈 버전 제목이 남는 것을 확인했다. |
| FR-DX-006 | `scripts/check-api.mjs`, `packages/react/src/deprecation.ts`, `scripts/public-surface.mjs`, `etc/public-surface.txt`, `scripts/check-consumer.mjs`, `.github/workflows/ci.yml`(consumers·cross-browser), `apps/docs/playwright.cross.config.ts` | `scripts/public-surface.test.mjs`, `packages/react/src/testing/deprecation.test.ts`, `scripts/package-exports.test.mjs`, `apps/docs/e2e-cross/engines.spec.ts`, 검증 계획 §1.0 준비도 표 | REL-005, WP-041, WP-042, WP-043 | 검증됨 (2026-12-18: 1.0.0 발행, CR-099. 검증 계획 §1.0 준비도 표 AC-1 ~ AC-7 충족. AC-1·AC-2 WP-041, AC-4 매트릭스 WP-042, AC-5 CR-098, AC-7 `fixed`. OD-005 ~ OD-008 closed(CR-076)) CR-077: CLI 옵션·위치 인자를 `bin arguments` 구역으로 검출(`scripts/public-surface.test.mjs` `cliArguments`). CR-082: AC-3 개발 빌드 경고 장치(`warnDeprecated`)와 `@deprecated` 짝 검사. |
| FR-CMP-017 | `packages/react/src/layout.tsx`, `src/typography.tsx`, `src/accordion.tsx`, `packages/css/src/primitives.css` | `packages/react/src/testing/primitives.test.tsx`, `a11y.browser.test.tsx`(시나리오 7), `apps/docs/visual/visual.spec.ts`(기준 12장), `etc/public-surface.txt` | REL-005, WP-044 | 검증됨 (AC-1~AC-7, 로컬. CI는 PR에서 확인) |
| FR-CMP-018 | `packages/react/src/context-menu.tsx`, `src/slider.tsx`, `src/tree.tsx`, `src/labels.ts`(`SliderLabels`), `packages/css/src/extensions.css` | `packages/react/src/testing/extensions.test.tsx`, `a11y.browser.test.tsx`(시나리오 7, 키보드 경로 3), `apps/docs/visual/visual.spec.ts`(기준 8장) | WP-045 | 검증됨 (AC-1~AC-4. ContextMenu: contextmenu 이벤트·Shift+F10으로 열기, `cdt-menu` 표면, Escape 닫기. Slider: 썸 이름·범위 라벨·`aria-labelledby`·`valueText` 추적·disabled. Tree: 역할·수준·위치·펼침·한 행 탭 정지·→↓·Enter·Space·클릭 선택·제어 선택·서버 렌더 행) CR-080: AC-5 타이프어헤드 — `extensions.test.tsx`(판정 함수·포커스 이동·조합 키 무시), a11y 키보드 경로. |
| FR-CMP-019 | `packages/react/src/file-upload.tsx`, `src/labels.ts`(`FileUploadLabels`·`FileRejectionReason`), `packages/css/src/extensions.css` | `packages/react/src/testing/file-upload.test.tsx`, `a11y.browser.test.tsx`(시나리오 3, 키보드 경로), `component-css.browser.test.tsx`(포커스 링 면), `apps/docs/visual/visual.spec.ts`(기준 2장) | WP-047 | 검증됨 (AC-1~AC-3. accept·크기·개수 규칙, 네이티브 입력 이름·Field 연결, 놓기·dragging 상태, 거절 상태 줄과 `aria-describedby`, 제거 뒤 포커스 복귀, 비활성, labels, 두 테마 axe) |
| WP-048 | FR-QA-004 AC-7 | done | `Visual baselines` 워크플로(JOB-CI-008): 브랜치를 골라 고정 컨테이너에서 기준 이미지를 갱신·재검증하고 PNG만 커밋, 새 커밋에 CI 디스패치. `ci.yml`에 `workflow_dispatch`. PR #107 `fbf4b27`. 첫 실행에서 `--update-snapshots=all`이 186장을 모두 다시 쓰는 것을 발견해 `changed`로 고쳤다. 실행 #1(44923072012): `main` 입력을 첫 단계에서 거부, 이후 단계 모두 건너뜀. 실행 #2(44923111446): 일부러 깨뜨린 `Badge-dark` 하나를 두고 돌렸더니 `--update-snapshots=all`이 기준 이미지 186장을 모두 다시 써 커밋했다(`bda432b`). 기존 PNG가 여러 환경에서 만들어져 비교는 통과해도 바이트가 달랐기 때문이다. `scripts/test-visual.mjs`를 `--update-snapshots=changed`(비교에 실패하거나 없는 것만 다시 씀)로 고쳤다. 실행 #3(44923953606): 같은 조건에서 `Badge-dark` 한 장만 커밋했다(`8383f24`). 두 봇 커밋에 디스패치된 CI(#321 44923846062, #322 44924591921)가 모두 통과했다. 시험용 커밋(깨뜨린 이미지와 그 복구)은 브랜치에서 지웠다. CR-081 |
| FR-CMP-010 | `packages/react/src/workbench.tsx`(Combobox·MultiSelect·DataTable·WorkbenchLayout·DetailInspector·PathList·CopyButton), `packages/css/src/components.css` | `packages/react/src/testing/workbench.test.tsx`, `component-css.browser.test.tsx`(CR-064 분할 패널·선택 행), `apps/docs/e2e/workspaces.spec.ts`, `scripts/measure-workspaces.mjs` | WP-030 | 검증됨 (AC-1~AC-6. CR-041 WP 표의 WP-030 `done`을 이 표로 옮겼다. IME 조합·안정 행 ID·닫기 후 복귀·URL 조건은 브라우저 E2E가, 경계 입력 측정은 `workspaces.spec.ts`의 생산 측정이 덮는다. 2026-10-24 CR-077 회차 단위 923·E2E 87 통과). AC-7·AC-8(CR-079): `workbench.tsx`의 `fit`, `workbench.css`의 고정 오프셋, `apps/docs/src/workbench-context.ts`·`workbench-example.tsx` — `workbench.test.tsx`, `component-css.browser.test.tsx`(CR-079 두 건), `apps/docs/src/workbench-context.test.ts`, `workspaces.spec.ts`(뒤로 가기 복원)에서 로컬·CI 통과(PR #100) CR-080: AC-9 선택 행 레일 — `component-css.browser.test.tsx`(ltr·rtl). |
| FR-CMP-011 | `packages/react/src/relation.tsx`(RelationGraph), `packages/css/src/components.css` | `packages/react/src/testing/relation.test.tsx`, `apps/docs/e2e/workspaces.spec.ts` | WP-031, WP-046 | 검증됨 (AC-1~AC-5. CR-041 WP 표의 WP-031 `done`을 옮겼다. 결정적 SVG 배치, 목록 대안, 방향·근거·불확실/해제 상태, 300-node 측정). AC-6(CR-079 추론 간선·초점 배치)은 `relation.test.tsx`·`workspaces.spec.ts`에서 로컬·CI 통과(PR #100) CR-080: AC-7 라벨 맞춤 — `relation.test.tsx`(라틴·한글·간선, title 전체). |
| FR-CMP-012 | `packages/react/src/workbench.tsx`(ProcessingStatus), `packages/css/src/components.css` | `packages/react/src/testing/workbench.test.tsx`, `apps/docs/e2e/workspaces.spec.ts`(상태·테마·폭 매트릭스, 축소 모션·200% 글자) | WP-032 | 검증됨 (AC 전부. CR-041 WP 표의 WP-032 `done`을 옮겼다. 수신/저장/처리/색인 상태와 권한 기반 합성 행동) |
| FR-CMP-013 | `packages/react/src/interaction.tsx`(Tabs·Popover·Collapsible), `shell.tsx`(AppShell 트리거 복귀·라우트 main 포커스), `labels.ts`, `packages/css/src/components.css` | `packages/react/src/testing/interaction.test.tsx`, `shell.test.tsx`, `labels.test.tsx`, `component-css.browser.test.tsx`(Tabs CR-065·067), `scripts/check-consumer.mjs`(CI consumers 잡 JOB-CI-006), `apps/docs/e2e/screens.spec.ts` | WP-029, WP-033 | 검증됨 (AC-1~AC-6. CR-041 WP 표의 WP-029 `done`을 옮겼다. AC-4의 React 18·19 Vite와 Next App Router 소비는 WP-042부터 CI consumers 잡이 매 PR 실행한다. AC-5 labels는 CR-053, AC-6 Tabs는 CR-065·067·071 정정 기준) |
| FR-QA-001 | `src/theme-contract.ts`, `src/token-source.ts` | `src/theme-contract.test.ts` | WP-006, WP-010 | 검증됨 (AC-1~AC-3. 실제 dark/light semantic·component 키 대칭과 `themeSpecific` 예외를 검사. `derivePalette`가 base에 없는 override 키를 `TOK-THEME-KEY`로 막아, 키 집합 비교만으로는 보이지 않는 오타 경로를 닫는다 — CR-035) |
| FR-QA-002 | `packages/react/src/testing/public-components.ts`, `src/testing/contract.tsx` | `src/testing/public-components.test.ts`, `src/testing/contract.test.tsx`, `src/testing/shell.test.tsx` | WP-011, WP-012~017, WP-023 | 검증됨 (AC-1 공개 30개 전수 테스트 파일·SSR registry, AC-2 FR/AC 명명, AC-3 공유 스위트와 컴포넌트군별 상호작용 테스트를 검증.) |
| FR-QA-003 | `vitest.a11y.config.ts`, `packages/react/src/testing/a11y-scenarios.tsx`, `axe-allowlist.json`, `.github/workflows/ci.yml` | `packages/react/src/testing/a11y.browser.test.tsx` | WP-024 | 검증됨 (공개 30개를 덮는 49개 기본/disabled/error/interactive/open scenario × 다크·라이트 = 98 axe 실행, serious/critical 0건. 유한 진입 animation 완료 뒤 안정 상태를 감사하고 무한 Spinner는 대기만 제외한다. 정상 164 passed/1 negative fixture skipped를 4회 연속 확인. fixture 활성화 시 `button-name(critical)` 검출과 exit 1을 실증. JSON report와 실패 screenshot을 30일 보존) |
| FR-QA-004 | `Dockerfile.visual`, `compose.visual.yml`, `scripts/test-visual.mjs`, `apps/docs/playwright.visual.config.ts`, `.github/workflows/ci.yml` | `apps/docs/visual/visual.spec.ts`, 기준 이미지 168장(CR-068: 공개 컴포넌트 67 × 2 + 열린 상태 11 × 2 + 회색조 3; CR-071: 강제 색 9) | WP-026, CR-068, CR-071 | 검증됨 (**CR-068 (2026-10-23)**: 상태 `approved`, AC-1을 공개 컴포넌트 전부로 정정, AC-5 열린 상태 추가. REL-004 이월 구현. AC-1~AC-4: 12개×2테마, 1% 상한, 명시적 `--update`, Playwright Noble digest 고정(1.61.1 → 1.66.1, CR-089 PR 7). 정상 3회 flake 0, 36% 음성 픽스처 exit 1과 diff 아티팩트 실증) **CR-034 기준 이미지 갱신 (2026-08-06)**: `h2`·`h3` 헤딩 스케일이 들어가면서 27장 중 16장이 1% 상한을 넘었다. 환경 요인을 배제하기 위해 같은 컨테이너에서 `main`(35f0d3b)을 먼저 돌려 27/27 통과를 확인했다. 16장의 diff는 전부 (a) 헤딩이 실제로 커진 것과 (b) 그 아래 내용이 세로로 밀리며 글리프·헤어라인이 재래스터화된 것이었고, 색·치수·형태 변화는 없었다. `pnpm test:visual --update`(FR-QA-004 AC-3)로 갱신한 뒤, 원래 통과하던 11장은 되돌렸다 — `--update-snapshots=all`이 그 11장까지 다시 쓰기 때문이다. **함께 발견된 사실**: Card-light 기준 이미지는 `surface.tint.1`이 존재하기 전(8e4d446)에 만들어졌고, 당시 `.cdt-card`의 `background` 단축 속성은 정의되지 않은 커스텀 프로퍼티 탓에 computed-value 시점에 무효가 되어 카드에 배경이 아예 없었다(옛 이미지의 좌상단·우하단이 모두 Panel 색 `(241,244,248)`). CR-031이 토큰을 추가해 고쳤지만 기준 이미지는 갱신되지 않았고, pixelmatch의 지각 허용치가 옅은 tint를 흡수해 게이트가 이를 잡지 못했다. 카드가 보이는 나머지 기준 이미지(Card-dark 등)도 같은 이유로 낡아 있으며, 통과 중이라 이번 커밋에서는 건드리지 않았다. CR-081: 갱신은 `.github/workflows/visual-baselines.yml`(JOB-CI-008)로 고정 컨테이너에서 한다(AC-7). 2026-11-21 실행 #1(거부)·#3(한 장만 갱신)과 디스패치 CI #321·#322로 확인했다. |

상태값: `미착수` / `부분` / `구현됨` / `검증됨`

## 4. 편차(Deviation) 로그

**`CR-037`은 사후 정정이다.** `DEV-028`~`DEV-034`는 2026-09-03에 발견·수정돼 PR #14·#18·#19로 병합됐고 0.3.0이 그 상태로 발행됐다. 그 라운드는 "문서가 요구한 동작을 코드가 지키지 못한 것"으로 판정해 CR을 열지 않았는데, PR #14·#15의 머지 후 리뷰가 그 판정이 일곱 전부에는 맞지 않는다고 지적했고 그 지적이 옳았다 — `motion.spin` 토큰과 `cdt-badge__dismiss` 클래스는 공개 API를 넓혔고, `aria-sort` 표시기는 어느 AC도 승인한 적이 없었다. `CR-037`이 그 계약을 승인 범위로 들였다. **아래 행의 발견일·내용·상태는 당시 사실 그대로 보존한다** — 처리 CR 칸만 사후에 연결됐으며, CR이 구현보다 먼저 있었던 것처럼 읽어서는 안 된다.

| DEV ID | 발견일 | 유형 | 내용 | 관련 ID | 처리 CR | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| DEV-073 | 2026-12-01 | CI 실패 (배포) | **Deploy Docs가 방금 올린 Pages artifact를 찾지 못해 실패한다.** `deploy-pages`가 업로드 직후 run의 artifact 목록을 한 번 조회하는데, 그 목록에 `github-pages`가 아직 없다. run 126(2026-12-01, v5): 19:50:44.88 업로드 확정, 19:50:45.37 "Found 1 artifact(s)" 뒤 "No artifacts named github-pages were found". v4에서 run 114·118·120도 같았다(재실행은 114·118 통과, 120은 중복 artifact로 실패). CR-087의 v5 갱신으로 풀리지 않았다. 이 실패 동안 문서 사이트는 직전 배포로 남는다(run 126 실패로 `1a3150d`가 배포되지 않음). 수정: 배포 전 목록에 보일 때까지 기다린다(CR-091). 확인(2026-12-01): Deploy Docs #127에서 대기 단계가 두 번째 조회에서 artifact를 보고 배포가 통과했다 | FR-DOC-001, JOB-BUILD-004 | CR-091 | closed |
| DEV-072 | 2026-11-27 | 외부 도구 편차 | **Vite 8 기본 설정으로 빌드하면 `:dir(rtl)` 미러링이 사라진다.** Vite 8은 CSS를 Lightning CSS로 minify하고 기본 target(Chrome 111·Edge 111·Firefox 114·Safari 16.4)에 맞춰 문법을 낮춘다. Chrome은 120부터 `:dir()`을 지원하므로 Lightning CSS가 `@conductor-by-89soone/css`의 `:dir(rtl)` 규칙 8개를 모두 `:is(:lang(ae),:lang(ar),…)`로 바꾼다. 이 선택자는 문서 언어를 보고 `dir` 속성을 보지 않아, `dir="rtl"`만 준 화면에서 FR-CSS-006 미러링이 일어나지 않는다. 문서 사이트를 Vite 8로 올리며 발견했다: `[webkit] NFR-005 · FR-CSS-006: the switch thumb mirrors under dir=rtl`가 기대 -9, 실제 9로 실패. 발행 CSS는 그대로이고 문서 사이트는 `css.lightningcss.exclude: Features.DirSelector`로 고쳤다(CR-089 PR 2). 남은 영향: Vite 8 이상 또는 Lightning CSS를 `:dir()` 미지원 target으로 쓰는 소비자. agent-ai-platform은 Vite 6이고 RTL 화면이 없다. 사용자 결정(2026-12-15): 두 가지 모두. 수정(CR-094): css README에 `Features.DirSelector` 제외 안내, JOB-CI-006에 그 README 블록을 그대로 쓰는 Vite 8 소비자와 모든 소비자의 `dir="rtl"` 미러링 검사. PR #130 CI consumers 잡에서 네 소비자 통과 | FR-CSS-006, NFR-005, JOB-CI-006 | CR-089, CR-094 | closed |
| DEV-071 | 2026-11-25 | 문서·구현 불일치 | **작업 목록의 잡 타임아웃이 워크플로에 걸려 있지 않다.** 비동기 작업 §1은 JOB-CI-002(5분)·JOB-CI-003(3분)·JOB-CI-005(10분)·JOB-CI-006(15분)·JOB-CI-007(10분)·JOB-CI-008(20분)·JOB-REL-001(5분)에 타임아웃을 적었지만 `ci.yml`·`visual-baselines.yml`·`release.yml`에는 `timeout-minutes`가 하나도 없었다. 2026-11-24 main CI #329에서 cross-browser 잡이 브라우저 내려받기로 18분 멈췄다. JOB-CI-007은 CR-083으로 걸었다. 나머지는 목록 값이 잡 전체인지 시험 단계인지 정해야 한다. JOB-CI-003(3분)은 최근 잡 시간 3분 30초 ~ 4분보다 짧고, JOB-CI-005(10분)는 최대 8분 25초와 가깝다. CR-084: 사용자가 권장안을 골라 모든 워크플로 잡에 상한을 걸고 목록 값을 맞췄다(JOB-CI-003 10분, JOB-CI-005 15분, JOB-REL-001 15분, verify 20분) | JOB-CI-002~008, JOB-REL-001 | CR-083, CR-084 | closed |
| DEV-070 | 2026-11-24 | CI 첫 로드 지연 (결함 후보에서 정정) | **WebKit에서 문서 사이트 라우트가 Suspense 대체 화면("Loading…")에서 멈춘 적이 있다.** 2026-11-23 PR #111 CI의 cross-browser 잡(JOB-CI-007)에서 `[webkit] NFR-005: every public component page renders without an uncaught error`가 첫 페이지 `/#/components/Button`에서 실패했다. trace에서 load 이벤트가 오고 라우트 청크(`index-BUcTvsV8.js`, `catalog-Dc_Du9CD.js`와 CSS·`relation`·`overlay`·`guides`·`interaction`·`contrast-report`)가 모두 0.3초 안에 200으로 왔다. 그런데도 `main`은 5초 동안 "Loading…"이었고 `.docs-preview`가 생기지 않았다. 같은 잡의 Firefox와 나머지 7건은 통과했다. 그 PR이 문서 사이트 빌드 102개 파일을 바꾸지 않았고, 같은 입력이 main CI #325에서 통과했으며, 한 번 다시 돌려 통과했다. 그래서 PR 탓은 아니지만 사용자 Safari에서도 일어날 수 있는 결함 후보다. 가설(미확인): Vite의 라우트 preload가 기다리는 스타일시트 `load` 이벤트를 WebKit이 가끔 내지 않아 `lazy()` 프로미스가 끝나지 않는다. 이 세션에는 WebKit이 없어 로컬 재현은 하지 않았다. 다음 단계: WebKit으로 재현하거나, 라우트 로딩에 진단 기록을 붙여 CI에서 관찰한다. 사용자 결정(2026-11-24): "WebKit은 편차로 기록해". 조사(2026-11-25, CR-085): 멈춘 것이 아니라 늦었다. trace 마지막 스냅숏(18.02초)에 `.docs-preview` 7개가 있고 17.55초 프레임은 아직 대체 화면이다. 청크 도착 약 5.3초 뒤에 그려졌다. 로컬 WebKit 첫 로드 780회(CPU 부하 포함)는 0.4 ~ 0.9초, 멈춤 0회. 수정: 각 시험 페이지의 첫 라우트 대기를 15초로 | NFR-005, FR-DX-006 AC-4, JOB-CI-007, W-020 | CR-085 | closed |
| DEV-069 | 2026-11-24 | 구현 결함 | **패키지 디렉터리를 바꾼 PR이 changeset 없이 병합돼 main의 Release 실행이 실패했다.** PR #111(CR-082)이 `packages/react/src`에 내부 함수와 그 시험을 더했다. 발행 dist는 바이트 단위로 같아 changeset을 두지 않았다. 그런데 release.yml version 잡의 "마지막 릴리스 이후 변경에 changeset이 있다" 검사(`changeset status --since <마지막 태그>`)는 dist가 아니라 패키지 디렉터리의 파일 변경을 본다. 그래서 병합 커밋 `8c74e7d`의 Release run 165가 "Some packages have been changed but no changesets were found"로 실패했다. PR CI는 이 검사를 돌리지 않아 병합 전에 드러나지 않았다. 로컬 재현: #111 head `66170ef`에서 `changeset status --since 72a7a57`이 종료 코드 1이다. 수정: ① react `patch` changeset(내부 변경이고 설치되는 코드는 같다고 적는다) ② CI verify가 PR에서 같은 검사를 기준 브랜치에 대해 돌린다(`fetch-depth: 0`, 봇의 version PR은 건너뜀). 확인: PR #112에서 새 검사가 react patch를 보고 통과했고, 병합 `0c77df2`의 Release run 166이 통과해 Version packages PR #113(react 0.21.1)을 열었다 | FR-DX-005, JOB-REL-001, WP-043 | CR-082 | closed |
| DEV-068 | 2026-11-18 | 검증 편차 | **시각 기준 이미지 셋을 고정 컨테이너 밖에서 만들었다.** FR-QA-004·JOB-CI-003은 `Dockerfile.visual`의 Playwright 1.61.1(Chromium 1228)에서만 기준 이미지를 갱신하도록 정한다. 이 세션에는 Docker 데몬이 없고, Chromium 1228 내려받기는 처음엔 네트워크 정책(cdn.playwright.dev)에, 호스트를 허용한 뒤에는 실행 권한 검사에 막혔다. DEV-045·DEV-056과 같은 방법으로 미리 설치된 Chromium 1243과 Inter를 뺀 fontconfig로 렌더했다. 같은 조건에서 main `5bd3bef`의 기준 190장 중 189장이 1% 안에서 일치했다(CopyButton 라이트 2%: 바꾸지 않은 컴포넌트라 브라우저 판 차이로 보고 갱신하지 않았다). 갱신한 것은 실패한 셋 — 새 `FileUpload-dark`·`FileUpload-light`와 높이가 바뀐 `AllComponents-grayscale-dark`이다. 필드 배경·선택 행 레일·셀 줄바꿈·라벨 맞춤은 기존 기준 이미지의 1% 상한과 픽셀 색 임계 안이라 그 이미지들은 그대로 통과했다. 최종 판정은 PR CI의 visual regression 잡이다. PR #103 head `e7436b8`의 그 잡(Playwright 1.61.1 고정 컨테이너)이 통과했다 | FR-QA-004, DEV-045, DEV-056 | CR-080 | closed |
| DEV-067 | 2026-10-24 | 검증 편차 | **설치 소비자 검사 스크립트가 낡아 실행하면 실패했다.** `scripts/check-consumer.mjs`는 WP-029 뒤 CI에도 `package.json`에도 연결되지 않아(DEV-065) 아무도 돌리지 않았다. WP-042로 처음 다시 돌리자 ① Popover를 Escape로 닫은 직후 포커스가 트리거에 있다고 즉시 단정해 실패했다 — CR-047의 퇴장 애니메이션 동안 포커스는 아직 닫기 버튼에 있고 600ms 안에 트리거로 돌아온다(감소 모션이면 즉시). 동작은 정상이고 단정이 틀렸다. ② DataTable·DetailInspector·RelationGraph의 접근성 이름이 CR-053으로 영어 기본 문구가 됐는데 스크립트는 한국어 이름을 찾았다. 포커스 복귀를 2초까지 기다리게 하고 이름 다섯을 현재 기본 문구로 고쳤다. 로컬에서 vite18·vite19·next19 3/3 통과, 콘솔 오류 0 | NFR-005, FR-DX-006 AC-4 | CR-075 (WP-042) | closed |
| DEV-066 | 2026-10-24 | 검증 편차 | **0.16.0 발행이 릴리스 audit 게이트에서 멈췄다.** release.yml `publish` 잡(run 40084277740)의 `pnpm audit --audit-level high`가 새 권고 GHSA-mrhx-c7xc-m3w5(zod <4.6.6, high)로 실패했다. 경로는 개발 도구 `lighthouse@13.4.0 > puppeteer-core@25.3.0 > chromium-bidi@16.0.1 > zod@3.25.76`뿐이고 `pnpm audit --prod`에는 high가 없다. 게시 단계 전에 멈춰 npm에 올라간 것은 없다. 루트 개발 의존성 `lighthouse`를 ^13.5.0으로 올려 `chromium-bidi@157`·`zod@4.6.7`로 바꿨다. 예외(`ignoreGhsas`)는 더하지 않았다 | NFR-002, JOB-REL-001 | — (개발 의존성 갱신, 패키지 변경 없음) | closed |
| DEV-065 | 2026-10-24 | 검증 편차 | **NFR-005 호환성 매트릭스의 일부가 CI에서 실행되지 않는다.** NFR-005와 검증 계획 §2는 React 18·19와 지원 브라우저(Chrome·Firefox·Safari·Edge 최근 2개 메이저)를 CI 매트릭스로 잰다고 적는다. `ci.yml`의 매트릭스는 Node 20·22뿐이고, 저장소 개발 의존성은 React 19.2.7, 브라우저 시험은 Chromium뿐이다. React 18 설치 소비자 검사(`scripts/check-consumer.mjs`의 `vite18` 고정 장치)는 있지만 CI 잡과 `package.json` 스크립트에 연결돼 있지 않다 | NFR-005, FR-DX-006 AC-4 | CR-075 | closed |
| DEV-064 | 2026-10-24 | 구현 편차 | **문서 사이트 컴포넌트 페이지에서 폭 약 850px 미만일 때 Table 예제 오른쪽이 잘리고 닿을 수 없었다.** `.docs-stage > .docs-preview`가 grid 항목 기본값 `min-width: auto`로 표의 800px 최소 폭까지 넓어져 스테이지의 `overflow: hidden`에 잘렸다. 표 자체 스크롤러는 동작하지 않았다. 2026-10-24 품질 재평가의 320·560·800px 측정에서 발견 | FR-DOC-003, FR-CMP-005 | CR-073 | closed |
| DEV-063 | 2026-10-23 | 문서/CI 불일치 | **검증 계획은 문서 사이트 Playwright E2E(`pnpm test:e2e`)를 PR·main 게이트로 적었지만, `.github/workflows/ci.yml`은 그 명령을 실행하지 않는다.** CI의 `verify`는 `pnpm test`·`test:a11y`·`lighthouse` 등을 돌리고, `visual regression`은 `test:visual`만 돌린다. 그래서 `apps/docs/e2e/*.spec.ts`(CR-071의 `forced-colors.spec.ts` 포함 86건)는 로컬에서만 실행돼 왔다. CR-071의 PR #85 CI 로그를 확인하다 발견. CR-071의 강제 색 상태는 CI에서 `bundle.test.ts`(선언)와 강제 색 기준 이미지 9장이 막고, 계산값 판정과 67개 컴포넌트 포커스 전수는 로컬 게이트다. 해결(CI에 문서 E2E 잡 추가 또는 검증 계획 정정)은 사용자 결정 대기. 잡을 추가하면 `screens.spec.ts` QA-003·QA-004 포커스 순서 시험(로컬 23~26초, 기본 한도 30초)의 시간 여유부터 다뤄야 한다 | FR-DOC-001~007, FR-A11Y-001 AC-5, FR-A11Y-003 AC-5 | CR-072 (DEV-048의 중복. CR-071이 기록) | closed |
| DEV-062 | 2026-10-22 | 문서/코드 불일치 | **SRS 두 조항이 라이트 장식 경계에 서로 다른 것을 요구했고, 구현은 어느 쪽도 온전히 따르지 않았다.** FR-THM-002 AC-3은 라이트 `border.subtle`·`default`·`strong`에 비텍스트 3:1을, FR-THM-005 AC-4(OD-001)는 같은 토큰을 대비 검사 제외로 정했다. 토큰 명세 6.3은 AC-3을 따라 `border.default`·`border.strong`을 불투명 중간 회색(`surface.raised` 위 4.36·5.52)으로 정해 다크(1.37·1.75)의 세 배 무게가 되었고 컨트롤 경계(4.63)와 구분되지 않았다. 그러면서 `border.subtle` `#e2e8f0`은 1.04~1.23으로 AC-3도 지키지 못했다. 이를 검사하는 시험은 없었다. 사용자 지적(2026-10-22, 라이트 테두리가 어정쩡하다)에서 발견 | FR-THM-002, FR-THM-005 | CR-065 | closed |
| DEV-061 | 2026-10-21 | 문서/코드 불일치 | **입력 placeholder의 대비를 입력이 칠하지 않는 표면에서 읽었다.** `components.ts`의 `input.placeholder` 설명과 토큰 명세 7.5절은 "다크 입력은 `surface.base` 위"라고 가정했지만 `.cdt-input`·`.cdt-textarea`·`.cdt-select__trigger`는 `surface.raised`를 칠한다(CR-019). `text.faint` placeholder는 그 위에서 다크 3.22:1·라이트 4.36:1이었다. 함께 `NumberInput` 내부 입력에는 placeholder 규칙이 없어 브라우저 기본 회색(다크 4.27:1)이었다. PR 조사 화면 감사(2026-10-21)와 CR-064 브라우저 시험에서 발견 | FR-THM-005, C-051, C-081 | CR-064 | closed |
| DEV-060 | 2026-10-19 | 소비자 검증 편차 | **닫힌 `Tool` 카드 아래에 12px 빈 띠가 남았다.** agent-ai-platform DS-PILOT-11에서 발견. Radix가 닫힌 Collapsible 내용을 `hidden`으로 남기는데 `.cdt-tool__content { display: grid }`가 그것을 덮었다. `[hidden] { display: none }`을 두고, 모든 시나리오의 `[hidden]` 요소가 `display: none`인지 확인하는 브라우저 계약(`hidden-contract.ts`)을 더했다 | FR-CMP-016, C-086 | CR-062 | closed |
| DEV-059 | 2026-10-15 | 구현 편차 | **`Checkbox`가 C-055의 20×20 상자 대신 40×40 상자를 그렸고, `Switch`의 포커스 링이 24px 트랙이 아니라 42×40 히트 상자에 그려졌다.** 사용자 보고로 발견. 두 컨트롤의 버튼 상자를 시각 크기로 바꾸고 40px 히트 영역을 투명 `::after`로 옮겼다. PR CI(head `da8e920`)의 visual regression에서 체크박스가 작아진 `AllComponents-grayscale-dark` 한 장만 기준을 넘었다. Docker 데몬이 없어 DEV-045·DEV-056과 같은 방법으로 그 한 장만 갱신했고, 같은 조건에서 27장 모두 통과한다 | FR-CMP-007, FR-A11Y-002, C-054, C-055 | CR-059 | closed |
| DEV-058 | 2026-10-13 | 소비자 검증 편차 | **`AppShell` 안의 `DropdownMenu` 항목이 라우트를 바꾸면 포커스가 새 화면의 main에 남지 않는다.** agent-ai-platform 파일럿(CR-055)에서 드러났다. 메뉴가 열린 동안 Radix 포커스 범위가 AppShell의 main 포커스(routeKey 변경)를 되돌리고, 닫힐 때 트리거로 보낸다. 트리거 복귀만 막으면 body로 빠진다. 소비자는 `DropdownMenu.Content`의 `onCloseAutoFocus`에서 기본 동작을 막고 main에 직접 포커스를 준다(파일럿 `packages/web/src/shell/AppShell.tsx`, 시험 `test/integration/shell.test.tsx`). 패키지 쪽 해법(라우트 변경 시 열린 메뉴의 복귀 대상을 main으로 바꾸는 계약)은 후속 CR 후보다 | FR-CMP-006, FR-CMP-009, FR-A11Y-002, C-070 | CR-055, CR-056 | closed |
| DEV-057 | 2026-10-13 | 소비자 검증 편차 | **`component.css`만 쓰는 소비자에서는 NavList 항목의 포커스 링을 패키지가 그리지 않는다.** `component.css`는 reset을 뺀 진입점인데, NavList 항목은 reset의 전역 `:focus-visible` 링에 기대고 자기 규칙이 없다. 파일럿은 기존 전역 링 규칙(`--focus-ring` = `--cdt-focus-ring` 별칭)을 남겨 해결했다. 함께 확인한 것: 소비자의 레이어 밖 전역 규칙(`a { color }`)은 `@layer cdt.*`를 언제나 이긴다(ADR-005의 설계대로다). 파일럿은 `a:not([class*="cdt-"])`로 좁혔다. 후속 CR 후보는 두 가지다. ① NavList 항목에 컴포넌트 레이어의 링을 둔다. ② 시작 안내(W-010)에 레이어 밖 규칙과의 관계를 적는다 | FR-CSS-001, FR-A11Y-001, FR-CMP-009, ADR-005, C-071 | CR-055, CR-056 | closed |
| DEV-056 | 2026-10-13 | 검증 편차 | **CR-054 PR CI의 visual regression이 실패했고, 그 기준 이미지를 고정 컨테이너 밖에서 다시 만들었다.** 실패 원인은 둘이었다. ① `visual.spec.ts`가 카탈로그 타일 수를 47로 고정해 두었다. 이제 `component-meta.json`의 길이에서 읽는다. ② 타일 4개가 늘어 `AllComponents-grayscale-dark` 전체 화면 기준 이미지가 달라졌다. 이 샌드박스에는 여전히 Docker 데몬이 없어, DEV-045와 같은 방법(Chromium 1194 + Inter를 뺀 fontconfig)으로 **이 이미지 한 장만** 갱신했다. 같은 조건에서 나머지 26장은 갱신 없이 1% 안에서 일치했다. PR CI(head `684370d`)의 visual regression 잡이 통과했다 | FR-QA-004, FR-A11Y-003 AC-4, DEV-045 | CR-054 | closed |
| DEV-055 | 2026-10-13 | 문서 결함 | **CR-052가 SRS 4.3 Out of Scope의 "런타임 토큰 편집기" 행을 고치지 않았다.** 그 행은 "문서 사이트의 테마 토글까지만 포함한다"고 적고 있었고, 테마 플레이그라운드(FR-DOC-010)와 어긋났다. 플레이그라운드는 미리보기 영역에만 재정의를 걸고 토큰 소스를 바꾸지 않으므로 제외 취지와는 맞는다. 행의 문구를 그 경계로 고쳤다. CR-054 cascade 중 SRS를 다시 읽다가 발견했다 | FR-DOC-010, SRS 4.3 | CR-054 | closed |
| DEV-054 | 2026-10-13 | 구현 편차 (기존) | **W-021이 FR-DOC-003 요구사항의 "사용 규칙"을 렌더하지 않았다.** 요구사항 문장과 와이어프레임 W-021 섹션 정의(§ 사용 규칙: 권장 예/금지 예와 금지 사유)는 컴포넌트마다 사용 규칙을 요구했다. 그러나 AC-1~AC-5가 프리뷰·props·조합·테마·누락만 검사해서, 상세 화면에는 프리뷰·Import·CSS 클래스·Props만 있었다(원장도 FR-DOC-003을 AC-1~AC-5로 검증됨 처리). CR-048이 AC-6을 더하고 47종 지침과 빌드 검사로 해소했다 | FR-DOC-003 | CR-048 | closed |
| DEV-053 | 2026-10-12 | 구현 결함 | **W-014 Playground의 `motion.bounce` 점이 재생 중 트랙 끝을 넘어 재생 버튼 위로 나갔다.** 점이 트랙 전체 폭을 이동했는데 `ease.overshoot`(y₁ 1.56)는 목표의 약 9.8%를 지나쳤다가 돌아온다. 0.6.0 배포 산출물(`104af7f`)을 같은 base 경로로 빌드해 프레임 단위로 재현했다. 이동 거리를 빈 트랙의 90%로 줄여 최고점까지 트랙 안에 두었다(측정: 최대 −8.7px, 즉 안쪽) | FR-DOC-002 AC-3 | CR-047 | closed |
| DEV-052 | 2026-10-12 | 구현 편차 (기존) | **W-014가 와이어프레임의 "각 행에서 전환을 재생한다"를 구현하지 않았다.** `/foundations/motion`은 계산된 모션 값 타일과 상태 전환 예시만 보였고 토큰 행마다 재생할 수단이 없었다(`conductor_wireframe_spec.md` W-014 섹션 정의·`reduced_motion` 상태가 재생 버튼을 전제). CR-047의 Playground 패널이 이징을 가진 토큰마다 트랙과 행별 재생 버튼(+전체 재생)을 두어 해소했다 | FR-DOC-002 AC-3, FR-CSS-005 | CR-047 | closed |
| DEV-051 | 2026-10-12 | 구현 결함 | **눌린 클릭형 카드가 다크 테마에서 윗변에 흰 선을 보였다.** DEV-050과 같은 원인으로 `.cdt-card--interactive:active`의 `inset 0 1px 0 var(--cdt-border-strong)`이 다크 팔레트에서 밝게 칠해졌다(실측 재현). CR-045와 같은 중립 검정 안쪽 그림자로 바꿨고 hover 강조 경계와 포커스 링은 그대로다. 회귀 테스트 `DEV-051` 추가 | FR-CMP-003, FR-A11Y-001 | CR-046 | closed |
| DEV-050 | 2026-10-12 | 구현 결함 | **눌린 버튼이 다크 테마에서 윗변에 흰 테두리를 보였다.** `:active`의 `inset 0 1px 0 var(--cdt-border-strong)`이 다크 팔레트에서 밝은 `rgba(148,163,184,0.3)`으로 칠해졌다(사용자 보고, 실측 재현). primary·secondary는 중립 검정 안쪽 그림자, ghost는 1px 이동만 남기도록 고쳤고, 명시성을 유지해 키보드 누름 중 포커스 링이 살아남는다. 회귀 테스트 `DEV-050` 추가 | FR-CMP-002, FR-A11Y-001 | CR-045 | closed |
| DEV-049 | 2026-10-09 | 검증 편차 | **릴리스 audit 게이트가 패치 없는 권고 1건을 제외한 채 통과한다.** `braces` 3.0.3(GHSA-vfj7-8cjw-p6xm, high)은 최신판이고 패치 버전이 없어 overrides로 고칠 수 없다. 개발 도구 전이 의존성(changesets·eslint·vite·tsup 등 34개 경로)에만 있고 입력이 저장소에 고정된 glob이며, tokens·css·react 런타임 트리에는 없다(`pnpm audit --prod` high 0). 사용자 결정으로 `pnpm.auditConfig.ignoreGhsas`에 이 GHSA만 넣었다. 패치가 나오면 overrides로 바꾸고 예외를 지운 뒤 닫는다. 2026-10-25 재확인: `braces` 최신판은 여전히 3.0.3이고 패치가 없어 예외를 유지한다 해제(2026-11-25, CR-086): 제외 없이도 `pnpm audit --audit-level high`가 0건이라 `ignoreGhsas`를 지웠다(`braces`는 3.0.3 그대로) | NFR-002, JOB-REL-001 | CR-044, CR-086 | closed |
| DEV-048 | 2026-10-09 | 문서 결함 | **검증 계획과 CI가 docs E2E 실행 시점에서 어긋난다.** `conductor_release_validation_plan.md`의 e2e 행은 `pnpm test:e2e`를 PR·main에서 실행한다고 적지만, `.github/workflows/ci.yml`에 그 단계가 없고 루트 `package.json`에도 `test:e2e`가 없다(스크립트는 `apps/docs`에만 있다). `conductor_async_events_jobs.md`의 CI 작업(JOB-CI-001~004)에도 docs E2E 작업이 정의돼 있지 않다. 그래서 DEV-046이 CR-041부터 CR-042까지 드러나지 않았고, CR-042는 E2E 6건 실패를 안은 채 CI green으로 종료할 수 있었다. 해소는 별도 CR이다 — CI에 docs E2E 단계를 더하거나 검증 계획을 실제에 맞춘다 | FR-DOC-001~007, FR-QA-003 | CR-043 (등록) · CR-072 (해소: CI 잡 JOB-CI-005, 2026-10-24) | closed |
| DEV-047 | 2026-10-09 | 구현 편차 | **`e2e/workspaces.spec.ts`의 FR-QA-003 axe가 light 1280·1536에서 간헐적으로 `color-contrast` serious를 냈다.** CR-042의 `.docs-route` 진입 페이드(opacity 0→1) 도중에 대비를 잰 타이밍 경합이다 — reduce 모션이거나 800ms 뒤에 재면 0건, 즉시 재면 테마 전환 여부와 무관하게 재현된다(대기 없이 31/36, 대기 뒤 0/24). CR-028(DEV-021)과 같이 한 프레임 뒤 문서 타임라인의 실행 중 애니메이션이 끝날 때까지 2초 안에서 기다린 뒤 axe를 실행하고, 남은 애니메이션은 이름으로 실패시킨다(회전 전용 `cdt-spin`만 허용) | FR-QA-003, FR-A11Y-004 | CR-043 | closed |
| DEV-046 | 2026-10-08 | 구현 결함 (기존) | **W-020 카탈로그의 두 프리뷰가 화면 QA 게이트를 이미 통과하지 못하고 있었다.** CR-042 게이트 실행에서 `e2e/screens.spec.ts`의 QA-001·002(560·800px 클리핑)와 QA-003·004(Tab 순서)가 `/components`에서 실패했고, `origin/main`을 별도 워크트리로 빌드해 같은 측정을 하니 동일하게 재현됐다 — (a) `RelationGraph` 프리뷰의 `근거 보기` 버튼이 560·800px에서 뷰포트 밖으로 나간다(컴포넌트의 표가 자체 가로 스크롤 컨테이너를 갖지 않는다), (b) `Tabs` 프리뷰의 두 트리거가 모두 `tabindex="-1"`이라 검사가 세는 포커스 순서와 실제 Tab 순서가 어긋난다. 둘 다 CR-041이 카탈로그에 더한 프리뷰 안의 문제이며 이번 재설계의 docs CSS는 `.docs-preview` 내부를 건드리지 않는다(브리프 §0.3). 수정 제안: (a) `packages/css`의 `.cdt-relation` 표에 `.cdt-table__scroll`과 같은 가로 스크롤 소유를 주고, (b) 화면 QA 검사가 Radix roving-focus 그룹(`[role=tablist]`)의 `tabindex=-1` 항목을 DOM 순서 비교에서 제외하도록 한다. 이 CR의 범위를 넓히지 않기 위해 여기서는 등록만 한다. **결과 (CR-043, 2026-10-09): 원인은 프리뷰가 아니라 검사였다.** (a)의 가설은 틀렸다 — `RelationGraph`의 관계 목록은 `Table`이고 `Table`은 `.cdt-table__scroll`(`overflow-x: auto`)을 이미 소유한다(FR-CMP-005 AC-1). `packages/css` 수정 제안은 철회한다. (b)는 현상이 맞았으나 항목을 빼는 대신 롤링 그룹을 Tab 정지점 하나로 세고 포커스가 그룹 안 항목에 들어가는지, 방향키로 모든 항목에 닿는지 확인한다. 첫 불일치에서 루프가 멈춰 가려져 있던 검사 결함 둘(`details > summary` 누락, 닫힌 `details` 내용 포함)도 고쳤다. 컴포넌트·CSS·공개 API 변경 없음 | FR-CMP-005, FR-CMP-011, FR-CMP-013, FR-A11Y-002, FR-DOC-003, FR-THM-001, FR-THM-002 | CR-042 (등록) · CR-043 (수정) | closed |
| DEV-045 | 2026-10-08 | 검증 편차 | **시각 회귀 기준 이미지를 고정 컨테이너 밖에서 재생성했다.** FR-QA-004·JOB-CI-003은 `Dockerfile.visual`의 Playwright 1.61.1 Noble 이미지에서만 기준 이미지를 갱신하도록 정한다. 이 세션의 샌드박스에는 Docker 데몬이 없고 `cdn.playwright.dev`가 egress 정책으로 막혀 Chromium 1228도 받을 수 없었다. 대신 같은 Ubuntu 24.04·같은 폰트 세트의 샌드박스에서 Chromium 1194로, 이미지에 없는 `Inter`를 fontconfig로 제외한 채 렌더하니 **갱신 전** 커밋 기준 이미지 27장과 1% 임계 안에서 일치했고(변경하지 않은 컴포넌트 12종×2테마가 PR CI의 고정 컨테이너에서도 통과), 같은 조건으로 기준 이미지를 갱신했다. 최종 판정은 PR CI의 `visual regression` 잡이다 — 그 잡이 1% 임계를 넘기면 고정 컨테이너에서 `pnpm test:visual --update`로 다시 찍는다. **결과: PR #32 head `aeed606`의 `visual regression` 잡이 이 기준 이미지로 success(2026-10-09) — 재촬영 불필요** **보강 (2026-10-23, CR-068)**: 고정 컨테이너에는 DejaVu Sans Mono가 없어 `monospace`가 WenQuanYi Zen Hei Mono로 풀린다. 로컬 재현 fontconfig는 Inter와 함께 DejaVu Sans Mono도 뺀다. | FR-QA-004, JOB-CI-003 | CR-042 | closed |
| DEV-044 | 2026-09-03 | 문서 결함 | **`CR-040`이 쓴 문장이 코드보다 넓게 말했다.** 두 운영 문서가 "이번 실행이 게시하지 않은 패키지의 태그는 판정 대상이 아니다"라고 적었는데, **게시 뒤 검증 모드**(`--published-before`)는 건너뛴 패키지에도 존재·annotated 여부·릴리스 HEAD 도달성·원격 일치를 그대로 적용하며, 면제되는 것은 "태그 대상이 릴리스 HEAD와 같아야 한다"는 요구 **하나뿐**이다. **게시 전 모드**(`--snapshot`)는 다르다 — 레지스트리에 이미 있는 버전을 만나면 그 자리에서 `continue`하므로 그 패키지의 태그를 아예 보지 않는다. 두 모드를 구분해 적지 않으면 스냅숏 단계의 실패를 진단하는 운영자가 검사되지 않은 태그를 들여다보게 된다. 막힌 재실행을 진단하는 운영자를 오도할 수 있는 표현이었다. 두 문장을 그 범위로 좁혔다. PR #27 머지 후 리뷰가 찾았다 | FR-DX-005 | CR-040 (문서 정정) | closed |
| DEV-043 | 2026-09-03 | 구현 결함 | **게시 전 게이트가 태그의 위치만 보고 종류를 보지 않았다.** 현재 버전 이름의 lightweight 태그가 이미 릴리스 HEAD에 놓여 있으면 `rev-list`가 HEAD를 돌려주므로 판정이 통과한다. 그런데 Changesets는 annotated tag 생성 실패를 publish 실패로 전파하지 않으므로(`release.yml`이 그 사실을 근거로 이 게이트를 둔다), 이 실행은 그 태그를 대체하지 못한 채 npm에만 게시하고 종류 검사는 **게시 뒤**에야 실패한다 — `DEV-042`가 옮긴 자리의 바로 옆 구멍이다. 게시 전 판정이 `cat-file -t`로 종류를 먼저 본다. 함께 `CR-039`가 인프라 운영 6절과 릴리스 검증 계획 4절로 cascade되지 않아 문서가 "게시 먼저, 그다음 태그 검증"을 기술하던 것도 정정했다. PR #26 머지 후 리뷰 둘이 찾았다 | FR-DX-005, JOB-REL-001 | CR-040 | closed |
| DEV-042 | 2026-09-03 | 구현 결함 | **`CR-038`의 게이트가 옳게 잡아도 늦는 자리에 있었다.** 스냅숏 단계는 레지스트리 상태를 기록만 하고 돌아왔고, `DEV-041`이 막으려던 어긋남은 여전히 `changeset publish` **뒤에** 보고됐다 — 그 시점에 tarball은 이미 올라갔고 npm은 같은 버전을 다시 받지 않으므로 고친 소스로 재발행할 수도 없다. 실제로 0.3.1 발행에서 같은 구조의 실패를 겪었다(`DEV-040`). 스냅숏 단계가 그 자리에서 낡은 태그를 거부하게 했다. 함께 `npm view`의 실패 처리를 고쳤다 — 404가 아닌 실패(권한·프록시·일시 오류)를 "미발행"으로 세면 이미 발행된 패키지를 이번 실행이 발행한 것으로 오분류한다. 404만 `false`로 답하고 나머지는 중단한다. PR #25 머지 후 리뷰 둘이 찾았다 | FR-DX-005, JOB-REL-001 | CR-039 | closed |
| DEV-041 | 2026-09-03 | 구현 결함 | **`DEV-040`의 정정이 구멍을 하나 남겼다.** manifest 동일성("태그가 가리키는 커밋이 이미 이 버전을 담고 있는가")은 "이번 실행이 이 패키지를 발행했는가"를 답하지 못한다. 버전이 오른 뒤 npm에 없는 채로 main이 전진하면 두 커밋이 같은 버전을 선언하므로 판정이 통과하는데, 발행되는 것은 HEAD의 내용이고 태그는 bump 커밋을 가리켜 **발행된 tarball과 태그가 다른 소스를 지목한다** — 이 게이트가 원래 막으려던 실패 모드다. 판정 근거를 **발행 전 레지스트리 스냅숏**으로 바꿨다: `changeset publish` 앞에서 각 패키지의 현재 버전이 레지스트리에 있는지 기록하고, 없던 패키지(= 이번 실행이 발행한 것)에만 release HEAD를 요구한다. 발행 뒤에는 둘을 구분할 수 없다 — 그때는 양쪽 다 레지스트리에 있다. 스냅숏이 없는 로컬 실행은 약한 판정으로 물러서되 그 사실을 출력에 적는다. PR #24 머지 후 리뷰가 찾았다 | FR-DX-005, JOB-REL-001 | CR-038 | closed |
| DEV-040 | 2026-09-03 | 구현 결함 | **릴리스 게이트가 정상적인 patch 릴리스를 막았고, 그 실패가 npm 발행 뒤에 왔다.** `check-release-tags.mjs`가 세 패키지 **전부**의 태그에 release HEAD를 요구했는데, 0.3.1에서는 `css`·`react`만 오르고 `tokens`는 바뀐 것이 없어 0.3.0에 머물렀다. 그 태그는 이전 릴리스 커밋(`2549675`)을 가리키는 것이 옳은데 게이트가 `target … is not release HEAD`로 잡았다. 스크립트 주석이 근거로 삼은 "세 패키지는 `linked`라 함께 오른다"는 전제가 틀렸다 — `linked`는 **함께 오를 때 같은 번호를 쓴다**는 뜻이다. 더 나쁜 것은 순서다: 게이트가 `changeset publish` **뒤에** 있어 npm이 두 패키지를 이미 받은 상태에서 실패했고, 그 결과 `git push origin --tags`가 실행되지 않아 **발행은 됐는데 릴리스 태그가 원격에 없는** 상태가 남았다(FR-DX-005의 태그 계약 위반). 판정 기준을 네트워크 없이 정확한 것으로 바꿨다 — **태그가 가리키는 커밋의 manifest가 이미 그 버전을 담고 있는가.** 담고 있으면 그 릴리스가 이 버전을 만든 것이고 태그는 자기 소스를 옳게 가리킨다. 담고 있지 않으면 그 버전을 선언한 적 없는 커밋에 태그가 놓인 것이며, 원래 막으려던 실패 모드가 그것이다 | FR-DX-005, JOB-REL-001 | CR-038 | closed |
| DEV-039 | 2026-09-03 | 문서 결함 | **원장이 소비처의 요구사항 ID를 자기 문서에 심어 문서 validator가 미상 ID로 잡았다.** `DEV-034`가 관련 ID 칸과 본문에 PR Search의 접근성 NFR(그쪽 007번)을 적었는데 이 저장소의 NFR은 001~005다. `validate_srs_prd_env.py --root .`가 그 ID를 `unknown requirement ID`로 냈다. **이 문단이 그 ID를 그대로 적으면 검사가 그것까지 세어 오류가 재현된다** — 검사는 코드 펜스나 인용을 가리지 않는다. 그래서 여기서는 번호만 서술한다. `CR-036`이 소비처의 `DEV-380`을 본문 서술로만 인용한 것이 옳은 선례다 — 다른 저장소의 ID는 출처를 밝혀 서술하되 자기 추적 칸에 넣지 않는다. 관련 ID 칸에서 빼고 본문을 `FR-A11Y-001` 기준으로 다시 적었다. 사실은 그대로 남는다. PR #20 머지 후 리뷰가 요구한 validator 기록에서 드러났다 | FR-A11Y-001 | CR-038 | closed |
| DEV-038 | 2026-09-03 | 구현 편차 | `aria-sort`가 표현하지 않는 값에도 정렬되지 않은 상태의 글리프를 냈다. `.cdt-table__header-cell[aria-sort]::after` catch-all이 값을 가리지 않아, 네이티브가 허용하는 `aria-sort="other"`가 `none`과 똑같은 `↕`(opacity 0.4)를 받았다(실측). 보조 기술은 "다른 기준으로 정렬됨"을 읽는데 눈에는 "정렬 안 됨"이 보여 같은 열에 대해 둘이 다른 사실을 말했다. 값마다 셀렉터를 적어 `none`·`ascending`·`descending`만 그리고 나머지에는 아무것도 내지 않는다. PR #15 검토가 찾았다 | FR-CMP-005 AC-6, C-034 Table | CR-037 (계약) | closed |
| DEV-037 | 2026-09-03 | 구현 편차 | `Drawer` 진입·퇴장이 RTL에서 화면을 가로질렀다. 배치는 논리 속성(`inset-inline-end`·`inset-inline-start`)이 정하는데 이동은 물리 축(`translateX(±100%)`)이라, RTL에서 `--right` 서랍이 왼쪽에 안착하면서 오른쪽 밖(컨테이너 300~900에서 801~1301)부터 출발했다(실측). keyframe은 방향을 모르므로 `--cdt-drawer-shift`로 부호를 넘겨, 규칙 넷을 여덟으로 불리지 않고 두 방향이 같은 곡선을 쓰게 했다. PR #15 검토가 찾았다 | FR-CMP-006, C-046 Drawer | CR-038 | closed |
| DEV-036 | 2026-09-03 | 구현 편차 | 배지 제거 버튼의 조작 대상이 `IconButton`의 compact 계약(34px)을 배지 안에서만 18×18로 줄였다(실측). 보이는 크기를 배지 글자 높이에 맞춘 것은 알약 형태를 지키려는 것인데(DEV-033) 조작 영역까지 함께 줄어 있었다 — 문서화된 계약을 소리 없이 어기는 자리다. 투명한 의사 요소가 레이아웃을 바꾸지 않고 영역만 34×34로 넓힌다. gap 8px에서 인접 배지까지 7px 여유가 있어 옆 배지를 먹지 않는 것을 히트 테스트로 확인했다. PR #15 검토가 찾았다 | FR-CMP-004 AC-6, FR-CMP-002, C-014 Badge | CR-037 (계약) | closed |
| DEV-035 | 2026-09-03 | 구현 편차 | `Meter` 채움이 RTL에서 논리 시작 가장자리가 아니라 물리 왼쪽에서 자랐다. 백분율 `inline-size`이던 시절에는 논리 속성이 그 일을 했는데, 레이아웃 전환을 없애려고 `scaleX`로 바꾸면서(DEV-031) `transform-origin: left center`가 방향을 고정했다 — `transform-origin`에는 논리 키워드가 없다. RTL 트랙 480~880에서 채움이 481~580.5였다(실측). `:dir(rtl)`에서 원점을 뒤집는다. PR #14 검토가 찾았다 | FR-CMP-008, C-062 Meter | CR-038 | closed |
| DEV-034 | 2026-09-03 | 구현 편차 | **키보드로 포커스한 버튼에 마우스가 겹치면 포커스 표시가 완전히 사라졌다.** `cdt.reset`이 `outline: none`을 두고 링을 `box-shadow`로 그리는데, `.cdt-btn:not(:disabled):hover`(명시성 0,3,0)가 `.cdt-btn:focus-visible`(0,2,0)을 같은 레이어에서 이겨 링 그림자를 hover 그림자로 덮었다. Chromium 실측: 포커스만일 때 `rgba(109,124,255,0.8) 0 0 0 3px`, 포커스+hover일 때 링이 없고 hover 그림자만 남았다. WCAG 2.1 AA의 2.4.7 Focus Visible 위반이다 — 이 저장소의 접근성 기준선은 `FR-A11Y-001`이고, 소비처 PR Search에서는 같은 기준이 그쪽 접근성 NFR에 걸린다. **버튼에만 생겼다** — 같은 `focus-visible` 목록의 다른 여섯(`card--interactive`·`input`·`textarea`·`select__trigger`·`switch`·`checkbox`)은 안전하다 — `card--interactive`·`input`·`textarea`·`select__trigger`는 hover 규칙이 (0,2,0)이라 동률이고 `focus-visible`이 소스에서 뒤에 와 이기며, `switch`·`checkbox`는 애초에 `:hover` 규칙이 없어 겨룰 상대가 없다(소스 grep 0건, 브라우저 전수 실측). 버튼 셀렉터만 `.cdt-btn:not(:disabled):focus-visible`로 바꿔 명시성을 hover와 맞췄다 — 동률이면 소스 순서가 정하고 이 규칙이 모든 hover 규칙보다 뒤에 있다. 비활성 버튼은 포커스를 받지 않으므로 동작이 줄지 않는다. `!important` 없이 명시성으로만 해결했다(ADR-005). **문서 사이트 e2e 하나가 함께 드러났다**: `foundations.spec.ts`의 감소 모드 비교가 hover 상태를 잴 때, 같은 함수가 앞선 호출 끝에서 준 포커스가 남아 hover+focus를 읽고 있었다. 예전에는 hover가 링을 덮어 두 실행이 우연히 같았고 이제 갈린다 — 읽기 전에 포커스를 떼어 hover만의 상태를 재게 고쳤다(시험의 의도가 그것이다). **검토가 부분 수정임을 찾았다**: `DEV-033`이 만든 `.cdt-badge__dismiss.cdt-btn:not(:disabled):hover`는 명시성이 (0,4,0)이라 (0,3,0)으로 올린 공용 링 규칙을 여전히 이겨, 배지 제거 버튼에서는 결함이 그대로 남아 있었다(실측: 포커스+hover에서 `box-shadow: none`). 같은 명시성의 링 규칙을 그 뒤에 세워 닫았고, **개별 사례가 아니라 부류를 막는 시험**을 더했다 — 그림자를 칠하는 hover 규칙 중 링 규칙보다 명시성이 높거나(또는 같으면서 뒤에 오는) 것이 하나라도 있으면 실패한다. 그 시험은 `:hover`와 `:active` 둘을 함께 본다 — 키보드로 버튼을 누르면 `:active`와 `:focus-visible`이 함께 걸리기 때문이다(누름 상태에서 링이 유지되는 것은 실측으로 확인했다). 수정을 되돌리는 변이와 링 규칙을 앞으로 옮기는 변이 둘 다에서 이 시험이 실패하는 것을 확인했다. PR #15·#18 검토가 찾았다 | FR-A11Y-001, FR-CMP-002 | CR-037 (사후) | closed |
| DEV-033 | 2026-09-03 | 구현 편차 | 소비처 폴리시 검토가 브라우저 기본이 새어 나오는 자리 셋과 표시기 공백 하나를 찾았다. (1) `mark`가 UA 기본 형광 노랑(`rgb(255,255,0)`)에 검은 글자로 그려졌다 — 팔레트 어디에도 없는 색이고 다크 테마에서 특히 튄다. (2) `fieldset`이 UA 기본 `2px groove`에 좌우 여백을 가져, 필터 그룹을 시맨틱하게 묶는 것만으로 3D 조각 상자가 그려졌다. (3) `Table`이 `aria-sort`를 스크린 리더에만 알리고 눈으로 보는 사용자에게는 정렬 열·방향의 단서를 주지 않았다. (4) 배지 옆에 `IconButton`을 두면 34px 버튼이 28px 배지보다 커서 칩이 하나의 조작 단위로 읽히지 않았다(실측: 배지 안에 넣으면 28px → 44px). `mark`·`fieldset`·`legend`를 `cdt.reset`에서 토큰 팔레트로 정리하고, `[aria-sort]` 값별 글리프(`↕`·`↑`·`↓`)를 `::after`로 그리되 **`content`의 대체 텍스트 문법(`/ ""`)으로 접근성 이름에서 빼며**(없으면 `시퀀스 ↑`로 읽혀 `aria-sort`와 중복된다 — Chromium AX 트리로 실측), 배지 글자 높이에 맞춘 `.cdt-badge__dismiss`를 더했다. **머지 전 검토가 둘을 더 찾았다.** (a) 정렬 글리프가 `::after` `content`로 접근성 이름에 들어가 `시퀀스 ↑`로 읽혔다 — `aria-sort`가 이미 알리는 것을 글자로 한 번 더 읽는 중복이라, `content`의 대체 텍스트 문법(`"↑" / ""`)으로 눈에만 보이게 했다(Chromium AX 트리로 실측·재확인). (b) 같은 레이어에서는 명시성이 이기므로 `.cdt-btn:not(:disabled):hover`(클래스 셋)가 `.cdt-badge__dismiss.cdt-btn`(클래스 둘)이 벗겨 둔 `box-shadow`를 되살려, 마우스를 올리면 18px 원 안에 1px 밝은 선이 생겼다(실측). hover·press 규칙을 명시성 넷으로 더해 그림자만 다시 지웠다 — 배경 변화와 1px 누름 피드백은 어포던스라 남겼다. 회귀 시험 다섯을 더했다 | FR-CSS-002, FR-CMP-004, FR-CMP-005 | CR-037 (사후) | closed |
| DEV-032 | 2026-09-03 | 구현 편차 | 등장 모션이 없는 표면이 다섯이었다. `.cdt-select__content`·`.cdt-tooltip`·`.cdt-menu`·`.cdt-drawer`·`.cdt-banner`에 `transition`·`animation`·`transform-origin`이 0건이라 팝오버 셋은 트리거와 아무 연결 없이 순간 등장하고, Drawer는 가장자리에서 밀려 들어오지 않고 순간 이동하며, Banner는 페이지 중간에 순간 나타났다. Radix가 원점 변수(`--radix-select-content-transform-origin`, `--radix-popper-transform-origin`)를 이미 제공하는데 소스의 `--radix-` 참조가 0건이었다. 팝오버 셋에 `scale(0.97)`+`opacity` 진입과 트리거 기준 원점을, Drawer에 방향별 `translateX(±100%)` 진입을, Banner에 `translateY(-4px)`+`opacity` 마운트 진입을 주고, `data-state`가 있는 넷에는 `--cdt-motion-fast` 퇴장과 감소 모드 `display: none` 탈출구(DEV-030과 같은 방식)를 함께 걸었다. 지속시간은 성격으로 갈랐다 — Select·Menu는 트리거에서 떨어지는 목록이라 `motion.standard`(240ms) 진입에 `motion.fast`(140ms) 퇴장으로 비대칭이고, Tooltip은 작은 팝오버라 양방향 모두 `motion.fast`다(가장 빠른 토큰이라 퇴장을 더 줄일 곳이 없다). 모달은 중앙 등장이라 원점을 주지 않았다. 회귀 시험 셋을 더했다 | FR-CMP-006, FR-CMP-008, FR-CSS-005 | CR-037 (사후) | closed |
| DEV-031 | 2026-09-03 | 구현 편차 | `Meter` 채움이 레이아웃 속성 `inline-size`를 전환했다(`components.css`의 `transition: inline-size var(--cdt-motion-standard), …`). 소스 전체에서 유일한 레이아웃 전환이며 프레임마다 레이아웃·페인트·합성을 유발한다. 소비처 PR Search의 운영 잡 화면은 30초마다 갱신되어 행마다 이 전환이 돌았다. 채움을 폭 100%에 `transform: scaleX(var(--cdt-meter-ratio))`·`transform-origin: left center`로 바꾸고 `transform`만 전환한다. 커스텀 프로퍼티 계약은 그대로이며 가시 폭도 같다(Chromium 실측: 비율 0·0.05·0.5·1에서 현재와 동일). 컴포넌트 레이어의 전환이 레이아웃 속성을 겨누지 않는지 묻는 시험을 더했다 | FR-CMP-008, FR-CSS-005, C-062 Meter | CR-037 (사후) | closed |
| DEV-030 | 2026-09-03 | 구현 편차 | 오버레이 계열에 퇴장이 없었다. `.cdt-overlay`·`.cdt-dialog`는 `[data-state="open"]` 진입 keyframe만 있고 `[data-state="closed"]` 규칙이 0건이라 240ms에 걸쳐 나타난 뒤 한 프레임에 사라졌고, 모바일 스크림은 진입 페이드도 없었다. 진입의 역방향 keyframe을 `--cdt-motion-fast`(140ms)·`forwards`로 닫힘 상태에 걸었다. Radix Presence가 `animationend`를 기다리므로 감소 모드(0s)에서는 이벤트에 기대지 않고 `cdt.base` 축소 블록이 닫힘 상태를 `display: none`으로 두어 즉시 언마운트하게 했다(Chromium에서 실제 Radix Dialog로 실측). 모바일 서랍은 `cdt.component`가 `display: flex`를 선언해 그 탈출구가 닿지 않으므로 퇴장을 두지 않았다. 회귀 시험 셋을 더했다 | FR-CMP-006, FR-CSS-005 | CR-037 (사후) | closed |
| DEV-029 | 2026-09-03 | 구현 편차 | 축소 모드에서 `Spinner` 라벨이 한 번도 드러난 적이 없었다. 노출 규칙(`base.css`, `cdt.base`)은 있었으나 숨김 규칙(`components.css`의 `.cdt-spinner__label { position: absolute; … clip: rect(0, 0, 0, 0) }`)이 더 뒤 레이어 `cdt.component`에 있어 명시도와 무관하게 항상 이겼다(Chromium 실측: 축소 모드에서도 `position: absolute`, 1×1px). `FR-CMP-008` AC-5(Must)가 충족되지 않았고, 문서 e2e의 `toBeVisible()`은 1×1px 상자도 통과시켜 잡지 못했다. `FR-CSS-005` AC-4가 축소 규칙을 `cdt.base`에 묶으므로 숨김 규칙을 `cdt.base`로 옮겨 같은 레이어에서 명시도로 겨루게 했다. **노출만으로는 부족했다**: 라벨이 `position: static`이 되면 `.cdt-spinner`의 고정 24px 그리드에 둘째 항목으로 들어가 svg가 폭 0으로 무너지고 한국어 라벨이 세로로 흘러넘쳤다(`검색 결과를 불러오는 중` → 24×210px, 넘침). 고정 크기를 컨테이너에서 svg로 옮겨(`.cdt-spinner svg`가 `--cdt-spinner-size`를 갖고 `.cdt-spinner`는 내용에 맞춰 자란다) 일반 모드 렌더링은 그대로 두고 축소 모드에서 원 24px·라벨 한 줄이 되게 했다. 축소 모드에서 컨테이너가 커져 뒤 콘텐츠가 밀리는 것은 의도한 동작이다. `ProgressRing`은 영향받지 않는다. 번들 시험 셋과 e2e 계산값 단언을 더했고, 토큰 스펙 §9.3의 `display` 서술을 실제(`position`·`clip`)로 고쳤다. 계획 001 머지 후 검토가 찾았다 | FR-CMP-008 AC-5, FR-CSS-005 AC-4, C-064 Spinner | CR-037 (사후) | closed |
| DEV-028 | 2026-09-03 | 구현 편차 | `Spinner`가 회전하지 않았다. `components.css`의 `animation: cdt-spin var(--cdt-motion-standard) linear infinite`는 토큰이 `240ms cubic-bezier(…)`로 치환된 뒤 이징이 둘이 되어 선언 전체가 무효였다(Chromium 계산값 `animation-name: none`, 실측 2026-09-02). 회전을 거는 시험이 없어 v0.2.0까지 발견되지 않았고, 소비처 PR Search의 로딩 표시 전부가 정지된 호로 보였다. 고쳐도 `240ms`는 초당 4회전이라 상수 운동용 토큰 `motion.spin`(1000ms linear)과 프리미티브 `ease.linear`를 더해 스피너가 그것만 읽게 했다. 감소 모드 재정의와 번들 시험의 토큰 목록에 함께 넣었고, 단축 선언에 이징이 둘 들어가는 것을 막는 시험을 더했다 | FR-CMP-008, FR-CSS-005, C-064 Spinner | CR-037 (사후) | closed |
| DEV-027 | 2026-08-06 | 문서/코드 불일치 | 세 건을 함께 등록한다. (1) `status.neutralEnd`의 CR-006 예외가 원장의 "승인된 제약"으로 남아 있었고, 그 항목 자체가 시인성 불만 시 값 교정 CR을 열라고 지시했다. (2) 토큰 명세 8.4절이 금지하는 조합(`text.faint`/`accent` on `surface.elevated`)이 산문으로만 존재했다. `lint:tokens`의 `text-faint-on-elevated` 규칙은 한 선언 블록에 두 커스텀 프로퍼티가 함께 적힌 경우만 보므로 `input.placeholder`처럼 별칭으로 같은 색에 도달하는 경로를 볼 수 없다. (3) `palette.light.ts`가 `darkPalette.map`으로 파생돼, base에 없는 키로 오타가 나면 override가 조용히 버려지고 토큰이 다크 값을 유지했다. FR-QA-001 테마 계약 검사는 키 집합만 비교하므로 두 테마 모두 통과한다 — 이 패키지의 다른 어떤 검사도 볼 수 없는 유일한 실버그다 | FR-THM-005 AC-6, FR-THM-004, FR-QA-001, CP-042, FP-001, FP-002, WP-007, WP-010, WP-013 | CR-035 | closed |
| DEV-026 | 2026-08-06 | 문서/코드 불일치 | `conductor_product_ia.md`는 W-030을 `/tokens`, W-040을 `/patterns`로 선언하지만 구현은 두 경로를 모두 라우트로 두고 사이드 내비는 `/tokens/reference`·`/guidelines`를 가리켰다. 같은 화면이 두 URL에서 렌더되므로 북마크·검색 색인·`aria-current` 강조가 갈린다. 내비가 가리키는 쪽을 정규 URL로 채택하고 옛 경로는 쿼리스트링 보존 `replace` 리다이렉트로 남겼다. `shell.spec.ts`의 리다이렉트 e2e와 `/tokens?metrics-unavailable` → `/tokens/reference?metrics-unavailable` 보존을 실브라우저로 확인했다 | W-030, W-040, FR-DOC-001, FR-DOC-004, FR-DOC-007, WP-028 | CR-033 | closed |
| DEV-023 | 2026-07-17 | 구현 편차 | version PR #4가 React package.json을 0.1.1로 올리고 CHANGELOG를 생성하며 Changeset을 소비·삭제한 정상 merge SHA `15024d2`에서 Release run 29585593807의 version 잡이 다시 `changeset status --since react@0.1.0`을 실행해 Changeset 누락으로 실패했다. publish job은 실행 전 skip돼 레지스트리 영향은 없었다. Changesets bot 작성자·고정 제목·Changeset 삭제·영향 manifest/CHANGELOG 쌍·그 외 파일 0건을 모두 만족하는 version commit에서는 이미 소비된 변경 이력 검사를 반복하지 않고 수동 publish를 기다린다. 일반 source commit의 누락 게이트는 유지한다 | FR-DX-005, WP-027, JOB-REL-001 | CR-030 | closed |
| DEV-022 | 2026-07-17 | 구현 편차 | `core.autocrlf=true`인 로컬에서 유효한 **warm-icons-agree.md**가 `frontmatter에 영향받는 패키지와 bump 종류가 없다`며 실패했다. Git blob은 LF, 작업 트리는 CRLF였고 검사기의 frontmatter 정규식이 `\n`만 허용한 것이 원인이다. 파싱 전 CRLF와 단독 CR을 LF로 정규화해 같은 내용이 환경에 따라 다른 판정을 받지 않게 했다. 현재 CRLF patch Changeset은 통과하고 Refs 누락 음성 fixture는 기존대로 exit 1을 유지한다 | FR-DX-005, WP-027, JOB-REL-001 | CR-029 | closed |
| DEV-021 | 2026-07-17 | 구현 편차 | main CI run 29582993773의 Node 22 접근성 잡만 라이트 Dialog open에서 `color-contrast` serious를 냈고, 동일 SHA의 PR·Node 20 잡은 통과했다. 아티팩트의 title foreground `#dadee4`는 light 정지 색 `#0c121c`가 배경 `#e4e8ed` 위에 약 4.6% opacity로 합성된 값이어서 `cdt-dialog-enter` 중간 프레임을 감사한 타이밍 경합으로 확정했다. 렌더 뒤 한 animation frame을 보장하고 유한 animation의 `finished`를 기다린 다음 axe를 실행한다. 무한 Spinner는 대기에서만 제외한다. 전체 Chromium 게이트 4회 연속 각 164 passed + 1 skipped로 종결했다 | FR-QA-003, FR-A11Y-005, WP-024, JOB-CI-002 | CR-028 | closed |
| DEV-020 | 2026-07-17 | 문서 오류 | 첫 공개 릴리스 후 운영 문서를 실제 경로와 대조하니 인프라·릴리스 계획에 이전 조직명 `conductor`, 수동 `next` publish·dist-tag 승격 절차, async 문서의 CHANGELOG 생성 시점과 롤백 순서가 남아 있었다. 실제 계약은 org `conductor-by-89soone`, version PR에서 CHANGELOG 생성, 승인 후 OIDC `changeset publish`, deprecate 후 `react → css → tokens` dist-tag 롤백이다. 실제 워크플로·스크립트와 일치하도록 cascade했다 | FR-DX-005, NFR-002, NFR-004, WP-027, JOB-REL-001 | CR-027 | closed |
| DEV-019 | 2026-07-17 | 구현 편차 | 첫 레지스트리 소비자 설치에서 `lucide-react@0.468.0`이 peer 경고를 냈다. manifest의 `^0.400.0`은 semver 0.x에서 `>=0.400.0 <0.401.0`만 허용하지만 저장소 자체가 0.468.0을 개발 의존성으로 사용하고 README는 버전 없이 설치를 안내했다. 컴포넌트는 아이콘을 번들하지 않고 소비자 주입을 받으므로 의도한 호환선을 `>=0.400.0 <2`로 명시하고 patch changeset을 추가했다 | FR-CMP-004, FR-DX-004, WP-011, API-PKG-003 | CR-026 | closed |
| DEV-018 | 2026-07-17 | 구현 편차 | 첫 OIDC publish가 0.1.0 3종과 provenance를 성공적으로 게시했지만 원격 git 태그는 0개였다. `@changesets/git`의 annotated `git tag -m`이 Git identity 부재로 실패했고 CLI가 boolean 실패를 예외로 전파하지 않아 뒤의 `git push --tags`가 `Everything up-to-date`로 성공했다. 태그 3개를 릴리스 SHA에 복구하고, release job에 bot identity와 manifest 버전별 annotated tag·HEAD ancestry·원격 object 일치 게이트를 추가했다 | FR-DX-005, NFR-002, WP-027, JOB-REL-001 | CR-025 | closed |
| DEV-017 | 2026-07-17 | 구현 편차 | CR-023 릴리스 접근성 게이트에서 라이트 테마의 열린 Dialog 닫기 버튼이 axe `color-contrast` serious 위반을 냈다. 명세의 `cdt-dialog__close` 계약과 달리 `Dialog.Close`·`Drawer.Close`가 Radix 원시 버튼을 그대로 내보내 브라우저 기본 ButtonFace/텍스트 색을 사용한 것이 원인이다. 원시 Close에만 기존 secondary compact Button 클래스를 적용하고, `asChild` Button의 variant·size는 보존하도록 수정했다. React 144/144, Chromium 접근성 164 passed + 음성 fixture 1 skipped, visual 27/27, API 리포트 드리프트 0건으로 종결했다 | FR-CMP-006, FR-A11Y-004, FR-QA-003, WP-015, WP-024, WP-026 | CR-024 | closed |
| DEV-016 | 2026-07-15 | 구현 편차 | 보안 아키텍처는 공개 전 저장소 전체 이력의 시크릿 검사를 요구하지만 `scan-secrets.mjs`는 `git ls-files`의 현재 추적 파일만 읽어 삭제된 과거 자격증명과 아직 추적되지 않은 신규 파일을 보지 않았다. `git ls-files --cached --others --exclude-standard`와 `git log --all -p`를 함께 검사하도록 수정했다. 추적·미추적 247개 파일과 실제 Git 이력에서 0건, 합성 PAT fixture 1건은 exit 1로 차단됨을 확인했다 | NFR-002, WP-027, JOB-REL-001 | CR-022 | closed |
| DEV-015 | 2026-07-15 | 기술 제약 | 실제 릴리스 권한 감사에서 npm Trusted Publishing의 현재 최소 조건이 Node 22.14.0/npm 11.5.1인데 release job은 Node 20을 사용함을 확인했다. OIDC publish는 private repository에서도 가능하지만 provenance는 public source에서만 생성되며, 미게시 패키지는 Trusted Publisher 자체를 등록할 수 없다. Node/npm을 지원 버전으로 고정하고 private repository preflight를 추가했다. 최초 1회는 2FA 대화형 인증으로 `bootstrap` dist-tag에 패키지 namespace를 만든 뒤 패키지별 publisher를 등록한다 | FR-DX-005, NFR-002, NFR-004, WP-027, JOB-REL-001 | CR-022 | closed |
| DEV-014 | 2026-07-15 | 구현 편차 | 정적 문서 빌드는 `/` 화면만 프리렌더하지만 `main.tsx`가 `#root`에 자식이 있다는 이유만으로 모든 딥링크에서 `hydrateRoot`를 호출했다. `/components/Button` 등에서는 서버 Overview 트리와 클라이언트 라우트 트리가 달라 React가 셸 전체를 교체하고 hydration 경고·순간 공백을 만들 수 있었다. 루트 URL만 hydrate해 server DOM을 보존하고, 딥링크는 루트 전용 마크업을 제거한 뒤 client mount하도록 경계를 분리했다. 실제 `/` node identity와 딥링크 hydration 경고 0건을 각각 Playwright로 고정했다 | FR-DX-004, FR-DOC-001, WP-018, WP-028 | CR-021 | closed |
| DEV-013 | 2026-07-15 | 문서 오류 | 파생 화면 상태 매트릭스와 QA-193이 `tokens.json` 부재를 FR-DOC-002의 화면 예외로 추가했지만, 최상위 SRS는 토큰 산출물을 필수 빌드 입력으로 규정하고 예외는 용도 설명 누락만 정의한다. 정적 번들에 포함되는 빌드 입력 부재를 런타임 복구 상태로 취급하면 승인되지 않은 요구사항을 발명하게 된다. CR-020으로 해당 상태 행을 제거하고 QA-193을 안정 ID를 보존한 채 폐기했다 | FR-DOC-002, QA-193, W-010~W-014, W-030 | CR-020 | closed |
| DEV-012 | 2026-07-15 | 구현 편차 | 실제 Chromium에서 키보드 포커스된 Button과 TextField가 `:focus-visible`에 일치하지만 계산된 `box-shadow`가 각각 장식용 elevation과 inset highlight만 남고 공통 `focusRing`을 표시하지 않는 것을 확인했다. `cdt.reset`의 전역 포커스 규칙보다 `cdt.component`의 기본 그림자 규칙이 상위 레이어여서 덮어쓴 것이 원인이다. 기존 CSS 테스트는 selector 자체에 `:focus-visible`이 있는 규칙만 검사했고, 브라우저 테스트는 그림자가 `none`이 아닌지만 검사해 장식 그림자를 포커스 표시로 오인했다. shadow-bearing 핵심 컨트롤이 component layer에서 공통 링을 즉시 복원하고 계산값을 정확히 비교하도록 해소했다                                                                                                                                                                                                                                                            | FR-CSS-002, FR-CSS-004, FR-A11Y-001, FR-QA-003, WP-008, WP-012, WP-016, WP-024 | CR-019  | closed |
| DEV-011 | 2026-07-15 | 구현 편차 | CR-018 실제 Chromium 시각 검수에서 세 계약 불일치를 발견했다. (1) 컴포넌트 명세가 Badge·Switch에 요구하는 `--cdt-radius-pill`이 토큰 소스에 없어 CSS 선언이 무효였고 Switch·Meter·마커가 직사각형으로 렌더됐다. (2) `Select.Content`가 `children`을 `RadixSelect.Viewport`에 전달하지 않아 선택 항목과 현재 값이 렌더되지 않았다. (3) `.cdt-btn--tone-accent`가 variant와 같은 채움 규칙에 묶여 Secondary/Ghost accent가 Primary처럼 렌더되고, Ghost danger에 경계가 생겼다. `radius.pill` 복구, Select 자식 전달, variant 우선의 조합 셀렉터로 해소했고 단위·axe·E2E·시각 회귀를 모두 통과했다 | FR-CSS-004, FR-CMP-002, FR-CMP-007, WP-005, WP-012, WP-016, WP-026 | CR-018 | closed |
| DEV-009 | 2026-07-13 | 문서 오류 | WP-028 구현에서 발견. 인프라 운영 §8이 규정한 "커밋 SHA 버전 디렉터리 + 별칭(pointer) 전환 + 직전 5개 보존" 배포 모델을 GitHub Pages가 지원하지 않는다. Pages의 배포 단위는 사이트 스냅샷 전체이며 별칭 전환 API가 없다. CR-016으로 배포를 원자적 스냅샷 교체로, 롤백을 직전 정상 커밋 ref 재배포로 정정했다. §8의 실제 불변식(신·구 자산 혼재 0건)은 그대로 성립한다 | FR-DOC-001, NFR-004, WP-028, JOB-BUILD-004 | CR-016 | closed |
| DEV-010 | 2026-07-13 | 기술 제약 | WP-028 LCP 측정에서 발견. Lighthouse 기본 스로틀(lantern 시뮬레이션)은 프리렌더된 HTML의 첫 페인트를 모델링하지 못해, 프리렌더 전후 모두 LCP를 3,002ms로 예측한다(마크업 4,136자 주입에도 값이 바뀌지 않는다). 같은 스로틀 계수를 실제 Chromium에 적용해 관측하면 1,793ms이며, 마크업만 제거한 동일 번들은 3,580ms로 갈린다. 즉 시뮬레이션 예측은 실제 페인트를 반영하지 못하면서 예산 판정을 뒤집는다. CR-017로 SRS가 명시한 "Fast 3G 스로틀"을 DevTools 프리셋 실측으로 적용하고 두 값을 모두 기록한다 | NFR-001, FR-DOC-001, WP-028 | CR-017 | closed |
| DEV-008 | 2026-07-13 | 기술 제약 | WP-027 구현 검증에서 확인했다. GitHub Actions의 `GITHUB_TOKEN`이 push한 태그는 재귀 방지 정책으로 후속 워크플로를 트리거하지 않아, 문서의 "워크플로가 태그를 생성해 배포 잡을 트리거" 절차가 그대로는 성립하지 않는다. CR-015로 수동 승인(태그 push 또는 workflow_dispatch)과 배포 후 태그 생성으로 정정하고, 배포 명령을 멱등한 `changeset publish`로 바꿨다 | FR-DX-005, NFR-002, WP-027, JOB-REL-001 | CR-015 | closed |
| DEV-007 | 2026-07-12 | 기술 제약 | WP-026 standalone Chromium에서 `prefers-reduced-motion: reduce`가 true인데 Button의 `transition-duration` 계산값이 `0.14s`로 남음을 재현했다. component transition 토큰이 빌드 시 리터럴로 완전 해석되어 live `motion.fast` 재정의를 잃고, `cdt.component` 레이어가 base의 duration 규칙보다 우선한 것이 원인이다. CR-014로 컴포넌트 CSS가 live motion 토큰을 직접 읽도록 하고 감소 모드 토큰 selector 명시도를 보강했다 | FR-CSS-005 AC-1, WP-008, WP-026 | CR-014 | closed |
| DEV-006 | 2026-07-11 | 문서 오류 | C-062의 component token `meter.*`가 FR-TOK-005 semantic `meter` 3개 그룹과 충돌했다. CR-013으로 렌더링 슬롯을 `feedbackMeter.*`로 분리하고 `surface.track`을 semantic track으로 추가해 토큰 빌드를 복구했다 | WP-017, C-062, FR-CMP-008, FR-TOK-005 | CR-013 | closed |
| DEV-005 | 2026-07-11 | 문서 오류 | WP-009 완료 검증 시 발견. 공식 검증 방법이 `pnpm --filter @conductor-by-89soone/css test`만 실행하지만 CSS 테스트는 `packages/css/dist/*.css`를 읽고 빌드를 수행하지 않는다. 따라서 `src/layout.css` 또는 breakpoint 치환 로직을 변경한 뒤 빌드하지 않으면 과거 산출물을 검사해 잘못 통과할 수 있다. 현재 소스와 검사 대상을 일치시키려면 검증 명령에 CSS 빌드가 선행되어야 한다 | WP-009, FR-CSS-003, FR-TOK-009 | CR-012 | closed |
| DEV-004 | 2026-07-11 | 기술 제약 | WP-008 검증 중 발견(WP-008 자체와는 무관하며 CR-009가 세운 CI 단계의 결함이다). `.github/workflows/ci.yml`의 마지막 단계는 토큰 재빌드 후 `git status --porcelain --untracked-files=all`이 비어 있기를 요구한다. 그러나 그보다 앞선 `pnpm install --frozen-lockfile`이 `package.json`의 `bin` 항목(`conductor-build-tokens`·`conductor-check-contrast`·`conductor-lint-tokens`)을 0644 → 0755로 chmod한다. 따라서 이 단계는 **깨끗한 체크아웃에서도 항상 실패**하며, 실패 사유는 토큰 빌드와 무관하다. 실측 재현: `chmod 644 packages/tokens/bin/*.mjs && git status --porcelain packages/tokens/bin/` → 비어 있음. 이어서 `pnpm install --frozen-lockfile` 실행 → 같은 명령이 ` M` 3줄 출력. CI가 아직 한 번도 실행된 적 없어(커밋 2개, 워크플로 실행 0회) 드러나지 않았다 | FR-TOK-001, FR-DX-001 AC-2, WP-001, CR-009 | CR-011 | closed |
| DEV-003 | 2026-07-11 | 문서 오류 | WP-008 착수 시 발견. WP-008의 검증 방법 `pnpm --filter @conductor-by-89soone/css build && pnpm --filter @conductor-by-89soone/css test && pnpm size` 중 두 단계가 실행 불가능하거나 무의미하다. (1) `pnpm size`는 저장소 어디에도 없다. 이 스크립트를 만드는 것은 **WP-025의 구현 범위**이고 WP-025의 선행 WP는 WP-017이므로, WP-008 시점에는 존재할 수 없다. 즉 WP-008은 자신의 검증 명령을 실행할 수 없으면서 그 명령이 수행하는 gzip 20KB 게이트를 DoD로 요구한다. (2) `packages/css`에 `test` 스크립트가 없어 `pnpm --filter @conductor-by-89soone/css test`가 아무것도 실행하지 않고 종료 코드 0을 반환한다(pnpm 10.4.1은 없는 lifecycle 스크립트를 조용히 no-op 처리). 실측: `pnpm --filter @conductor-by-89soone/css test` → exit 0, stdout·stderr 모두 비어 있음. 이는 **절대 실패할 수 없는 검사**이며, CR-009에서 이미 한 번 제거한 결함 유형이다(통과가 보장된 검사는 없는 것보다 나쁘다) | WP-008, WP-025, FR-DX-003 AC-3, NFR-001 | CR-010 | closed |
| DEV-002 | 2026-07-10 | 기술 제약 | WP-003/WP-004 구현 후 발견. `@conductor-by-89soone/tokens`의 공개 타입 표면 일부(`tokens.ts`, `breakpoints.ts`)는 토큰 빌드가 **생성**한다. 그러나 WP-001이 세운 CI 순서는 `install → typecheck → lint → lint:deps → build → test`로, 생성 전에 타입 검사를 돌린다. 생성 파일을 제거하고 `pnpm typecheck`를 실행해 재현했다: `src/index.ts(9,24): error TS2307: Cannot find module './tokens'` 외 3건, 종료 코드 2. 현재 CI가 통과하는 유일한 이유는 생성 파일이 `.gitignore`에 없어 소스 트리에 남기 때문이며, 이는 생성물이 토큰 소스와 어긋날 여지를 만든다(FR-TOK-001의 "토큰 소스가 유일한 입력" 원칙과 충돌) | FR-TOK-006, FR-DX-001 AC-2, FR-TOK-001, WP-001 | CR-009 | closed |
| DEV-001 | 2026-07-10 | 문서 오류 | WP-002 구현 착수 시 발견. FR-TOK-002 AC-2는 "semantic 토큰은 primitive 토큰만 참조한다"고 규정하지만, 토큰 설계에는 semantic → semantic 참조가 4건 존재한다: `surface.2` → `{surface.subtle}`, `border` → `{border.default}`(둘 다 FR-THM-001 AC-2가 **요구**하는 별칭), `status.running` → `{accent}`, `elevation.overlay` → `{border.strong}`. `conductor_design_system_tokens.md` §2.1이 AC-2를 재천명한 직후 §2.3이 이 참조들을 정의해 같은 문서 안에서도 모순된다. AC-2를 문자 그대로 구현하면 FR-THM-001 AC-2가 요구하는 별칭 2개를 만들 수 없다 | FR-TOK-002 AC-2·AC-3, FR-THM-001 AC-2, FR-TOK-003 | CR-008 | closed |

아래 절차로만 등록한다.

1. **DEV 등록**: 문서와 코드(또는 문서와 실제 소스 저장소 실측값)가 어긋나는 지점을 발견하면 위 표에 `DEV-###` 행을 추가한다. 발견일, 유형, 내용, 관련 FR/WP ID를 적는다. 코드를 먼저 바꾸지 않는다.
2. **CR 개설**: `../00_governance/change_control.md`의 변경 요청(CR) 대장에 CR을 등록하고 DEV ID를 연결한다.
3. **분류**: CR을 다음 세 유형 중 하나로 분류한다. `문서 오류`(요구사항 문서 자체의 실수), `범위 공백`(승인된 FR이 다루지 않는 상황이 발견됨), `기술 제약`(승인된 요구사항을 현재 기술 스택으로 만족할 수 없음).
4. **cascade 후 CR 종료**: `change_control.md` §2의 순서(`srs_final.md`부터 `docs/README.md`까지)로 영향받는 문서를 갱신하고, validator 실행 결과를 기록한 뒤 CR을 닫는다. 영향받은 WP는 §2 WP 상태 표에서 상태를 재설정한다.

## 5. 알려진 제약

| 제한 | 영향 | 관련 ID | 처리 방향 |
| --- | --- | --- | --- |
| 포커스 링과 폼 컨트롤 경계가 소스보다 뚜렷하다 (OD-001 종결, CR-005) | `focusRing`이 accent alpha 0.30 → 0.80으로, 폼 컨트롤 경계가 신규 `border.control`(slate alpha 0.60)로 바뀐다. G-1(시각 보존)의 의도된 예외이며, 소스 대비 시각 차이가 발생한다 | FR-THM-005, FR-A11Y-001, FR-A11Y-004 | 승인된 제약이다. 시각 회귀 기준 이미지를 이 값으로 생성한다. 소스 값으로 되돌리지 않는다 |
| ~~시각 회귀 검사가 v1 릴리스 게이트에 없었다~~ (OD-002 종결, CR-005) — **해소됨** | REL-001~REL-003 기간에는 M-1을 수동 확인했다. WP-026이 JOB-CI-003을 켰고, CR-068이 전 공개 컴포넌트·두 테마·오버레이 열린 상태로 넓혔다. 지금은 CI `visual regression` 잡이 매 PR에서 돈다 | FR-QA-004, WP-026, CR-068 | 해소됨 (2026-10-25 정리, CR-078) |
| `text.faint`를 `surface.elevated` 위에 쓸 수 없다 | 대비율 2.94로 비텍스트 3:1에도 미달한다. `pnpm lint:tokens`가 이 조합을 차단한다 | FR-THM-005 AC-3 | 해당 위치에는 `text.muted`(4.76)를 쓴다 |
| ~~다크 테마에서 종료 상태(`status.neutralEnd`) 점이 배경에서 흐리게 읽힌다~~ (CR-006 해소안 A) — **CR-035로 해소됨** | 값 `#475569`를 보존한 대가였다. 2026-08-06 CR-035가 값을 `slate.400`(`#94a3b8`)으로 올려 `badge.marker.background` 위 6.61:1을 확보하고 `usage`를 `nonText`로 되돌렸다. 마커는 링으로 그려 queued의 채운 점과 형태로도 구분된다 | FR-THM-005 AC-6, FR-A11Y-003 | 해소됨 (CP-042로 상시 검사한다) |
| 라이트 테마에서 다크 전용 시각 장치(글래스 배경, 글로우)의 재현 한계(R-1) | 다크 팔레트의 글래스/글로우 효과가 라이트 배경 위에서 판독 불가능할 수 있다 | FR-THM-002 | 판독 불가한 컴포넌트 토큰은 라이트 팔레트에서 solid 대안 값으로 재정의한다. 컴포넌트 코드는 수정하지 않는다 |
| WSL에서 브라우저 런처가 저장소를 오염시킨다 | `chrome-launcher`는 WSL을 감지하면 프로필 경로를 Windows 형식(`C:\...`, `\\wsl.localhost\...`)으로 변환해 리눅스 Chrome에 넘긴다. Chrome은 그 문자열을 통째로 디렉터리 이름 삼아 cwd(=저장소)에 만든다. 측정 1회마다 1개씩 쌓여 64개를 지웠다 | NFR-001, WP-028 | Playwright가 띄운 Chromium에 Lighthouse를 CDP 포트로 붙여 해소했다(`chrome-launcher` 의존성 제거). 브라우저를 새로 붙이는 도구를 추가할 때 실행 후 `git status`로 트리를 확인한다 |
| ~~소비자 스모크가 CI에 자동화되지 않았다~~ — **해소됨** | WP-042가 `consumers` 잡(JOB-CI-006)을 더했다. tarball을 React 18·19 Vite와 Next App Router 소비자에 설치·typecheck·빌드·브라우저 구동한다 | M-5, FR-DX-002 AC-3, QA-205, QA-223, WP-042 | 해소됨 (2026-10-25 정리, CR-078) |
| `lint:tokens`의 주석 마스킹이 정규식 리터럴 안의 따옴표에 동기화를 잃는다 | `maskComments`는 문자열만 추적하고 정규식 리터럴을 모른다. `/url\(\s*['"]?.../`처럼 정규식 안에 따옴표가 있으면 그 뒤의 주석이 마스킹되지 않아, 주석에 적은 색·치수가 위반으로 보고된다. 실측: `packages/css/test/bundle.test.ts:114`부터 주석이 마스킹되지 않는다 | FR-TOK-001, WP-006 | 승인된 제약이다. 오탐 방향(누락이 아니라 과검출)이라 안전하며, `cdt-allow-literal`로 우회한다. 정확한 수정은 JS 렉싱이 필요하므로 필요해지면 CR을 연다 |
| 리셋의 `::selection`과 링크 hover 색이 소스와 다르다 | 소스의 `rgba(109,124,255,0.32)`/`#fff`(선택 영역)와 `#aab3ff`(링크 hover)에 대응하는 토큰이 없다. 선택 영역은 `--cdt-accent-glow` + `--cdt-text-primary`로, 링크 hover는 색 변경 대신 `text-decoration: underline`으로 구현했다(어두운 배경에서 accent를 더 어둡게 하면 본문 대비 4.5:1이 깨진다) | FR-CSS-002, G-1, WP-008 | 승인된 제약이다. 정확한 색이 필요하면 토큰을 신설하는 CR을 열어 `packages/tokens`에서 처리한다(코드가 아니라 토큰 소스가 유일한 입력이다) |
| 스크롤바·`sr-only` 치수에 `cdt-allow-literal` 허용 주석 4건이 있다 | `10px`(스크롤바 트랙), `3px`(썸 테두리), `999px`(pill 반경), `1px`/`-1px`(시각적 숨김 상자)는 대응 토큰이 없다. `space` 스케일은 4px에서 시작하고 `radius` 최대값은 24px다 | FR-TOK-001 AC-3, WP-008 | 승인된 제약이다. `pnpm lint:tokens --report`가 4건을 사유와 함께 상시 노출한다 |
| ~~필터/칩 컴포넌트군(F-CMP-010)이 v1에 없다~~ — **해소됨** | CR-041이 FR-CMP-010으로 `FilterChip`·`FilterToolbar`·`MultiSelect`를 더했고(WP-030), OD-003은 2026-09-13에 해소됐다. 이 줄이 남아 있어 2026-10-25 상용 준비도 평가가 필터/칩을 빠진 것으로 잘못 적었다 | FR-CMP-010, OD-003(resolved) | 해소됨 (2026-10-25 정리, CR-078) |
| ~~Tree에 타이프어헤드가 없다~~ (CR-078) — **CR-080으로 해소됨** | 글자·숫자 키가 그 글자로 시작하는 다음 보이는 행으로 포커스를 옮긴다(FR-CMP-018 AC-5). Headless Tree 단축키로 받는다 | FR-CMP-018 AC-5 | — |
| Tree 타이프어헤드는 조합 입력을 찾지 못한다 (CR-080) | IME 조합 중인 키는 무시하므로, 한글처럼 조합으로 입력하는 이름의 행은 글자로 찾을 수 없다. 라틴 글자·숫자로 시작하는 이름만 찾는다 | FR-CMP-018 AC-5 | 필요해지면 CR을 연다 |
| Slider는 Field가 이름을 주지 않는다 (CR-078) | `label[for]`는 썸(`role="slider"` span)을 가리킬 수 없어 `aria-label`이나 `aria-labelledby`를 직접 준다. 둘 다 없으면 개발 빌드가 경고한다 | FR-CMP-018 AC-2 | 승인된 제약이다 |
| 1.0 직전 추가 컴포넌트는 실사용 없이 1.0 계약에 든다 (CR-078) | ContextMenu·Slider·Tree는 1.0 실사용 기간(2026-10-25 ~ 11-22)에 추가돼, agent-ai-platform이 쓰지 않은 채 1.0 공개 계약에 들어간다. 근거는 단위·브라우저(axe·키보드)·시각 시험이다 | FR-DX-006 AC-5·AC-6 | 사용자 결정(추가만이면 기간 유지). 1.0 뒤 첫 소비 때 재정의를 §5.2 방식으로 판정한다 CR-080: FileUpload도 같다. 다만 새 후보의 4주가 agent-ai-platform 적용부터 시작하므로, 그 앱이 쓰면 이 제약은 그 범위만큼 줄어든다. |
| ~~PR 조사 화면의 시각 개선 넷이 1.0 뒤로 밀렸다~~ (CR-079) — **CR-080으로 해소됨** | 선택 행 레일(FR-CMP-010 AC-9), 필드 배경 통일(FR-CMP-007 AC-6), 관계 그래프 라벨 맞춤(FR-CMP-011 AC-7), 표 셀 줄바꿈(FR-CMP-005 AC-7)을 넣었다. 사용자가 1.0 기간 재시작을 택했다 | FR-CMP-005, FR-CMP-007, FR-CMP-010, FR-CMP-011 | — |
| 문서 워크벤치 왕복 복원은 예제 코드다 (CR-079) | `DataTable`·`WorkbenchLayout`은 상태를 저장하지 않는다. 뒤로 가기 복원은 CR-064대로 소비자 책임이고, 문서 예제(`workbench-context.ts`)가 sessionStorage·기록 항목 키 방식의 참조 구현이다. 교차 브라우저 스모크는 이 경로를 돌지 않는다 | FR-CMP-010 AC-8 | 소비자가 자기 라우터 키로 같은 방식을 쓴다 |

OD-002(시각 회귀 이월)와 OD-004(셸 컴포넌트군 패키지 포함)는 2026-07-10 CR-005로 종결되었다. 더 이상 조건부 제약이 아니다.

## 5.1 승인 대기 항목 (CR 선행 필요)

분석 리포트(APPLY.md) 적용 중 확인된, **승인된 AC가 고정하고 있어 구현하지 않은** 변경이다. 둘 다 코드가 아니라 요구사항의 문제이므로 CR이 선행되어야 한다.

| 항목 | 왜 막혔는가 | 관련 ID | 다음 단계 |
| --- | --- | --- | --- |
| `font.size.2xs` 제거 | 소비처가 0건이지만 FR-TOK-007 AC-1이 "시스템이 노출하는 유일한 7개"로 스케일을 못 박고 있다. 제거하면 6단이 되어 AC와 어긋난다 | FR-TOK-007 AC-1, WP-005 | 제거 여부를 결정하는 CR을 연다. 결정 전까지 문서에는 "예약됨"이 아니라 **"미사용"**으로 표기한다 |
| `StatusBadge`·`SeverityTag`의 `icon`을 선택형으로 완화 | FR-CMP-004 AC-1이 색·아이콘·텍스트 **세 채널 동시 렌더**를 요구하고, 컴포넌트 명세 C-021이 "세 채널 중 어느 하나도 생략할 수 없다"고 못 박는다. `icon`을 생략 가능하게 만들면 Conductor가 아이콘 세트를 번들하지 않으므로 아이콘 채널이 실제로 사라진다 — 접근성 AC를 약화하는 제품 결정이다 | FR-CMP-004 AC-1, FR-A11Y-003, C-021, C-022 | 접근성 AC 완화를 승인하는 CR을 연다. 그 전까지 실질 이득(이름 하드코딩 제거)은 `STATUS_ICONS`/`SEVERITY_ICONS` 배포와 `data-cdt-icon` 노출로 확보한다 |

## 5.2 1.0 실사용 검증: 소비자 로컬 재정의 판정 (FR-DX-006 AC-5, WP-043)

agent-ai-platform `packages/web/src/styles/*.css`에서 Conductor 클래스를 덮는 규칙이다. 목록은 그 저장소의 DS-PILOT-23 기록(2026-10-24, Conductor 0.17.0)에서 왔고, 판정은 이 저장소가 한다(CR-077). 후보 버전 적용 뒤 4주 동안 새 재정의가 생기면 이 표에 더한다.

| 대상 | 규칙 | 내용 | 판정 | 조치 |
| --- | --- | --- | --- | --- |
| `.cdt-btn` | 7 (`app.css` 593, 767, 857–858, 899, 911–912, 927–934) | 승인 결정 행·페이지 동작·실행 동작·스레드 동작 컨테이너 안의 `flex: 1`, 좁은 화면의 `width: 100%`, 로그인 패널 버튼의 `width: 100%`·위 여백 | **앱 고유** — 버튼 자체(색·크기·모서리·상태)는 바꾸지 않고, 바깥 컨테이너가 자식을 배치하는 규칙이다 | 앱에 남긴다 |
| `.cdt-message` 폭 | 2 (626–627, 684–685) | 에이전트·시스템 턴과 본문을 `width: 100%`로 편다. 두 대화 화면이 같은 규칙을 반복한다 | **컴포넌트 결함** — 본문이 내용 폭으로 줄어 그 안의 도구 카드가 턴마다 다른 폭이었다 | CR-077: `assistant`·`system` 본문이 행 전체 폭. 앱은 후보 적용 때 규칙을 지운다 |
| `.thread-message--other` | 3 (689–700) | 다른 참여자의 사용자 메시지를 시작 쪽에 붙이고, 작성자 이름을 시작 정렬하고, 말풍선을 `surface.raised`로 바꾼다 | **컴포넌트 결함** — `from`에 다른 사람을 나타낼 값이 없었다 | CR-077: `from="participant"`. 앱은 그 역할로 바꾸고 규칙을 지운다 |
| `.cdt-app-shell__main:focus-visible` | 1 (1005) | 라우트 이동·건너뛰기 링크로 포커스를 받은 main의 링과 외곽선을 지운다 | **컴포넌트 결함** — 랜드마크가 공통 포커스 규칙의 링을 그렸다 | CR-077: 컴포넌트가 그리지 않는다. 앱은 규칙을 지운다 |

판정 뒤 남는 재정의는 앱 고유 7규칙이다. AC-5는 후보 버전을 4주 쓴 뒤 이 표가 앱 고유 항목만 담고 있을 때 충족된다.

**적용 (2026-10-25):** agent-ai-platform이 0.18.0을 main에 병합했다(DS-PILOT-24, PR #27 `d4e8e04`). 결함 6규칙은 지워졌고, 다른 사용자 메시지는 `from="participant"`로 그린다. 4주 기간은 2026-10-25 ~ 2026-11-22다.

**새 후보 적용 (2026-11-19, CR-080):** agent-ai-platform이 0.21.0(react·css·tokens)을 main에 병합했다(그 저장소의 DS-PILOT-25, PR #28 `c323530`). 앱 코드·스타일 변경은 없고, 남은 재정의는 위 표의 앱 고유 `.cdt-btn` 7규칙 그대로다. 15 경로 × 두 테마 비교(브라우저·Node 시계 고정)에서 20장은 0.18.0과 바이트 단위로 같고, 10장은 필드 배경 통일(FR-CMP-007 AC-6)이 닿은 컨트롤만 달랐다. **새 4주 기간은 2026-11-19 ~ 2026-12-17이다.** 0.18.0으로 센 2026-10-25 ~ 11-22 기간은 새 후보의 근거가 되지 않는다. 참고: 그 PR의 CI는 모든 잡이 러너 배정 전에 실패해(재실행 1회 포함) 실행되지 않았다. 사용자가 저장소 쪽 Actions 제약으로 보고 병합을 지시했다. 로컬에서 web 시험 151/151·lint·dep:check·typecheck·build·sca가 통과했고, 다른 패키지 시험(Docker)·eval·migration-dry-run·terraform-validate는 그 PR에서 돌지 않았다.

**판정 (2026-12-17, CR-098): AC-5 충족.** 기간 2026-11-19 ~ 12-17을 채웠다. agent-ai-platform main은 `c323530`(PR #28) 그대로이고 세 패키지 0.21.0을 쓴다. 다시 모은 재정의는 `app.css`의 `.cdt-btn` 배치 규칙뿐으로, 위 표의 7규칙과 같은 선택자·선언이다. 줄 번호는 DS-PILOT-24(#27)가 결함 규칙을 지운 뒤 앞당겨져 지금은 593, 743, 833–834, 875, 887–888, 903–910이다. 새 재정의는 없다. 한계: 기간 중 그 저장소에 커밋·이슈·PR이 없었고 이 저장소에도 이슈가 없었다. 결함이 드러나지 않았다는 뜻이고, 앱이 Conductor를 더 넓게 써 봤다는 뜻은 아니다.

## 6. 코드 태깅 규약

- **커밋/PR `Refs:` 줄**: `Refs: WP-### FR-<AREA>-###` 형식을 커밋 메시지 또는 PR 본문에 남긴다. 한 WP가 여러 FR을 구현하면 공백으로 나열한다. 예: `Refs: WP-004 FR-TOK-004 FR-TOK-005`.
- **테스트 이름**: 각 테스트 이름 또는 인접 주석이 검증하는 FR과 AC를 `FR-<AREA>-### AC-#: <설명>` 형식으로 포함한다. 예: `FR-CMP-002 AC-2: loading 상태에서 클릭 핸들러가 호출되지 않는다`.
- **모듈 파일 상단 FR 범위 주석**: 각 모듈 파일 상단에 이 파일이 구현하는 FR 범위를 선언한다. TypeScript/TSX는 `// FR 범위: FR-CMP-002`, CSS는 `/* FR 범위: FR-CSS-004 */` 형식을 사용한다.

## 7. 요구사항 정합성 점검

`validate_srs_prd_env.py --root . --report --code-root <repo>` 를 실행하면, 승인된 FR 중 코드에 `Refs:` 태그 또는 FR 범위 주석으로 연결되지 않은 항목(미태깅 요구사항)을 점검할 수 있다. 코딩 에이전트는 WP 완료 시 이 스크립트를 실행하고, 리포트 결과를 §2 WP 상태 표의 검증 결과 열에 기록한다.

## CR-041 로컬 확장 실행 기록 (2026-09-13)

기존 완료 기록은 당시 증거다. 아래 확장은 review 범위이며 별도 baseline·릴리스 완료를 주장하지 않는다.

| WP | 요구사항 | 상태 | 구현 / 증거 |
| --- | --- | --- | --- |
| WP-029 | FR-CMP-013 | done | Tabs·Popover·Collapsible, AppShell trigger/복귀, RSC client leaf와 tarball 경계. React 18/19·Next 설치 fixture와 격리 소비자에서 검증. |
| WP-030 | FR-CMP-010 | done | Combobox·checkbox 다중 선택·DataTable·Workbench/Inspector·경로 목록. IME, stable ID, 커서 이어 보기, 닫기 후 복귀와 URL 조건을 브라우저에서 검증. |
| WP-031 | FR-CMP-011 | done | 결정적 SVG 관계 표현, 목록 대안, 방향·근거·불확실/해제 상태와 300-node 측정을 검증. |
| WP-032 | FR-CMP-012 | done | 수신/저장/처리/색인 상태와 권한 기반 합성 행동, 세 화면 테마·폭·패키지 소비 회귀를 검증. |
| WP-033 | FR-DOC-003 (AC-6) | done | 공개 47종 지침(ENT-DOC-002), `DOC-GUIDANCE` 빌드 검사, W-021 Usage 섹션. DEV-054 종료. |
| WP-034 | FR-DOC-008 | done | DESIGN.md·llms.txt·tokens.md·컴포넌트 Markdown 47쪽을 JOB-BUILD-004 ⑤에서 생성, 64KB 상한, W-021 Markdown 링크. |
| WP-035 | FR-DOC-009 | done | W-063 빈 상태, W-064 필터 테이블, W-065 설정 폼. 규칙은 `blocks.ts` 순수 함수, 화면은 공개 export만 조합. CR-051. |
| WP-036 | FR-DOC-010 | done | W-031 Theme Playground, tokens API-TOK-004(`contrastRatio`·OKLab 함수) 공개. CR-052. |
| WP-037 | FR-CMP-014 | done | Toast·DatePicker·CommandPalette·Pagination(C-073~C-076), `controls.css`, 레지스트리·a11y·SSR 시험, 카탈로그 미리보기·지침. CR-054. |
| WP-038 | FR-CMP-015 | done | AlertDialog·RadioGroup·ToggleGroup·Avatar·NumberInput(C-077~C-081), `controls.css`, 레지스트리·a11y·SSR 시험, 카탈로그 미리보기·지침. CR-060. |
| WP-039 | FR-CMP-016 | done | 에이전트 대화 컴포넌트 11종(C-082~C-092), `agent.css`, 레지스트리·a11y·SSR 시험, 카탈로그 미리보기·지침. CR-061. |
| WP-044 | FR-CMP-017 | done | Separator·Stack·Grid·Heading·Text·Accordion(C-093~C-098), `primitives.css`, 레지스트리·a11y·SSR 시험, 카탈로그 Layout·Typography family와 Accordion, 지침 6종, 시각 기준 12장 (CR-076) |
| WP-043 | FR-DX-006 AC-4~AC-7, FR-DX-005 | done | 1.0 발행. 1단계(CR-077) done — 0.18.0 발행(2026-10-24, release run 148), agent-ai-platform 적용 2026-10-25(4주: ~2026-11-22). 1단계 내용: 소비자 재정의 13규칙 판정(§5.2), 결함 셋 수정(Message 행 폭·`participant`·main 포커스), CLI 옵션 검출, FR-CMP-010~013 §3 이관. 남은 일: 4주 실사용 뒤 재정의 재판정, `fixed` 전환·major changeset·마이그레이션 노트, 사용자 발행 지시. CR-080(2026-11-18): CR-080 릴리스가 새 1.0 후보다. agent-ai-platform 적용 전까지 4주는 시작되지 않는다(사용자가 이번엔 손대지 않기로 했다). 새 후보 0.21.0을 agent-ai-platform이 2026-11-19 적용(DS-PILOT-25, `c323530`) — 4주: 2026-11-19 ~ 2026-12-17. CR-082(2026-11-23): 폐기 경고 장치, 1.0 changeset 초안·발행 PR 절차(인프라 운영 §6 8항), `fixed` 리허설 완료. CR-098(2026-12-17): 4주 뒤 재판정 완료 — AC-5 충족(§5.2). 남은 일: `fixed` 전환·major changeset·마이그레이션 노트, 사용자 발행 지시. CR-099(2026-12-18): 발행 PR — `fixed` 전환·major changeset **conductor-1-0-0**·README. 2026-12-18 발행: #138 병합 `2014d85` → Version packages #113 병합 `3bdc96c` → Release #193(workflow_dispatch, run 50223013712, main `3bdc96c`, 2026-12-18T04:13Z) → npm `latest` 1.0.0 세 패키지(모두 사용자 지시). |
| WP-045 | FR-CMP-018 | done | ContextMenu·Slider·Tree(C-099~C-101), `extensions.css`, Radix ContextMenu 2.3.7·Slider 1.4.7과 `@headless-tree/core` 1.7.0, 레지스트리·a11y(키보드 경로 포함)·카탈로그·지침, 시각 기준. CR-078. 새 필터 칩은 FR-CMP-010에 이미 있어 만들지 않았다. PR #97 병합 `27787df`, Version packages #98 `640570c`, release run 152 — npm css·react 0.19.0(2026-10-25). |
| WP-046 | FR-CMP-010 AC-7·AC-8, FR-CMP-011 AC-6, FR-CMP-014 AC-6 | done | CommandPalette IME 확정 Enter 차단·`Command.description`·`disabledReason`, `DataTable fit`, 토큰 `workbench.stickyOffset`, `RelationEdge.inferred`·`layout="focus"`, 문서 워크벤치 뒤로 가기 복원. CR-079. PR #100 CI 통과(`a150b63`). 병합 `1350fc3`, Version packages #101 `10876da`, release run 156 — npm tokens·css·react 0.20.0(2026-10-29). |
| WP-047 | FR-CMP-019, FR-CMP-018 AC-5, FR-CMP-005 AC-7, FR-CMP-007 AC-6, FR-CMP-010 AC-9, FR-CMP-011 AC-7 | done | 개발 도구 권고 15건 정리(`pnpm audit` 0건, vitest 4.1.12), Radix 2026-10-12 묶음·`@headless-tree/core` 1.8.0·`react-day-picker` 10.0.2, Tree 타이프어헤드, 필드 배경 통일(`input.background`), 선택 행 레일, 표 셀 줄바꿈, 관계 그래프 라벨 맞춤, FileUpload(C-102). CR-080. PR #103 병합 `dadf95a`, Version packages #104 `ad4d9c2`, release run 160 — npm tokens·css·react 0.21.0(2026-11-19). 이 버전이 새 1.0 후보다 |

착수 문서 validator --report: exit 0, FR49/49, Phase7. 실제 소비자 코드는 읽기만 수행했으며 운영 연동·소비자 마이그레이션은 실행하지 않았다. 공개 기록에는 일반화된 계약과 합성 데이터만 남긴다.

### CR-041 착수 검증 구분

- build/typecheck: pnpm 실행 shim 구성 뒤 통과(부모 에이전트 실행 로그).
- 초기 test 기록은 순수한 불변 baseline이 아니다. 기존 git 실행 EPERM 11건과 이번 작업 중 추가된 Shell 재현 검사 실패 1건, 통과 580건이 섞인 시점의 로그다. 이 1건을 기존 실패로 분류하지 않는다.
- 문서 --report: 구조/추적 오류 0, FR 53/53, 아키텍처 53/53, WP 53/53. SRS review이므로 Phase6을 표시한다.
- 문서 --strict: baseline 승인 게이트만 실패. 이는 코드 오류나 구조 실패가 아니며 임의 baseline 승격으로 통과시키지 않는다.

### CR-041 문서·Skills 확인

- 실제 설치 스킬: build-srs-prd-env의 SKILL과 requirement-authoring 지침을 읽고 Update/Sync로 적용했다. 기존 30개 계획 문서의 필요한 절만 cascade 수정했다. 새 계획 저장소를 만들지 않았다.
- frontend-product-designer: 설치된 Codex/Agents skill 경로의 파일 검색 결과 없음(exit1). 이 이름의 스킬을 실행했다고 주장하지 않는다. 다른 디자인/브라우저 스킬 사용 여부는 각 실행 담당의 기록을 따른다.
- 문서 validator 최종 재실행(구현 종료 게이트 이전): --report exit0, 구조 오류0·FR53/53·아키텍처53/53·WP53/53, Phase6. --strict exit1, 유일 오류는 사용자 승인 baseline 부재. 이는 스킬 기본값을 이유로 로컬 구현을 중단한 것이 아니다.
- packages/react/README에 공개 API별 예제·키보드·비동기·theme/portal·RSC·소비자 책임·오용과 마이그레이션을 추가했다. 실제 소비자 변경은 수행하지 않았다.

### CR-041 catalog 및 접근성 registry 통합 검증

- apps/docs/src/catalog.tsx: 신규 17개 공개 컴포넌트의 실제 preview 추가. 검색/선택/분할 폭/복귀/재시도는 로컬 상태로 결과가 관찰된다. 기존 preview 유지. docs TypeScript 및 해당 파일 ESLint exit0.
- packages/react/src/testing/a11y-scenarios.tsx·a11y.browser.test.tsx: 47개 공개 registry와 scenario/keyboard 집합 일치. 신규 controls를 static으로 분류하지 않고 실제 Tab으로 도달한 뒤 Enter/Space/방향키/Escape로 상태 결과를 검사한다. Combobox disabled/error와 열린 Popover도 두 테마 axe 대상.
- 최초 브라우저 실행은 localhost listen EPERM으로 검사0건(exit1), 승인된 로컬 실행으로 재개. 첫 실행 237 passed/1 failed/1 skipped: 모바일 폭에서 숨겨진 desktop resize control에 접근하려던 시험 조건 오류. Workbench만1280px, 다른 키보드 흐름800px로 실제 반응형 조건을 맞춤. 제품 CSS를 바꾸거나 검사를 제거하지 않음.
- 재실행: `node node_modules/vitest/vitest.mjs run --config vitest.a11y.config.ts` exit0, 2 files, **238 passed / 1 existing skipped (239)**,11.16초. a11y192검사(음성fixture skip1 포함), hydration47검사. 이는 Chromium 합성 컴포넌트 검사이며 운영 소비자 통합이나 실제 스크린리더 검증이 아니다.
- AppShell의 기존 browser assertion은 닫힌 뒤 trigger가 아닌 곳에 초점이 있다고 요구했다. 새 복귀 계약에 맞춰 trigger 복귀를 검증하며 동작 자체도 브라우저에서 통과했다.
- 실제 예제 route에 W-060/061/062를 부여하고 matrix/IA/SRS/WP 동기화. validator --report exit0: FR53/53, 화면15/15. baseline 상태는 그대로 review.

### CR-041 종료 실행 증거 (2026-09-14)

- 최종 소스 게이트: `pnpm build`, `typecheck`, `test`(37 files/667), `lint`, `lint:deps`, `lint:tokens`, `check:contrast`, `test:a11y`(238 passed/기존 fixture skip 1), `test:visual`(27), `size`, `check:api`, `check:changesets`, `check:secrets`가 모두 exit 0. CSS gzip 10.70 KiB/20 KiB, Button gzip 1.33 KiB/4 KiB.
- docs 조합 브라우저: Chromium 14/14(360·768·1280·1536px, dark/light, loading/empty/error/partial/long, IME, focus 복귀, 텍스트 200%, reduced motion, 0/1/100/1000 결과, 300-node), Firefox 핵심 흐름 6/6, WebKit 핵심 흐름 6/6. 합성 화면만이며 실제 보조기술 사용 검증은 아니다.
- 패키지 소비: 새 tarball을 React 18.3.1/Vite, React 19.2.8/Vite, React 19.2.8/Next 16.3.1에 strict peer 설치·타입·production build·browser hydration으로 검증. 최종 tarball SHA256은 tokens `97fce554f927f89031c94070dc94956d0d6e984f948a07a99c4c3de031e3e2ae`, css `a7e1b11d7469eab1f46ca82b023f7b3996f367af2d212830564ee4283c548ce9`, react `f974e99fe6091257c4a63d6c4d0a92ce4d24abf202a6a2ae01a99027333e8f41`이다.
- 격리된 최신 소비자 사본은 최종 tarball override로 offline install, workspace TypeScript build, web typecheck, Next production build, 기존 Shell/Workbench E2E 29/29을 통과했다. 인증은 E2E mock 설정이고, 실제 GHE·운영 데이터·Redis 연동은 검증하지 않았다. 원본 소비자 작업 트리는 읽기만 수행했다.
- dist와 격리 소비자의 tokens CSS, css index, React index/shell/interaction/workbench/relation 산출 SHA256은 모두 일치했다. 검증 산출물은 로컬 `/tmp/conductor-final*`, `/tmp/conductor-evidence` 및 비공개 소비자 임시 디렉터리에만 두며 공개 패키지·문서에 소비자 데이터를 복제하지 않았다.
- `validate --report`는 exit 0(53/53 FR, 15/15 화면). `validate --strict`는 사용자 baseline 승인 부재만으로 exit 1이며, review 상태를 유지한다.

### 주요 컨트롤 시각 개선 (2026-09-15)

- 사용자 요청에 따른 공용 CSS 개선. FR-CMP-002·FR-CMP-004·FR-CMP-007·FR-A11Y-001 범위에서 Button 모서리 상한을 form radius에 맞추고 과한 elevation/hover lift를 줄였다. Badge는 기존 pill과 상태색을 유지하면서 세로 여백을 절반으로 줄이고 강제 대문자·자간을 제거했다. 버튼·입력·배지의 SVG 슬롯 크기와 정렬을 명시했다.
- TextField·TextArea·Select는 raised 표면과 본문 타이포그래피를 공유한다. 오류 경계는 hover에도 남고 disabled는 별도 표면과 커서를 갖는다. 원시/의미 토큰 값, 공개 props, Radix 동작, 포커스 링, 모바일 조작 높이는 유지한다. 새 요구사항이나 baseline 상태 변경은 없다.
- 검증: build → typecheck, unit 667/667, token lint 0건, contrast 232/232, Chromium a11y 238 passed/기존 fixture skip 1, size Button 1.33 KiB·CSS 10.86 KiB 통과. 초기 unit 실패 11건은 sandbox의 git subprocess EPERM이며 같은 검사를 허용된 실행 환경에서 재실행해 전부 통과했다.
- 실제 docs 브라우저: dark/light 각각 Button·TextField·Badge·Select 캡처 확인. ghost hover/focus, 빈 입력·긴 한글, 오류 hover, disabled cursor, 360px 가로 overflow 검증 통과. 합성 docs 화면 검증이며 운영 소비자 평가는 포함하지 않는다.
- 고정 Docker 시각 검증: 영향받는 컨트롤/조합의 스냅샷만 갱신하고 무관한 캡처 변경은 제외한 뒤, 갱신 옵션 없이 `pnpm test:visual` 27/27 통과. 문서 validator --report/--strict, changeset 규칙, diff whitespace 검사 통과.

### 승인된 컨트롤 디자인 릴리스 준비 (2026-09-15)

- 사용자가 다크·라이트 미리보기의 최종 디자인을 승인하고 npm 릴리스를 요청했다. FR-CMP-002·004·007 범위의 공용 CSS 수정이며 원시/의미 토큰 및 React API는 유지한다.
- 최종 표현: 기본 버튼/입력 모서리 통일, 보조·disabled 버튼의 경계 완화, Badge/StatusBadge의 옅은 상태색 표면과 본문 전경·500 굵기·투명 경계, 입력 그림자 제거, Select 옵션 안쪽 여백과 중립 강조. SeverityTag의 별도 의미색 채움과 상태 마커의 형태 구분은 유지한다.
- 이전 진한 badge fill과 Select 강조색을 고정하던 CSS 테스트 두 곳을 승인된 표현에 맞췄다. 실제 Chromium 접근성 238 passed/기존 fixture skip 1, unit 667/667, build→typecheck, token lint 0건, contrast 232/232, lint/API/secrets/changesets 통과. Button 1.33 KiB, CSS 11.10 KiB로 size 게이트 통과.
- 검증하지 말라는 앞선 지시는 디자인 탐색 단계에 적용되었으며, 이번 릴리스 요청에 따라 발행용 검증을 재개했다. npm은 저장소의 version PR → GitHub Actions OIDC publish 절차로 진행한다.
- 갱신 없는 고정 Docker 시각 회귀 27/27, 문서 --report/--strict 통과. audit는 high/critical 0건으로 발행 기준 통과(low 1, moderate 4는 기존 의존성 보고).
- 원격 CI(a705e90): Node 20/22 verify 모두 통과. 카탈로그 grayscale 1건만 전체 캡처 높이가 8369↔8370으로 바뀌어 5초 내 안정 캡처를 얻지 못했다(나머지 26건 통과). 테스트에서 문서의 최소 높이를 다음 100px 경계로 올려 하단 여백만 고정했다. 제품 스타일·콘텐츠·비교 임계치는 변경하지 않았다.

### CR-042 문서 사이트 디자인 고도화 (2026-10-08)

사용자가 2026-10-08에 열거한 레퍼런스(Supahero·dark.design·Mac App Supply·Layers·Loadmore·Beautiful UI·BeUI·Rare UI·Transitions·shadcn/ui·Realtime Colors·Coolors·Paletton·Khroma·Color Hunt·Stanley·oh-my-design·Lazyweb)를 참고해 문서 사이트를 "친숙하고 고도화된" 형태로 개선했다. CR-018·CR-019와 같이 새 WP를 만들지 않고 WP-018~WP-023·WP-028의 유지보수로 수행했다. 요구사항·공개 React API·CSS 공개 클래스는 바뀌지 않았다. 패키지 변경은 `@conductor-by-89soone/tokens`의 additive 컴포넌트 토큰 4건뿐이다.

| 범위 | 결과 |
| --- | --- |
| 레퍼런스 | 샌드박스 egress 정책이 열거 도메인을 전부 차단해(403) 각 사이트의 알려진 패턴을 재구성해 적용했다. 실제 사이트 대조는 사용자 검토 항목이다 |
| W-001 | 히어로(배지·그라디언트 첫 낱말·lead·CTA 2·설치 한 줄+복사) · 공개 컴포넌트만으로 합성한 라이브 쇼케이스 · `site-stats.json` 수치 4타일 · 대화형 패키지 카드 3 · 원칙 4 · 3단계 · 다음 단계 띠. 프리렌더·hydration 경계 유지 |
| 셸 | 브랜드 마크·내비 아이콘·내비 하단 GitHub/npm 링크·상단바 섹션 제목/GitHub 액션(eyebrow는 axe 위반으로 뺐다)·테마 토글 필·라우트 전환(reduced-motion 가드)·푸터. 내비 그룹 순서를 IA 7절(학습 순서)에 맞추고 Workspaces를 마지막 그룹으로 옮겼다 |
| W-020 / W-021 | 메타데이터가 나르는 `family`(매핑 누락은 `DOC-CATALOG-FAMILY`로 빌드 실패) · 군별 섹션 · 이름/군 필터 · 항목 수 표식 · 상세 머리(복귀 링크·군 배지) · 점 격자 스테이지 프리뷰 · CSS 클래스 절 |
| W-002 / W-010~014 / W-030 / W-040 / W-050 | 번호 단계와 복사 머리띠 · 색 스와치 갤러리 · display/lead 타입 예시 · 고도 스택 예시 · 토큰 참조 계층 칩·색 칩·요약 행 · 규칙 쌍 라벨 · 대비 요약 미터 |
| 토큰 | `page.displaySize`·`page.displayLineHeight`·`page.leadSize`·`page.leadLineHeight` (`font.size.xl` 파생, 7단 스케일 불변). 토큰 307개, API 리포트 갱신, Changeset minor |
| 정적 게이트 | build·typecheck·lint·lint:deps·lint:tokens(77 파일, 위반 0)·check:contrast(232/232)·check:api(`any` 0)·check:changesets·check:secrets 통과 |
| 단위/접근성 | Vitest 667/667, axe/keyboard 238 passed + 기존 음성 픽스처 1 skipped |
| 브라우저 | 문서 E2E 50/56 — 남은 6건은 모두 W-020의 DEV-046(origin/main에서 동일 재현), 시각 회귀 27/27 (컴포넌트 22장 + 전체 그레이스케일 1장 갱신, 프리뷰 무대 변경분) (아래 DEV-045 참조), Lighthouse 로컬 p75 2,345ms / 2,500ms(CLS 0.000, 외부 요청 0). 재설계 직후 CI 2,738ms로 예산을 넘었고, 프리렌더 스크립트를 본문 끝으로 옮기고(2,563ms) 문서 CSS를 라우트별 청크로 나눠 랜딩 첫 CSS를 137KB → 100KB로 줄여 회복했다 |
| 예산 | Button 1.33 KiB/4KB, CSS 11.14 KiB/20KiB |
| 문서 | validator `--report`·`--strict` 구조·추적성 오류 0 |
| 내비 아이콘·외부 링크 | 내비 하단 GitHub/npm, 상단바 GitHub 아이콘 링크, 푸터 패키지 링크는 모두 새 탭이며 sr-only "(opens in a new tab)"을 갖는다. 링크는 클릭 전 요청이 없어 FR-DOC-001 AC-4(외부 요청 0건)를 유지한다 |
| 검토 반영 | 영역별 계약·디자인 2렌즈 검토의 high/medium을 전부 처리했다. 코드 블록 포커스 링 억제, 11px 칩 셋의 대비 미달(4.04·3.90·4.34:1), 상단바 eyebrow(text.faint) axe 위반, 중첩 AppShell 프리뷰로 새던 셸 규칙, 내비 목록 잘림, 오버레이 트리거 무스타일, 필터 지우기 뒤 포커스 유실을 고쳤다 |
| 테스트 견고화 | Tabs 키보드 시나리오를 두 단계로 나눠 Radix roving-focus의 setTimeout과의 경합을 없앴다(CI에서 4회 중 2회 실패하던 플레이크). 모션 E2E는 측정 구간에만 scroll-behavior를 auto로 고정하고, Getting Started E2E는 지연 라우트 렌더를 기다린다. `relation.test.tsx`의 300노드 측정 테스트(시간 예산 단언 없음, 쿼리만 3–4초)는 병렬 CI에서 기본 5초를 두 번 넘겨 명시적 타임아웃 20초를 줬다 |
| CI · 종료 | PR #32 head `aeed606`에서 verify(node 20/22)·visual regression 모두 success. DEV-045 closed, CR-042 closed(2026-10-09). DEV-046은 별도 CR 대기 |


### CR-043 화면 QA 검사 판정 정정 (2026-10-09)

CR-042가 등록한 DEV-046을 재현·측정해, W-020의 화면 QA 실패 6건이 프리뷰가 아니라 `apps/docs/e2e/screens.spec.ts`의 판정 오류였음을 확인하고 고쳤다. 요구사항·화면·패키지는 바뀌지 않았다. 고친 면제가 실제 결함을 숨기지 않는지 결함 주입 검증으로 확인했다.

| 범위 | 결과 |
| --- | --- |
| 원인 | QA-001·002: `.cdt-table__scroll` 안에서 스크롤로 가려진 "근거 보기"를 잘림으로 셌다(`Table`은 FR-CMP-005 AC-1대로 스크롤을 이미 소유). QA-004: Radix 롤링 그룹을 정지점 여러 개로 셌고, `details > summary`를 빠뜨렸고, 닫힌 `details` 내용을 정지점으로 셌다 |
| 수정 | `380c15f`(오판 넷) → `9a232e5`(행동 기반 스크롤 면제, 롤링 루트 상시 나열·등록 항목만 제외, 방향키 순회, 꼬리 정지점 검사, axe 정착 대기 강화) → `c2b85d9`(paint containment·clip-path 클립, 잘린 스크롤러, 순회 뒤 재나열, Shift+Tab 이탈, 그룹 단일 정지점, 프레임 단위 axe 정착·멈춘 애니메이션 보고) → `10dcd95`(`clip-path` 아래 컨트롤은 면제하지 않음 — 2차의 창 계산이 `clip-path` 영역 대신 테두리 상자를 썼다) |
| 적대적 검증 | 4관점 결함 주입. 1차에서 면제가 숨긴 결함 계열(시작 쪽 넘침·중간 클립·absolute 탈출 / Tab 정지점 없는 그룹·비항목 컨트롤·방향키·꼬리 / 무한 페이드·늦은·멈춘 애니메이션)을 찾아 `9a232e5`로 막았다. 2차에서 1차 허점이 모두 닫혔음을 확인하고 새 지적 중 현실적인 것을 `c2b85d9`로 막았다. 3차에서 탭 순서·axe는 문제없음, 잘림의 `clip-path` 허점을 `10dcd95`로 바로잡았다. 남은 한계는 CR-043 "알려진 한계" 행 |
| 브라우저 (로컬) | docs E2E 전체 56/56 (`10dcd95`, CR-042 종료 시 50/56). screens.spec + workspaces.spec `--repeat-each 2` 44/44 |
| CI · 종료 | PR #34 CI(verify node 20/22, visual regression) success. CI는 docs E2E를 돌리지 않는다(DEV-048). CR-043 closed(2026-10-09) |
| DEV | DEV-046 closed(원인 정정), DEV-047 closed(axe 경합), DEV-048 open(검증 계획 ↔ CI 불일치, 별도 CR) |

### CR-047 모션 체계 확장 (2026-10-12)

사용자 요청(레퍼런스 18곳을 참고해 디자인 모션을 대폭 업데이트)에 따라 모션 어휘를 넓히고 컴포넌트·문서 사이트의 모션을 그 어휘로 다시 짰다. 요구사항은 바뀌지 않았다 — 모든 모션은 여전히 `--cdt-motion-*` 토큰을 읽고 감소 모드에서 0이 된다(FR-CSS-005).

| 범위 | 결과 |
| --- | --- |
| 토큰 (additive) | primitive `ease.exit`·`ease.emphasized`·`ease.spring`(`linear()` 스프링 표본), semantic `motion.instant`·`motion.exit`·`motion.slow`·`motion.spring`·`motion.stagger`. `overlay.exit`가 `motion.exit`를 참조한다. API 리포트 갱신 |
| `@conductor-by-89soone/css` | 진입: Dialog·Menu·Select·Popover·Banner·체크 표시 = `motion.spring`, 서랍·모바일 내비 = `motion.slow`. 퇴장: 오버레이·Dialog·Tooltip·Menu·Select·Popover·서랍 = `motion.exit`. 팝오버 넷이 Radix `data-side`를 읽어 트리거 쪽에서 미끄러져 나온다(`--cdt-popper-shift`). Popover에 진입·퇴장과 transform-origin, Tabs·Collapsible 내용에 자리 표시 진입, 탭·접기 트리거에 색 전환, 스위치 손잡이는 `motion.bounce`, 버튼 누름은 `motion.instant`. `linear()` 미지원 브라우저용 `@supports` 대체 블록과 감소 모드 목록(`motion.*` 5건, `.cdt-popover` 닫힘) 확장. gzip 11.59 KiB / 20 KiB |
| 문서 사이트 | 테마 스위치의 원형 View Transition 리빌(`theme-transition.ts`, `--cdt-motion-slow` 실시간 값 사용, 감소 모드·미지원 시 즉시 교체), 랜딩 스크롤 연동 상승(transform 전용, 하이드레이션 뒤 활성화), 포인터 스포트라이트(`pointer-spotlight.ts`), 스태거 리터럴 → `motion.stagger`, 라우트·페이지 머리 진입 `motion.slow`, W-014 Playground(DEV-052) |
| 테스트 | `CR-047 motion vocabulary` 4건(스프링은 진입 전용, 팝오버 4방향 이동, 스위치·버튼 토큰, `linear()` 대체가 같은 길이·감소 모드에 짐), 진입·퇴장 기대값 갱신, 토큰 시험 1건, docs 단위 시험 `theme-transition`·`pointer-spotlight`. 테마 클릭 E2E 2건이 다음 프레임 적용을 기다리게 바꿨다 |
| 검증 (로컬) | build·typecheck·lint·lint:deps·lint:tokens(위반 0)·check:contrast·check:api·check:changesets·check:secrets·test·size·test:a11y 통과, docs E2E 56/56. Lighthouse LCP p75: main 2357ms, 스크롤 연동을 첫 스타일 패스에 두면 2451ms → 하이드레이션 뒤 활성화로 2338ms(CLS 0) |
| 레퍼런스 | 작업 샌드박스의 egress 정책으로 레퍼런스 사이트를 열 수 없어 알려진 패턴(스프링 안착, 방향 인지 팝오버, 단계 진입, 스크롤 진행 상승, 포인터 스포트라이트, 원형 테마 리빌)을 재구성했다 |
| CI · 종료 | PR #40 head `7ccaacc`에서 verify(node 20/22)·visual regression 모두 success. CR-047 closed(2026-10-12) |

### CR-048 에이전트 판독용 문서와 컴포넌트 지침 (2026-10-13)

우선순위 리포트의 1·2순위를 구현했다. 패키지 공개 계약은 바뀌지 않았다.

| 범위 | 결과 |
| --- | --- |
| 지침 (WP-033) | 공개 47종의 목적·Use·Avoid(대체 컴포넌트)·Keyboard·Accessibility. 생성기가 누락·잘못된 대체 컴포넌트·빈 키보드 목록을 `DOC-GUIDANCE`로 막는다(결함 주입 3건 확인). 불확실 항목은 설치된 Radix 소스로 대조했다 |
| 에이전트 문서 (WP-034) | JOB-BUILD-004 ⑤가 DESIGN.md(17KB, YAML 앞부분에 두 테마 시맨틱 색과 스케일), llms.txt, tokens.md, components/*.md 47쪽을 쓴다. 링크는 `DOCS_BASE` 기준이다 |
| 화면 | W-021 헤더에 목적 문장과 "View as Markdown", Usage 섹션(Use/Avoid 2열, Keyboard 표 + Accessibility). 두 테마와 390px에서 가로 넘침 0 |
| 검증 (로컬) | 게이트 12종 통과, docs E2E 56/56, docs 단위 시험 16/16, Lighthouse 외부 요청 0·CLS 0·LCP p75 2475ms(같은 시각 main 2456ms) |
| DEV | DEV-054 closed |
| CI · 종료 | PR #44 head `d89a8b6`에서 verify(node 20/22)·visual regression 모두 success. CR-048 closed(2026-10-13) |

### CR-049 랜딩 코드 히어로와 원칙 bento (2026-10-13)

우선순위 리포트 4순위를 구현했다. 문서 사이트만 바뀌었고 패키지·요구사항은 바뀌지 않았다.

| 범위 | 결과 |
| --- | --- |
| 히어로 | 설치 한 줄을 코드 창으로 바꿨다(app.tsx 3줄 + 설치 명령, "Copy code"·"Copy command"). 구문 색은 `surface.raised` 위 대비 검사 통과 쌍(accent, status.success, text.muted, text.monoPayload)만 쓴다 |
| 원칙 | 4타일을 6타일 bento로 바꿨다(3열, 1080px 이하 2열, 560px 이하 1열). 키보드 타일은 Radix가 실제로 처리하는 키를 Kbd로 보이고, 에이전트 타일은 DESIGN.md·llms.txt로 링크한다 |
| 검증 (로컬) | 게이트 12종 통과, docs E2E 56/56, Lighthouse LCP p75 2452ms(같은 날 main 기준선 2456ms)·CLS 0·외부 요청 0. 두 테마와 1280·1024·390px에서 가로 넘침 0 |
| CI · 종료 | PR #45 head `ce3ede0`에서 verify(node 20/22)·visual regression success, 병합 `509ad50`. CR-049 closed(2026-10-13) |

### CR-050 톤 틴트의 빌드 시점 OKLab 파생 (2026-10-13)

| 범위 | 결과 |
| --- | --- |
| 토큰 | `tone.accent.*`·`tone.danger.*` 8종(테마별 hex, `decorative`), `oklab.ts`가 `surface.raised` 위 4·14·12·45%로 섞는다 |
| CSS | secondary tone 버튼 기본·hover 규칙이 `color-mix(in srgb)` 대신 `var(--cdt-tone-*)`를 읽는다 |
| 대비 | CP-118~CP-121(`text.primary` 위 채움 4종) 추가, 240/240 통과 |
| 검증 (로컬) | 게이트 12종, docs E2E 56/56, 토큰·CSS 시험 갱신 |
| CI · 종료 | PR #46 head `cce0505`에서 verify(node 20/22)·visual regression success. CR-050 closed(2026-10-13) |

### CR-051 블록 예제 화면 (2026-10-13)

우선순위 리포트 6순위를 예시 화면 세 개로 구현했다. 패키지 공개 계약은 바뀌지 않았다.

| 범위 | 결과 |
| --- | --- |
| 화면 | W-063 빈 상태(4유형), W-064 필터 테이블(합성 배포 12건), W-065 설정 폼(일반·알림·위험 구역). 내비 `Blocks` 구역 |
| 규칙 | `blocks.ts`: `filterDeployments`, `sortBySeconds`(동률 입력 순서 유지), `resultSummary`, `validateSettings`(이름 필수·40자, 설명 160자), `changedKeys` |
| 검증 (로컬) | 게이트 12종(단위 710/710), docs E2E 60/60(`blocks.spec.ts` 4건, 폭·테마·axe 행렬 8건), Lighthouse 외부 요청 0·CLS 0. LCP p75 2534ms(같은 시각 main 2566ms, 샌드박스 변동) |
| CI · 종료 | PR #48 head `8d37794`에서 verify(node 20/22)·visual regression success. CR-051 closed(2026-10-13) |

### CR-052 테마 플레이그라운드와 색 연산 공개 (2026-10-13)

우선순위 리포트 3순위를 구현했다. tokens 공개 API가 늘어난다(추가만, minor).

| 범위 | 결과 |
| --- | --- |
| 패키지 | `contrastRatio`(빌드와 같은 연산, 선언된 240개 검사 전부 소수 넷째 자리 일치), `toOklab`·`fromOklab`·`mixOklab`·`toneValues`, `OklabColor`·`ToneName` 타입 |
| 화면 | W-031: accent(입력·색 선택기·프리셋 4개), 반경 배율 4단, 밀도, 테마별 설정, accent 대비 9쌍 재측정, 재정의 CSS 복사 |
| 검증 (로컬) | 게이트 12종(단위 723/723), docs E2E 65/65, Lighthouse 외부 요청 0·CLS 0 |
| CI · 종료 | PR #49 head `ca6f161`에서 verify(node 20/22)·visual regression success. CR-052 closed(2026-10-13) |

### CR-053 문서 언어 영어 통일과 패키지 문구 prop화 (2026-10-13)

| 범위 | 결과 |
| --- | --- |
| 패키지 | CR-041 컴포넌트 9종이 `labels?: Partial<…Labels>`를 받는다. 기본값은 영어이고, `…Labels` 타입 9종을 공개한다. FR-CMP-013 AC-5 |
| 문서 사이트 | W-030, W-040, W-060~W-065, 내비, 카탈로그 표본을 영어로 바꿨다. CJK 검사 표본만 남겼다. FR-DOC-001 AC-5 |
| 검증 (로컬) | 게이트 12종(단위 727/727, a11y 238/238), docs E2E 65/65 |
| CI · 종료 | PR #51 head `9a3a91a`에서 verify(node 20/22)·visual regression success. CR-053 closed(2026-10-13) |

### CR-054 알림·날짜·명령·페이지 컴포넌트 (2026-10-13)

| 범위 | 결과 |
| --- | --- |
| 패키지 | `Toast`, `DatePicker`, `CommandPalette`, `Pagination`과 `filterCommands`, `paginationRange`. 공개 컴포넌트 47종 → 51종 |
| 의존성 | `@radix-ui/react-toast@1.2.23`, `react-day-picker@10.0.1`(정확한 버전). `pnpm audit --audit-level high` 결과 main과 같음 |
| DEV | DEV-055(CR-052의 Out of Scope 문구 누락) closed, DEV-056(시각 기준 이미지 갱신) closed |
| 검증 (로컬) | 게이트 12종(단위 744/744, a11y 258/258), docs E2E 69/69, 시각 회귀 27/27 |
| 검증 (CI) | PR #53 head `684370d`: verify(node 20·22), visual regression 통과 |

### CR-055 agent-ai-platform 파일럿 적용 (2026-10-13)

| 범위 | 결과 |
| --- | --- |
| 소비 저장소 | agent-ai-platform 브랜치 `claude/confident-mayer-bq19ap` 커밋 `9c9471d`(로컬). 기존 토큰 변수를 `--cdt-*` 별칭으로, C-001·C-002 셸을 `AppShell`·`TopBar`·`NavList`·`AppShellNavTrigger`·`DropdownMenu`로 바꿨다. 그 저장소의 ADR-021과 릴리스 노트 DS-PILOT-01로 기록했다 |
| Conductor 패키지 | 변경 없음. 0.7.0을 정확한 버전으로 소비한다 |
| 문서 | SRS v1.13 §23과 4.3 행, PRD NG-4와 범위 표 |
| DEV | DEV-057(component.css 소비자의 NavList 포커스 링), DEV-058(메뉴 이동 뒤 포커스) open |
| 검증 (소비 저장소, 로컬) | lint, dep:check, web typecheck, web 시험 124/124(신규 3), build 통과. sca는 변경 전과 같다. Chromium 1440px·390px 화면 확인 |
| CI · 종료 | agent-ai-platform#3 head `e43bf3f`에서 8종 통과(그 저장소의 sca·test 선행 실패 2건을 같은 PR에서 해소). PR #54 head `bd0637d` 통과. CR-055 closed(2026-10-13). DEV-057·DEV-058 open |

### CR-056 포커스 결함 수정 (2026-10-14)

| 범위 | 결과 |
| --- | --- |
| 패키지 | css: 컴포넌트 레이어의 범용 포커스 링, 표 스크롤 영역 링. react: `route-focus.ts`(모듈 내부), AppShell 라우트 포커스 기록, 오버레이 Content 4종의 닫힘 포커스 |
| DEV | DEV-057, DEV-058 closed |
| 검증 (CI) | PR #55 head `51d33ea`: verify(node 20·22), visual regression 통과 |
| 검증 (로컬) | 게이트 12종(단위 744/744, a11y 262/262) |

### CR-057 커서 규칙 (2026-10-15)

| 범위 | 결과 |
| --- | --- |
| 패키지 | css: 컴포넌트 레이어의 커서 규칙 셋(컨트롤 `pointer`, 인터페이스 레이블 `default`, 컨트롤 안에서는 상속), `cdt-spinner__label`의 `default`(base). react: 시험만 추가 |
| 시험 | `cursor-contract.ts`, component.css 단독과 전체 번들 브라우저 시험. 수정 전 위반 69건, 수정 후 0건 |
| 검증 (로컬) | 게이트 12종(단위 744/744, a11y 264/264). 실제 X 포인터 캡처로 전후 비교 |
| 검증 (CI) | PR #57 head `02d2bbe`: verify(node 20·22), visual regression 통과. CR-057 closed |

### CR-058 Drawer 쌓임 순서와 Radix 버전 정렬 (2026-10-15)

| 범위 | 결과 |
| --- | --- |
| 패키지 | tokens: `overlay.drawerZ` → `{z.popover}`. css: 생성 변수 값만 바뀐다. react: Radix 고정 버전 6개를 2026-07-24 배포 묶음으로 정렬(내부 모듈 중복 0) |
| 시험 | `stacking-contract.ts`, component.css 단독과 전체 번들 브라우저 시험. 수정 전 "Drawer open" 위반 1건, 수정 후 0건 |
| 검증 (로컬) | 게이트 12종(단위 744/744, a11y 266/266) |
| 검증 (CI) | PR #59 head `7e986b7`: verify(node 20·22), visual regression 통과. CR-058 closed |

### CR-059 Checkbox·Switch 시각 크기와 포커스 링 (2026-10-15)

| 범위 | 결과 |
| --- | --- |
| 패키지 | css: `.cdt-checkbox` 20×20·`.cdt-switch` 42×24를 버튼 상자로, 히트 영역 `::after`(40px, 좁은 화면 42px), 오류 경계 순서 수정. react·tokens 변화 없음 |
| 시험 | `bundle.test.ts` "FR-CMP-007 AC-5 / CR-059". Chromium 캡처로 전후 비교: 상자 40×42→20×20, 스위치 버튼 42×42→42×24, 포커스 링이 트랙을 따름 |
| 검증 (CI) | PR #62 head `105eeb4`: verify(node 20·22), visual regression 통과. CR-059 closed |

### CR-060 확인·선택·식별·숫자 입력 컴포넌트 (2026-10-18)

| 범위 | 결과 |
| --- | --- |
| 패키지 | react: `AlertDialog`(C-077), `RadioGroup`(C-078), `ToggleGroup`(C-079), `Avatar`·`avatarInitials`(C-080), `NumberInput`(C-081), `NumberInputLabels`. Field 라벨에 `id` 추가. 새 의존성 Radix alert-dialog 1.1.23·radio-group 1.4.7·toggle-group 1.1.19·avatar 1.2.6(2026-07-24 묶음, 공통 모듈 한 벌 유지). css: `controls.css`에 다섯 컴포넌트 규칙 |
| 시험 | `selection.test.tsx` 23건(공통 계약 3종 포함), a11y 시나리오 9건(열린 AlertDialog axe, RadioGroup·ToggleGroup·NumberInput 키보드 경로, 오류·비활성 상태). 브라우저 시험 294/294(skip 1)로 axe·포커스 링·커서·쌓임 계약 통과 |
| 검증 (CI) | PR #64 head `93cbd63`: verify(node 20·22), visual regression 통과. CR-060 closed |

### CR-061 에이전트 대화 컴포넌트 (2026-10-18)

| 범위 | 결과 |
| --- | --- |
| 패키지 | react: `Conversation`(C-082), `Message`(C-083), `PromptInput`(C-084), `Reasoning`(C-085), `Tool`(C-086), `Confirmation`(C-087), `Sources`(C-088), `InlineCitation`(C-089), `Suggestions`(C-090), `Suggestion`(C-091), `Shimmer`(C-092)와 Labels 타입 9종. 새 의존성 없음. css: 선택 진입점 `./agent.css`(dist/agent.css, 2.0KB gzip). `index.css`·`component.css`는 늘지 않는다 |
| 시험 | `agent.test.tsx` 30건(공통 계약 4종 포함), a11y 시나리오 14건(열린 Tool·InlineCitation axe, 컴포넌트별 키보드 경로, 스트리밍·오류·결정 상태). 브라우저 시험 344건(skip 1)으로 axe·포커스 링·커서·쌓임 계약 통과 |
| 검증 (CI) | head `fed36d2`에서 Lighthouse LCP p75 2528ms > 2500ms로 실패해 agent.css를 선택 진입점으로 분리했다. head `448bb7d`: verify(node 20·22, LCP p75 2441ms), visual regression 통과. CR-061 closed |

### CR-062 닫힌 Tool 카드의 여백 (2026-10-19)

| 범위 | 결과 |
| --- | --- |
| 패키지 | css: `agent.css`에 닫힌 Reasoning·Tool·Sources 내용의 `[hidden] { display: none }`. react: 공개 API 변화 없음 |
| 시험 | `testing/hidden-contract.ts`, a11y·component-css 브라우저 시험 각 1건(CR-062). 수정 전 실패를 재현했다 |
| 검증 (CI) | PR #68 head `9861917`: verify(node 20·22), visual regression 통과. CR-062·DEV-060 closed |

### CR-063 NumberInput glass 변형 (2026-10-20)

| 범위 | 결과 |
| --- | --- |
| 패키지 | react: `NumberInputProps.variant`(`solid` 기본·`glass`), 래퍼 클래스 `cdt-number-input--glass`. css: `controls.css`에 glass 규칙 1줄(포커스·비활성 규칙 앞) |
| FR 매핑 | FR-CMP-015 AC-7 → `packages/react/src/number-input.tsx`, `packages/css/src/controls.css`, `testing/selection.test.tsx`(AC-7), `testing/component-css.browser.test.tsx`(CR-063) |
| 시험 | 단위 1건, 브라우저 1건(다크·라이트). glass 규칙을 지운 빌드에서 실패를 확인했다 |
| 검증 (로컬) | 게이트 11종 통과(단위 806/806, a11y 347/347 skip 1), 문서 E2E 69/69 |
| 검증 (CI) | PR #70 head `5c618ef`: verify(node 20·22), visual regression 통과. CR-063 closed |

### CR-064 PR 조사 화면 가독성 보정 (2026-10-21)

| 범위 | 결과 |
| --- | --- |
| 패키지 | tokens: `text.placeholder`(body, 다크 `#8290a3`·라이트 `#4d5a6e` — `text.muted`와 같은 값), `input.placeholder` → `text.placeholder`(body), CP-122·CP-123. css: `.cdt-badge` nowrap, `.cdt-table__cell .cdt-btn` nowrap, `.cdt-status-badge--plain`, `.cdt-number-input__field::placeholder`, PromptInput placeholder `opacity: 1`, DataTable 선택 행 눌린 버튼·정렬 헤더 글자, WorkbenchLayout 패널 고정. react: `StatusBadgeProps.appearance`, `DataColumn.minInlineSize`, `DataTableProps.stateAction`, 행 `data-row-id` |
| FR 매핑 | FR-THM-005 AC-8 → `palette.dark.ts`·`palette.light.ts`·`components.ts`·`contrast-pairs.ts`·`components.css`·`agent.css`, 시험 `palette.dark.test.ts`·`palette.light.test.ts`·`contrast-pairs.test.ts`·`component-css.browser.test.tsx`. FR-CMP-004 AC-7 → `status.tsx`·`components.css`, 시험 `status.test.tsx`·`component-css.browser.test.tsx`. FR-CMP-010 AC-6 → `workbench.tsx`·`workbench.css`, 시험 `workbench.test.tsx`·`component-css.browser.test.tsx`·`a11y-scenarios.tsx`(DataTable interactive) |
| 시험 | 브라우저 5건(두 테마), 단위 2건, 토큰 3건 수정·추가. 수정 전 CSS·토큰으로 되돌린 빌드에서 브라우저 5건이 모두 실패함을 확인했다 |
| 편차 | DEV-061 (입력 배경 가정, NumberInput placeholder 누락) |
| 검증 (CI) | PR #73 head `3091a7d`: verify(node 20·22), visual regression 통과. CR-064·DEV-061 closed |

### CR-065 Tabs 활성 표시와 라이트 테마 경계 무게 (2026-10-22)

| 범위 | 결과 |
| --- | --- |
| 패키지 | tokens: 라이트 `border.subtle`·`default`·`strong`·`control`을 `rgba(12, 18, 28, 0.07 / 0.12 / 0.2 / 0.5)`로(`surface.raised` 위 1.15 / 1.29 / 1.55 / 3.51), primitive 설명 정리(값 변경 없음). css: `interaction.css` Tabs — 목록 `border.default` 구분선·`space.1` 여백, 트리거 `::after` 표시선(활성 `accent`), 호버 면, 세로 방향, `forced-colors`. `components.css` — 배지 칩 `color-mix(tone 10%, transparent)`(중립 8%), 표 머리글 `color-mix(text.primary 3%, surface.timeline)` |
| FR 매핑 | FR-THM-002 AC-3·AC-5 → `palette.light.ts`, `components.css`, 시험 `palette.light.test.ts`(CR-065 5건), `test/bundle.test.ts`(CR-065), `component-css.browser.test.tsx`(CR-065 표 머리글). FR-CMP-013 AC-6 → `interaction.css`, `test/bundle.test.ts`(CR-065 Tabs 3건), `component-css.browser.test.tsx`(CR-065 Tabs) |
| 시험 | 토큰 6건(경계 사다리 3표면, 다크보다 무겁지 않음 3키), 번들 4건 추가·1건 수정(배지 칩), 브라우저 2건(두 테마). 수정 전 소스로 되돌린 빌드에서 토큰·번들 11건과 브라우저 2건이 모두 실패함을 확인했다 |
| 편차 | DEV-062 (FR-THM-002 AC-3 ↔ FR-THM-005 AC-4 충돌, 라이트 장식 경계 무게) |
| 검증 (로컬) | 게이트 12종 통과(단위 831/831, a11y 356 통과·1 skip, check:contrast 244/244), 문서 E2E 69/69. 시각 회귀: PR CI(head `b0cb2c1`)에서 라이트 Card·Table·Timeline·Banner 4장이 의도한 변화로 임계를 넘어, DEV-045 방법으로 그 4장만 갱신했다. 같은 조건에서 27장 모두 통과 |
| 검증 (CI) | PR #76 head `fff3305`: verify(node 20·22), visual regression 통과. CR-065·DEV-062 closed |

### CR-066 라이트 표면 명도와 그림자 (2026-10-22)

| 범위 | 결과 |
| --- | --- |
| 패키지 | tokens: 라이트 `surface.base`·`canvas`·`timeline`·`subtle`·`raised`·`glass` 값(같은 색상각·서열, 휘도 구간 [0.88, 1.00], 낮은 채도), 라이트 `elevation.raised`·`hover`·`overlay` 두 층. primitive 5건 값. 다크·CSS·React 변경 없음 |
| FR 매핑 | FR-THM-002 → `palette.light.ts`, 시험 `palette.light.test.ts`(CR-066 4건). FR-THM-005 → 대비 244/244 |
| 시험 | 토큰 4건. 수정 전 값으로 되돌린 빌드에서 4건 모두 실패 |
| 검증 (로컬) | 게이트 12종 통과(단위 835/835, a11y 356 통과·1 skip, check:contrast 244/244), 문서 E2E 69/69, 시각 회귀 27장 기준 이미지 변경 없이 통과 |
| 검증 (CI) | PR #78 head `eda8322`: verify(node 20·22), visual regression 통과. CR-066 closed |

### CR-067 Tabs 세그먼트형 기본과 밑줄 변형 (2026-10-22)

| 범위 | 결과 |
| --- | --- |
| 패키지 | react: `TabsListProps`(`variant?: "segmented" \| "line"`, 기본 `segmented`). css: `interaction.css` — 기본 세그먼트형(트랙·알약·고정 굵기), `.cdt-tabs__list--line`에 CR-065 밑줄형, 포커스 규칙 순서, 강제 색 |
| FR 매핑 | FR-CMP-013 AC-6 → `interaction.tsx`, `interaction.css`, 시험 `testing/interaction.test.tsx`(CR-067), `css/test/bundle.test.ts`(CR-065 · CR-067), `testing/component-css.browser.test.tsx`(CR-067, CR-065 · CR-067) |
| 시험 | 단위 1건, 번들 4건, 브라우저 2건. 수정 전 소스에서 새 시험 5건 실패 확인 |
| 검증 (로컬) | 게이트 12종 통과(단위 837/837, a11y 357 통과·1 skip), 문서 E2E 69/69, 시각 회귀 27장(회색조 카탈로그 1장 갱신) |
| 검증 (CI) | PR #80 head `46856ed`: verify(node 20·22), visual regression 통과. CR-067 closed |

### CR-068 시각 회귀를 공개 컴포넌트 전부로 확대 (2026-10-23)

| 범위 | 결과 |
| --- | --- |
| 시험 코드 | `apps/docs/visual/visual.spec.ts` — `component-meta.json`의 공개 컴포넌트 67개 × 두 테마(정지 상태), 오버레이 11개 × 두 테마(열린 상태), 회색조 3장, 고정 시계. `Dialog-*.png` → `Dialog-open-*.png` 이름 변경 |
| FR 매핑 | FR-QA-004 AC-1(정정)·AC-5(추가) → `visual.spec.ts`, 기준 이미지 159장 |
| 시험 | 열린 상태 목록 검사 1건. 음성 확인: Button 차이 픽스처 실패(ratio 0.11), Tabs 목록에 1px 아래 테두리를 더한 임시 빌드에서 Tabs 실패(ratio 0.03) |
| 검증 (로컬) | DEV-045 조건에서 기준 이미지 132장을 만든 뒤 갱신 없이 160/160 두 번 연속 통과. 기존 27장은 바뀌지 않았다 |
| CI 1차 | 157/160. CopyButton 2장(미리보기 `<code>`가 UA `monospace`)과 Tooltip 열린 상태 다크 1장(라벨 글자 위 배경 흐림)이 환경 차이로 실패 → `.docs-preview code` 토큰 mono 스택, Tooltip 캡처 전 라벨 막대 숨김. 4장 재생성, 로컬 160/160 두 번 |
| CI 2차 | 159/160. CopyButton 라이트 553픽셀: 컨테이너의 `monospace`가 WenQuanYi Zen Hei Mono(DejaVu Sans Mono 없음). 로컬 fontconfig에서 Inter와 DejaVu Sans Mono를 빼면 CI가 재현된다(551픽셀) → 그 조건에서 CopyButton 2장 재생성, 160/160 두 번. DEV-045 재현 조건 보강 |
| 검증 (CI) | PR #82 head `f4fa1b5`: visual regression 160/160, verify(node 20·22) 통과(node 20은 LCP 예산 변동으로 한 번 재실행). CR-068 closed |

### CR-069 component.css 소비자 레이어 안내 (2026-10-23)

| 범위 | 결과 |
| --- | --- |
| 패키지·문서 | `packages/css/README.md`("Keep your reset below Conductor"), W-002 06단계(`apps/docs/src/getting-started.tsx`) |
| FR 매핑 | FR-CSS-001 AC-5 → README, `getting-started.tsx`, 시험 `packages/react/src/testing/consumer-layers.browser.test.tsx`(CR-069 2건), `apps/docs/e2e/guides.spec.ts`(SCN-001 보강) |
| 시험 | 브라우저 2건(레이어 안 reset은 Conductor 타이포그래피 유지, 레이어 밖 reset은 400·16px로 덮음), 문서 E2E 1건 보강 |
| 검증 (로컬) | 게이트 12종 통과(단위 837/837, a11y·브라우저 359 통과·1 skip), 문서 E2E 69/69 |
| 검증 (CI) | PR #82 head `f4fa1b5`: verify(node 20·22) 통과. CR-069 closed |

### CR-070 LCP 측정을 배포와 같은 gzip 전송으로 (2026-10-23)

| 범위 | 결과 |
| --- | --- |
| 스크립트·워크플로 | `scripts/static-server.mjs`(신규, gzip·`Vary`·SPA 폴백), `scripts/check-lighthouse.mjs`(이 서버 사용, 전송 바이트 출력, 90% 여유 경고, `CONDUCTOR_LH_COMPRESS=0`), `.github/workflows/deploy-docs.yml`(배포 스타일시트 gzip 확인) |
| FR 매핑 | NFR-001(측정 방법) → 위 세 파일, 시험 `scripts/static-server.test.mjs`(CR-070 5건) |
| 시험 | 스크립트 시험 5건, 배포 확인 셸 양·음성 실행, LCP 음성 픽스처 exit 1 |
| 검증 (로컬) | gzip p75 1,805ms / 비압축 p75 2,663ms(같은 빌드) |
| 검증 (CI) | PR #84 head `bd4a08c`: verify(node 20·22)·visual regression 통과. LCP p75 node 20 1,456ms · node 22 1,477ms(gzip 전송 HTML 9.3KB·CSS 18.8KB·JS 137.4KB). CR-070 closed |

### CR-071 강제 색 모드에서 포커스와 상태 표시 (2026-10-23)

| 범위 | 결과 |
| --- | --- |
| 패키지 | css: `reset.css`·`components.css`·`controls.css`·`interaction.css`·`agent.css`의 포커스 규칙 13곳이 `outline: none` 대신 `var(--cdt-border-width-emphasis) solid transparent`. `@media (forced-colors: active)` 블록을 `components.css`(Switch·Checkbox·메뉴·Select 항목·Timeline·NavList·Meter), `controls.css`(CommandPalette·Pagination·ToggleGroup·DatePicker·Radio), `workbench.css`(Combobox 항목·DataTable 선택 행), `relation.css`(선택 행), `agent.css`(스트리밍 캐럿)에 추가하고 `interaction.css`의 Tabs 블록을 채움 방식으로 바꿈. 문서 사이트 `base.css` 포커스 규칙 2곳도 같은 외곽선 |
| FR 매핑 | FR-CSS-002 AC-3(정정)·FR-A11Y-001 AC-5·FR-A11Y-003 AC-5·FR-CMP-013 AC-6(정정)·FR-QA-004 AC-6 → 위 파일 |
| 시험 | `packages/css/test/bundle.test.ts` CR-071 31건(포커스 외곽선 제거 0건 — 두 번들과 agent.css, 채움 11종·자손 6종·표시 6종·레일/외곽선 2종·포커스 4종) + Tabs·AC-3 시험 갱신. `apps/docs/e2e/forced-colors.spec.ts` 17건(67개 미리보기의 포커스 가능한 요소 전수 외곽선, 정지 상태 8종, NavList 레일, 강조 항목 4종, DatePicker 선택 날짜, DataTable 선택 행, 강제 색 없을 때 외곽선이 그리지 않음). `visual.spec.ts` 강제 색 기준 이미지 9장 + 공개 컴포넌트 일치 검사 |
| 실측 | 수정 전: Switch 손잡이·Radio 점·Meter 채움·ToggleGroup·Pagination 선택·Timeline 현재 단계·목록·메뉴 강조 항목이 사라지고, 포커스가 Button·Switch·Checkbox·Radio·ToggleGroup·Pagination·Collapsible에서 보이지 않음. 첫 수정은 채움 위 글자가 강제 색의 `Canvas` 배경판에 덮여 검은 상자로 보였고, `forced-color-adjust: none`과 자손 `HighlightText`로 고쳤다 |
| 검증 (로컬) | 단위 873/873, a11y·브라우저 359 통과·1 skip, 문서 E2E 86건 중 85건 통과·1건 시간 초과(아래), 강제 색 spec 17건 × 3회 51/51(그 전 16건 × 9회 144/144), 시각 회귀 170/170 두 번 연속(DEV-045 조건, 기존 159장 변화 없음), lint·typecheck·lint:tokens·check:contrast·size(css 14.35/20 KiB)·check:api·check:secrets·check:changesets·lighthouse(p75 1,750ms, 전송 CSS 19.1KB) 통과. 시간 초과 1건은 `screens.spec.ts`의 QA-003·QA-004 포커스 순서 시험(화면 전부를 Tab으로 걷는 시험)으로, 첫 전체 실행은 통과했고 두 번째 실행에서 기본 30초를 넘었다. 단독·직렬 재실행은 6/6 통과(23.6~26.4초)이고, CSS만 main으로 되돌린 빌드에서도 22.5~24.9초였다. 이 변경 전부터 시간 한도에 가까운 시험이라 이 CR에서는 손대지 않았다 |
| 검증 (CI) | PR #85 head `add634b`: visual regression 170/170, verify(node 20·22) 통과. LCP p75 node 20 1,534ms · node 22 1,487ms. 문서 E2E는 CI에 없다(DEV-063). CR-071 closed |

### CR-072 문서 E2E를 CI 잡으로 (2026-10-24)

| 범위 | 결과 |
| --- | --- |
| CI·스크립트 | `.github/workflows/ci.yml` `docs e2e (playwright)` 잡(JOB-CI-005), 루트 `package.json` `test:e2e`, `apps/docs/playwright.config.ts`(`forbidOnly`, `trace: retain-on-failure`), `apps/docs/e2e/screens.spec.ts`(QA-003·QA-004 포커스 순서 시험 한도 90초) |
| FR 매핑 | NFR-003(강제 색 지표 측정), FR-DOC-001~007·화면 QA 검사 → JOB-CI-005 |
| 편차 | DEV-048·DEV-063 closed |
| 검증 (로컬) | `CI=1 pnpm test:e2e` 86/86 두 번 연속, lint·typecheck 통과 |
| 검증 (CI) | PR #87 head `3b4ea34`: docs e2e 86/86(첫 실행), verify(node 20·22)·visual regression 통과. CR-072 closed |

### CR-073 컴포넌트 페이지 미리보기의 좁은 폭 잘림 (2026-10-24)

| 범위 | 결과 |
| --- | --- |
| 문서 사이트 | `apps/docs/src/styles/catalog.css`(`.docs-stage > .docs-preview { min-width: 0 }`) |
| 시험 | `apps/docs/e2e/catalog.spec.ts` CR-073 1건(320px에서 67개 미리보기가 스테이지 안, Table 스크롤러 스크롤 가능·`tabindex=0`). 수정 전 빌드에서 실패, 수정 후 통과 |
| 검증 (CI) | PR #88 head `2cfcf0c`: verify(node 20·22)·docs e2e·visual regression 통과. CR-073 closed, DEV-064 closed |

### CR-074 오른쪽→왼쪽(RTL) 문서 (2026-10-24)

| 범위 | 결과 |
| --- | --- |
| 요구사항 | SRS v1.24 §34 FR-CSS-006(Should) 신설. PRD v0.17, RTM v0.18, 용어집 v0.8(읽기 방향) |
| css | `components.css`(Switch 손잡이 `--cdt-switch-thumb-travel`, 모바일 내비게이션 `--cdt-shell-enter-shift`, 코드 블록·키 캡 `ltr isolate`), `controls.css`(토스트 퇴장 `--cdt-toast-exit-shift`, 단축키 `direction: ltr`), `agent.css`(최신으로 버튼 물리 가운데 정렬, 도구 이름 `ltr isolate`), `utility.css`(건너뛰기 링크 논리 속성, `cdt-mono` `ltr isolate`) |
| react | `src/direction.tsx`(`DirectionProvider`·`useDirection` 재수출, `"use client"` 진입점), `src/index.ts`, `tsup.config.ts`, `src/date-picker.tsx`(`useDirection()`을 DayPicker `dir`로), `package.json`(`@radix-ui/react-direction@1.1.4`, lockfile에 이미 있던 단일 버전), `etc/react.api.md` |
| 문서 사이트 | `apps/docs/src/getting-started.tsx` 08 Right-to-left 단계(Build order는 09), `packages/react/README.md`·`packages/css/README.md` RTL 안내 |
| 시험 | `direction.test.tsx` 4건(공급자 없음 `ltr`, 공급자 아래 Tabs·RadioGroup·ToggleGroup `rtl`, 세 탭에서 ArrowLeft 다음·ArrowRight 이전, DatePicker 달력 `rtl`). `component-css.browser.test.tsx` 2건(Switch 손잡이 LTR·RTL 부호 반대, 코드 블록·키 캡·`cdt-mono`·도구 이름 `ltr isolate`이고 둘레 블록은 `rtl`). `guides.spec.ts` Getting Started RTL 단계 |
| changeset | **rtl-direction-provider.md**(react minor), **rtl-mirroring.md**(css patch) |
| 검증 (로컬) | build, typecheck, test 877/877, lint, lint:tokens, size(Button 1.33 KiB, index.css 14.51 KiB), check:api, check:changesets, test:a11y 361 통과(1 skip) |
| 검증 (CI) | PR #88 head `2cfcf0c`: verify(node 20·22)·docs e2e·visual regression 통과. CR-074 closed |

### CR-075 1.0 안정화 기준 (2026-10-24)

| 범위 | 결과 |
| --- | --- |
| 요구사항 | SRS v1.25 §35 FR-DX-006(Should) 신설, §14 OD-005 ~ OD-008 open. PRD v0.18, RTM v0.19, 용어집 v0.9(공개 계약) |
| 전달 | 로드맵 v0.5 REL-005, 검증 계획 v0.15 §1.0 준비도 표, API 계약 v0.15 §6.5 |
| 편차 | DEV-065 open(NFR-005 매트릭스 CI 미실행). 기준 정의 중 문서와 CI를 대조해 발견했다 |
| 코드 | 없음. 1.0 발행 없음 |

### CR-076 OD-005 ~ OD-008 종결, WP-041·WP-042 (2026-10-24)

| 범위 | 결과 |
| --- | --- |
| 결정 | 사용자가 OD-005 ~ OD-008을 제안대로 정했다. SRS v1.26 §14.1·§36: 소비자 한 곳 4주 재정의 0건, 같은 이름의 시각 변경은 minor(`Visual change:` + 기준 이미지), 기본 단위 6종을 1.0 범위로(FR-CMP-017 신설, WP-044), 1.0부터 `fixed` |
| WP-041 | `scripts/public-surface.mjs`(추출·렌더·구역별 차이), `scripts/check-api.mjs`(기준 **public-surface.txt** 대조·`--update` 갱신), `etc/public-surface.txt`(675줄: 세 패키지 entry point·CLI, 세 스타일시트의 클래스·`data-*`·레이어 순서), `scripts/package-exports.test.mjs`(tokens·react 대상 파일 존재). 시험 `public-surface.test.mjs` 7건. dist 변이(`cdt-badge__dismiss` → `cdt-badge__close`)에서 `check:api` 실패 확인 |
| WP-042 | `.github/workflows/ci.yml` consumers(JOB-CI-006)·cross-browser(JOB-CI-007) 잡, 루트 `check:consumer`·`test:cross`, `apps/docs/playwright.cross.config.ts`, `apps/docs/e2e-cross/engines.spec.ts` 4건, `scripts/check-consumer.mjs` 정정(DEV-067) |
| 검증 (로컬) | `check:api` 통과, scripts 시험 27/27, consumer 3/3(React 18.3.1·19.2.8·Next 16.3.1), `test:cross --project chromium` 4/4. Firefox·WebKit은 이 환경에 브라우저가 없어 CI 첫 실행으로 확인한다 |
| 편차 | DEV-065 closed, DEV-067 closed |
| 검증 (CI) | PR #91 head `d2ce28a`: consumers(React 18·19·Next) 통과, cross-browser Firefox·WebKit 8/8 통과(첫 실행), verify(node 20·22)·docs e2e·visual regression 통과 |

### WP-044 레이아웃·타이포그래피·구획 기본 컴포넌트 (2026-10-24)

| 범위 | 결과 |
| --- | --- |
| react | `layout.tsx`(Separator: 네이티브 `<hr>`, Stack, Grid — hook 없음), `typography.tsx`(Heading: `level`과 `size` 분리, Text), `accordion.tsx`(Radix Accordion 1.2.20, `"use client"`, Trigger를 heading(`level`, 기본 3) 안에 둔다), `index.ts`, `tsup.config.ts`, `package.json` |
| css | `primitives.css`(cdt.component): Stack·Grid gap 1~8, Stack 방향·정렬·줄바꿈, Grid 열 1~6(md 미만 한 열), Heading 크기 4종(page 토큰 재사용), Text 크기 7·톤 4·굵기 2, Accordion. 모든 값이 토큰이다. 강제 색에서 구분선은 `CanvasText` |
| 문서 사이트 | 카탈로그 family Layout(Stack·Grid·Separator)·Typography(Heading·Text), Interaction에 Accordion. 미리보기 6종, 지침 6종(`component-guidance.json`). 공개 컴포넌트 73개 |
| 시험 | `primitives.test.tsx` 34건(공통 계약 6, 동작 10). a11y 시나리오 7(Accordion 키보드·열린 상태 포함). 클래스 계약에서 `cdt-mono`가 이제 컴포넌트가 내는 클래스라 소비자 전용 목록에서 뺐다. 시각 기준 12장 추가, 카탈로그 회색조 전체 기준 1장은 타일 6개가 늘어 의도적으로 갱신했다 |
| 표면 | `etc/public-surface.txt` 추가만(삭제 0), react API 리포트 추가만 |
| 검증 (로컬) | build, typecheck, test 922/922, lint, lint:tokens, size(Button 1.33 KiB, index.css 15.30 KiB), check:api, check:changesets, test:a11y 387(1 skip), docs e2e 87/87, cross Chromium 4/4, visual 182/182 |
| changeset | **layout-type-accordion.md**(react·css minor) |
| CI 정정 | PR #92 첫 CI에서 cross-browser Firefox의 Dialog 시험이 첫 클릭 뒤 대화상자가 열리지 않아 실패했다(PR #91에서는 통과). 로컬 Chromium은 버튼 재마운트가 없고(5/5) Firefox는 이 환경에 없으며, 실패 아티팩트 호스트는 네트워크 정책으로 막혀 trace를 읽지 못했다. 시험의 대상은 Escape·포커스 복귀이므로 여는 단계만 열릴 때까지 클릭을 반복(`toPass`)하게 했다. Escape·포커스 복귀 단정은 그대로다 |

### CR-077 WP-043 1단계: 재정의 판정과 컴포넌트 결함 수정 (2026-10-25)

| 범위 | 결과 |
| --- | --- |
| 지시 | "WP-043 실사용 검증 진행해" (2026-10-24) |
| 판정 | agent-ai-platform 재정의 13규칙(DS-PILOT-23 목록): 앱 고유 7(`.cdt-btn` 배치), 컴포넌트 결함 6 → 결함 셋. §5.2 |
| 패키지 | `packages/react/src/agent.tsx`(`MessageRole`에 `participant`), `labels.ts`(`MessageLabels.participant` 기본 `Participant`), `packages/css/src/agent.css`(`assistant`·`system` 본문 `flex: 1 1 auto`, `participant` 시작 쪽 말풍선 `surface.raised`+`border.default`), `components.css`(`.cdt-app-shell__main:focus-visible` 링·외곽선 없음) |
| 검출 | `scripts/public-surface.mjs` `cliArguments`, `scripts/check-api.mjs`(각 bin을 `--cdt-surface-probe`로 실행해 사용법 줄을 읽는다), `etc/public-surface.txt` `bin arguments` 8줄과 `cdt-message--assistant`·`--participant` |
| 시험 | `component-css.browser.test.tsx` CR-077 2건(고친 CSS를 되돌리면 둘 다 실패, 다시 넣으면 통과), `agent.test.tsx` participant, `bundle.test.ts`(`outline: none` 규칙은 main 하나), `public-surface.test.mjs` `cliArguments`. dist 사용법에서 `--watch`를 지운 변이 → `SURFACE-DRIFT` `- conductor-build-tokens --watch` |
| 시각 | Message 두 테마 기준 이미지 갱신(참여자 말풍선 추가). 처음 그린 말풍선은 `surface.raised` 채움만이라 두 테마 모두 바탕과 구별되지 않았다 — 테두리를 더했다 |
| 검증 (로컬) | build, typecheck, test 923/923, lint, lint:tokens, check:contrast, size(Button 1.33KiB, index.css 15.31KiB), check:api, test:a11y 389/389(+1 skip), 문서 E2E 87/87, 시각 회귀 182/182 |
| 검증 (CI) | PR #94 head `0df9e55`: verify(node 20·22)·docs e2e·visual regression·consumers(React 18·19·Next)·cross-browser(Firefox·WebKit) 통과 |
| 준비도 | AC-1 ⑦ 충족, AC-4 FR 상태 충족(FR-DX-006 제외), AC-6 충족(0.17.0). AC-5는 후보 적용 뒤 4주 |

### CR-078 ContextMenu·Slider·Tree, 원장 제약 정리, 운영 안내 (2026-10-25)

| 범위 | 결과 |
| --- | --- |
| 지시 | "너의 권장 조건대로 진행하도록하고, 다양한 브라우저 검증까진 할필요없다 다만 상용 서비스 전에 알아야 할 위험 중 6번 7번을 우선 진행한다" + 질의 응답(ContextMenu·Slider·Tree, "추가만이면 기간 유지") |
| 정정 | 필터 칩은 FR-CMP-010에 이미 있어 새로 만들지 않았다. 처음 만든 `FilterChips`는 기존 `cdt-filter-chip` 클래스와도 충돌해 지웠다 |
| 패키지 | `context-menu.tsx`, `slider.tsx`, `tree.tsx`, `labels.ts`(`SliderLabels`), `index.ts`, `tsup.config.ts`, `packages/css/src/extensions.css`(index·component 번들), 의존성 `@radix-ui/react-context-menu@2.3.7`·`@radix-ui/react-slider@1.4.7`·`@headless-tree/core@1.7.0`. 처음 넣은 `@headless-tree/react`는 import하지 않아 뺐다 |
| 시험 | `extensions.test.tsx` 12건(Tree 공통 계약 4 포함), a11y 시나리오 7(ContextMenu 기본·열림, Slider 기본·범위·비활성, Tree 기본·열림)과 키보드 경로 3(Shift+F10, ArrowRight, →·↓·Enter), 시각 기준 8장(세 컴포넌트 두 테마 + ContextMenu 열림 두 테마)과 흑백 카탈로그 갱신 |
| 문서 사이트 | 카탈로그 family(Overlays·Forms·Interaction)와 루트 클래스, 미리보기, 지침 3종 |
| 검증 (로컬) | build, typecheck, test 936/936, lint, lint:tokens(0 위반), check:contrast, size(Button 1.33KiB, index.css 15.72KiB), check:api(차이는 `+`뿐: 클래스 24줄, **react.api.md** 62줄), check:changesets, test:a11y 409/409(+1 skip), 문서 E2E 87/87, 시각 회귀 190/190, `pnpm audit --audit-level high` 통과(prod moderate 1건은 기존 docs의 postcss) |
| 원장 정리 | §5의 해소된 제약 3줄(시각 회귀 게이트, 소비자 스모크 CI, 필터/칩)을 해소됨으로 고치고, 새 제약 3줄(Tree 타이프어헤드 없음, Slider와 Field, 실사용 없는 1.0 편입)을 더했다. DEV-049 재확인 |
| 운영 안내 | `SECURITY.md`(지원 버전, 비공개 신고 경로, `npm audit signatures`), README "Using Conductor in production"(정확한 버전 고정, 업그레이드 화면 비교) |
| CI | PR #97 head `4fba5a4`: verify(node 20·22), docs e2e, visual regression, consumers(React 18·19·Next), cross-browser(Firefox·WebKit) 모두 통과. CR-078 closed. 병합 `27787df`, Version packages #98 `640570c`, release run 152 성공, npm css·react 0.19.0 |
| 시험 보강 | 문서만 바꾼 `419e041`에서 docs e2e의 forced-colors Select 강조 시험이 한 번 실패했다(배경은 Highlight, 글자는 흰색). 같은 코드의 `4fba5a4`와 로컬 반복(강조 시험 4종 × 25회, Select 25/25)에서는 통과했다. 시험이 배경과 글자색을 따로 두 번 읽어서, 그 사이에 강조가 다른 옵션으로 옮겨 가면 두 값이 다른 노드에서 나온다. 한 번에 세 값을 같은 노드에서 읽고 그 묶음을 poll하도록 고쳤다(`apps/docs/e2e/forced-colors.spec.ts`). forced-colors 시험 17건 × 10회 170/170 통과. 컴포넌트 CSS는 바꾸지 않았다 |

### CR-079 PR 조사 공백 보강 (2026-10-29)

| 범위 | 결과 |
| --- | --- |
| 지시 | "2026-10-29 기준 최근 디자인 시스템에 업데이트가 있었다 그걸 기준으로 다시 분석해" → "그래서 부족한 부분이 확인된게 있다면 개선 진행해라" |
| 기준 | main `90a6382`(css·react 0.19.0, tokens 0.14.0). 재분석은 PR 조사 시제품(외부, 합성 데이터)에서 했다. 공개 기록에는 일반화된 계약과 합성 데이터만 남긴다 |
| 패키지 | `command.tsx`(조합 중 Enter를 `preventDownshiftDefault`로 막는다. 두 번째 줄은 `.cdt-command__text` 격자 안 `.cdt-command__description`), `workbench.tsx`(`fit` → `data-fit`), `relation.tsx`(`inferred` 상태·선, `layoutRelationNodes(nodes, options)` 초점 배치, `RelationLayoutOptions` export), `labels.ts`(`inferred`·`legendFocus`·`legendInferred`, 선택 키), `controls.css`, `workbench.css`(고정 오프셋, `fit="columns"`), `relation.css`(일점쇄선), `components.ts`(`workbench.stickyOffset` `0px`) |
| 문서 사이트 | `workbench-context.ts`(스냅숏 읽기·쓰기·검증, 해시 경로 확인), `workbench-example.tsx`(기록 항목 키로 복원, 두 프레임 뒤 스크롤·포커스), `relation-example.tsx`(추론 간선 하나, "Focus on #42" 토글), 지침 4종(항목 수 상한 3에 맞춰 문장을 합쳤다) |
| 시험 | `controls.test.tsx` 4건(IME 둘·조합 이벤트·두 번째 줄), `relation.test.tsx` 2건(추론 간선, 초점 배치·결정성·격자 대체), `workbench.test.tsx` 1건(`fit`), `component-css.browser.test.tsx` 2건(조상 오프셋 56px, 390px 표 맞춤), `scales.test.ts` 1건(토큰 기본값), `workbench-context.test.ts` 6건, `workspaces.spec.ts` 2건(뒤로 가기 복원, 추론·초점) |
| 발견과 수정 | 뒤로 가기 E2E가 전체 실행에서 한 번 실패했다(단독 실행은 통과). 떠나기 직전 스크롤이 예약한 프레임이 해시가 바뀐 뒤 실행돼, 다음 페이지의 빈 검색과 스크롤로 워크벤치 항목을 덮었다. 해시가 아직 워크벤치일 때만 저장하도록 고쳤고(`onPage`), 6 workers × 12회 12/12 통과. 지침의 `use` 항목이 4개라 카탈로그 빌드가 실패해 문장을 합쳤다. 문서 주석의 낱말 "any"가 선언 파일 `any` 검사에 걸려 고쳤다 |
| 공개 표면 | `check:api --update`: 클래스 `cdt-command__description`·`cdt-command__text`와 속성 `data-fit`(index·component 각 3줄), **react.api.md** 추가와 `layoutRelationNodes` 시그니처 1줄(선택 인자), **tokens.api.md** `stickyOffset` 1줄 |
| 시각 | 로컬에서 main `90a6382`와 이 브랜치를 같은 Chromium으로 찍은 시각 시험 188장이 픽셀 단위로 같다(카탈로그 미리보기 예제는 바꾸지 않았다). CI 기준 이미지와의 비교는 CI visual regression이 한다 |
| 검증 (로컬) | build, typecheck, lint, lint:tokens(0 위반), check:contrast, size(Button 1.33KiB, index.css 15.79KiB), check:secrets, check:changesets, check:api(위 공개 표면 줄), test 950/950(TZ=UTC. 컨테이너 기본 시간대 Asia/Seoul에서는 기존 DatePicker 시험 1건이 날짜 하루 차이로 실패하며 이 CR과 무관하다), test:a11y 411/411(+1 skip), 문서 E2E 89/89, 시각 시험 190/190(로컬 Chromium, main과 픽셀 동일 188장), 검증기 `--strict` OK |
| CI | PR #100 head `a150b63`: verify(node 20·22), docs e2e, visual regression(기준 이미지 변경 없음), consumers(React 18·19·Next), cross-browser(Firefox·WebKit) 모두 통과. CR-079 closed. 병합 `1350fc3`, Version packages #101 `10876da`, release run 156 성공, npm tokens·css·react 0.20.0 |

### CR-080 보안 권고·의존성 갱신, Tree 타이프어헤드, 시각 보강 4건, FileUpload (2026-11-18)

| 범위 | 결과 |
| --- | --- |
| 지시 | "agent-ai-platform은 그냥 두고 design-systemㄹ 개선하자" + 질의 응답(보안 권고 정리, CR-079 시각 개선 4건, 의존성 갱신과 Tree 타이프어헤드, FileUpload 모두; "지금 하고 기간 재시작") |
| 보안 | `pnpm audit` 15건(low 3, moderate 12) → 0건. vitest 3.2.7 → 4.1.12(`@vitest/browser-playwright`, `vitest/browser` import), typescript-eslint 8.73.0, overrides(brace-expansion 1.1.21·5.0.12, fast-uri 3.1.9, postcss 8.5.23, vite 6.4.6, esbuild 0.28.2, minimatch 11.0.9). esbuild·minimatch 갱신 전후 tokens·css·react dist가 바이트 단위로 같다 |
| 의존성 | Radix 18종 2026-10-12 묶음(공통 모듈 menu 2.2.1·focus-scope 1.3.1·popper 1.4.0·presence 1.1.11·roving-focus 1.2.1·collection 1.2.0 각 한 벌), `@headless-tree/core` 1.8.0, `react-day-picker` 10.0.2. downshift는 9.4.0 유지(9.5.0 배포 9일째). 갱신 뒤 시각 기준은 main과 같은 189/190(아래 DEV-068) |
| 코드 | `tree.tsx`(`findTypeaheadMatch`, `customTypeahead` 단축키), `relation.tsx`(`fitLabel`), `file-upload.tsx`(신규), `labels.ts`, `index.ts`, `tsup.config.ts`, tokens `components.ts`·`contrast-pairs.ts`, css `components.css`·`workbench.css`·`relation.css`·`extensions.css` |
| 시험 | `file-upload.test.tsx` 11건(공개 레지스트리 포함), `extensions.test.tsx` 타이프어헤드 4건, `relation.test.tsx` 라벨 1건, `component-css.browser.test.tsx` 3건(필드 배경 두 테마, 선택 행 레일 ltr·rtl, 셀 줄바꿈)과 포커스 링 검사의 FileUpload 면 처리, a11y 시나리오 3(FileUpload 기본·비활성·오류)과 키보드 경로(FileUpload 제거, Tree 타이프어헤드 단계) |
| 발견과 수정 | 비활성 FileUpload를 놓기 영역 전체 `opacity`로 흐리게 했더니 안내 글자가 axe 대비에 걸렸다. 면에만 Button 비활성 모양을 주고 안내 글자 색은 그대로 둔다. 면에 붙였던 `cdt-btn--tone-neutral`은 CSS 규칙이 없어 FR-CSS-004 시험이 잡았고 지웠다 |
| 문서 사이트 | 카탈로그 Forms family·루트 클래스·미리보기(Field 안, 파일 2개), 지침(FileUpload 신규, Tree 키보드에 글자 키) |
| 공개 표면 | `check:api --update`: 차이는 `+`뿐(FileUpload·`FileUploadProps`·`FileRejection`·`FileRejectionReason`·`FileUploadLabels`, 클래스 `cdt-file-upload*` index·component 각 11줄). 토큰 이름 변화 없음 |
| 검증 (로컬) | build, typecheck, test 963/963, lint, lint:tokens(0 위반), check:contrast(244쌍 0 실패), size(Button 1.33KiB, index.css 16.12KiB), check:api, check:changesets, check:secrets, `pnpm audit` 0건, test:a11y 422/422(+1 skip), 문서 E2E 89/89, 시각 회귀 191/192(CopyButton 라이트는 main에서도 같은 2% 차이 — DEV-068), 검증기 `--strict` OK |
| 1.0 | 기존 시각이 바뀌어 이 릴리스가 새 후보다. agent-ai-platform 적용 전까지 AC-5의 4주는 시작되지 않는다 |
| CI | PR #103 head `e7436b8`: verify(node 20·22), docs e2e, visual regression, consumers(React 18·19·Next), cross-browser(Firefox·WebKit) 모두 통과. CR-080·DEV-068 closed. 병합 `dadf95a`, Version packages #104 `ad4d9c2`, release run 160 성공, npm tokens·css·react 0.21.0 — 새 1.0 후보 |

### CR-082 1.0 발행 준비 (2026-11-23)

| 범위 | 결과 |
| --- | --- |
| 지시 | "2번 진행해" (개선 점검 2순위: 1.0 발행 준비) |
| 기준 | main `72a7a57`(tokens·css·react 0.21.0) |
| 코드 | `packages/react/src/deprecation.ts`(`warnDeprecated`, `resetDeprecationWarnings`. 공개 export 아님) |
| 시험 | `packages/react/src/testing/deprecation.test.ts` 5건: 개발 빌드에서 API마다 한 번 경고, production에서 침묵, 패키지 소스 전체의 `@deprecated` 짝 검사, 짝 없는 태그 보고(산문 속 단어는 제외), `index.ts`가 내보내지 않음. 변이 확인: `cx.ts`에 짝 없는 `@deprecated`를 넣자 `['cx.ts']`로 실패했다 |
| 발행 dist | `pnpm build` 전후 세 패키지 dist 83개 파일의 sha256이 같다. 경고 문구는 dist에 없다 |
| 리허설 | 인프라 운영 §6 8항. ① `fixed` + 세 패키지 major 초안: 모두 1.0.0, `check:changesets` 통과(`Migration:` 줄을 지운 변형은 거부) ② `fixed` + react만 minor: 세 패키지 0.22.0, tokens·css CHANGELOG에 빈 제목 → FR-DX-005 AC-3 정정. 둘 다 작업 트리에서 되돌렸다 |
| 검증 (로컬) | build, typecheck, lint, lint:tokens(0 위반), check:changesets, check:api(차이 없음), check:secrets, test 968/968(TZ=UTC), 검증기 `--strict` OK |
| 1.0 | 발행 패키지가 바뀌지 않아 실사용 기간(2026-11-19 ~ 12-17)은 이어진다 |
| CI · 병합 | PR #111 head `66170ef`: verify(node 20·22)·docs e2e·visual regression·consumers 통과. cross-browser는 WebKit 첫 페이지가 Suspense 대체 화면에서 멈춰 한 번 실패했다. 문서 사이트 빌드 102개 파일이 이 PR 유무와 관계없이 같아 PR 탓이 아니라고 PR에 적고 한 번 다시 돌려 통과했다. 병합 `8c74e7d` |
| 병합 뒤 (2026-11-24) | main CI·Deploy Docs 통과, Release run 165 실패(DEV-069). react `patch` changeset과 PR CI의 changeset 검사로 고친다. 이 patch로 생기는 Version packages PR(react 0.21.1)을 발행할지는 사용자가 정한다. 발행해도 공개 표면과 기준 이미지가 같아 실사용 기간은 이어진다 |
| 종료 (2026-11-24) | PR #112(`5e92f1f`): 새 changeset 검사 통과, verify(node 20)·docs e2e·visual regression·consumers·cross-browser 통과. verify(node 22)는 이 PR이 바꾸지 않은 a11y 브라우저 시험 1건(메뉴를 Escape로 닫은 뒤 메뉴가 1초 넘게 남음)이 실패한 채 사용자 지시로 병합됐다(`0c77df2`). Release run 166 통과, Version packages PR #113(react 0.21.1) 열림. Deploy Docs는 배포 단계의 아티팩트 메타데이터 조회 실패로 한 번 실패했고 다시 돌려 통과했다. 사용자 결정: #113은 1.0까지 열어 둔다(1.0 발행 PR의 major changeset이 그 PR을 세 패키지 1.0.0으로 바꾼다). WebKit 정지는 DEV-070으로 남긴다. DEV-069·CR-082 closed |

### CR-083 교차 브라우저 잡 타임아웃 (2026-11-25)

| 범위 | 결과 |
| --- | --- |
| 지시 | "timeout-minutes PR 진행해" |
| 기준 | main `f01785e` |
| 변경 | `.github/workflows/ci.yml` cross-browser 잡 `timeout-minutes: 10`(JOB-CI-007 작업 목록 값) |
| 근거 | main CI #329에서 브라우저 내려받기 18분 정지. 다시 돌리자 설치 1분 8초, 잡 2분 40초 |
| 남은 일 | DEV-071: 다른 잡의 목록 타임아웃을 잡 전체로 걸지, 목록 값을 고칠지 결정 |
| CI · 종료 | PR #115 CI 6잡 통과(cross-browser 1분 45초). 병합 `9827f09`(CI 완료 전, 사용자 지시). main CI는 #116 병합으로 취소, `bb8e75b`의 CI #338 통과. DEV-071은 CR-084로 닫혔다. CR-083 closed |
| 검증 (로컬) | actionlint 통과, 검증기 `--strict` OK |

### CR-084 모든 워크플로 잡의 타임아웃 (2026-11-25)

| 범위 | 결과 |
| --- | --- |
| 지시 | "DEV-071 권장안대로 진행해" |
| 기준 | main `9827f09` |
| 변경 | `ci.yml`: verify 20, docs-e2e 15, consumers 15, visual 10(cross-browser 10은 CR-083). `visual-baselines.yml` update 20. `release.yml` version 10, publish 15. `deploy-docs.yml` deploy 15(분) |
| 근거 시간 | 2026-11-19 ~ 11-25 실행: verify 4분 30초 ~ 5분, docs e2e 최대 8분 25초, consumers 약 2분, visual 3분 26초 ~ 4분, visual-baselines 6분 57초 ~ 7분 56초, publish 약 1분 30초(run 160), deploy-docs 약 3분 |
| 문서 | 비동기 작업 v0.16: §2 머리말에 타임아웃 열의 뜻, JOB-CI-003 3→10분, JOB-CI-005 10→15분, JOB-REL-001 5→15분 |
| CI · 종료 | PR #116 CI 6잡 통과(verify 4분 13초·4분 42초, docs e2e 3분 36초, visual 3분 37초, consumers 1분 48초, cross-browser 2분 31초). 병합 `bb8e75b`(CI 완료 전, 사용자 지시). main CI #338, Release run 169, Deploy Docs run 117 통과. publish·visual-baselines 상한은 다음 실행에서 처음 쓰인다. CR-084 closed |
| 검증 (로컬) | actionlint 통과(네 워크플로), 검증기 `--strict` OK |

### CR-085 DEV-070 정정: WebKit 첫 라우트 지연 (2026-11-25)

| 범위 | 결과 |
| --- | --- |
| 지시 | "DEV-070 조사 진행해" → "DEV-070 권장안대로 진행해" |
| 기준 | main `44bc724` |
| 조사 | PR #111 cross-browser trace 재분석(마지막 스냅숏에 `.docs-preview` 7개, 청크 도착 약 5.3초 뒤 렌더). 로컬 WebKit 2311: 시험 20회 반복 통과, 첫 로드 300회 + 부하 480회 멈춤 0회, 미리보기 0.43 ~ 0.85초, 스타일시트 `load` 삽입 후 약 60ms, fontconfig 캐시 비운 첫 로드 약 0.6초 |
| 변경 | `apps/docs/e2e-cross/engines.spec.ts` `openComponent`: 페이지의 첫 라우트만 15초 대기 |
| 검증 (로컬) | 교차 브라우저 스위트 WebKit·Chromium 8/8, lint, docs typecheck, 검증기 `--strict` OK |
| 1.0 | AC-4 open DEV는 승인 예외 DEV-049뿐이다 |
| CI · 종료 | PR #118 CI 6잡 통과(cross-browser 1분 30초). 병합 `8fec26e`. main CI #344, Release run 171, Deploy Docs run 119 통과. CR-085 closed |

### CR-086 audit 제외 해제와 메뉴 Escape 시험 (2026-11-25)

| 범위 | 결과 |
| --- | --- |
| 지시 | "권장 순서대로 진행해" (개선 점검 1·2순위) |
| 기준 | main `51fbf53` |
| 변경 | `package.json` `pnpm.auditConfig` 삭제, `SECURITY.md` 예외 문장, `a11y.browser.test.tsx` 두 메뉴 시험이 메뉴 안 포커스를 기다림, `.changeset/internal-a11y-menu-test.md`(react patch, 발행 코드 동일) |
| 검증 (로컬) | `pnpm audit --audit-level high` 0건(제외 없음). 수정 전 메뉴 Escape 시험 30회(부하 15회 포함) 모두 통과로 재현 실패. 수정 뒤 DEV-058 시험 3/3 |
| 1.0 | AC-4 open DEV 0건 |
| CI · 종료 | PR #120 CI 6잡 통과. 병합 `0249321`. main CI #351, Release run 173 통과. CR-086 closed |

### CR-087 워크플로 액션 최신 메이저 (2026-11-25)

| 범위 | 결과 |
| --- | --- |
| 지시 | "권장 순서대로 진행해" (개선 점검 3순위) |
| 변경 | `.github/workflows/*.yml`: checkout v4→v7, setup-node v4→v7, upload-artifact v4→v7, upload-pages-artifact v3→v5, configure-pages v5→v6, deploy-pages v4→v5, pnpm/action-setup v4→v6. changesets/action v1 유지 |
| 근거 | 각 최신 태그의 action.yml `runs.using: node24`(upload-pages-artifact는 composite, 내부 upload-artifact v7.0.0). setup-node v7 README: OIDC 신뢰 배포는 `NODE_AUTH_TOKEN` 제거의 영향을 받지 않는다 |
| 검증 (로컬) | actionlint 통과, 문서 사이트 dist 점 파일 0개 |
| CI · 종료 | PR #120 CI 6잡 통과. 병합 `0249321` 뒤 main CI #351, Release run 173, Deploy Docs run 121 통과(upload-pages-artifact v5·deploy-pages v5 첫 실행, 첫 시도 통과). CR-087 closed |
| 남은 확인 | 다음 visual-baselines 실행, 다음 publish 실행, 이후 배포의 아티팩트 조회 |

### CR-088 저장소 Node 22·24, 소비자 Node 20 (2026-11-26)

| 범위 | 결과 |
| --- | --- |
| 지시 | "권장 순서대로 진행해"(개선 점검 4순위, 개발 도구 메이저) → Node 하한 질문에 "소비자는 Node 20 유지" |
| 기준 | main `b158447` |
| 변경 | `ci.yml` verify 매트릭스 Node 22·24, consumers 잡이 빌드 뒤 Node 20으로 바꿔 토큰 CLI와 `check:consumer` 실행. visual·release version·deploy-docs·visual-baselines Node 20 → 22. 루트 `engines.node` `>=22.12.0`, README 개발·패키지 Node 구분 |
| 검증 (로컬, Node 20.20.2) | Node 22로 빌드한 뒤 `pnpm lint:tokens`(128개 파일, 위반 0), `pnpm check:contrast`(244쌍 실패 0), `pnpm check:consumer` vite18·vite19·next19 설치·typecheck·빌드·브라우저 구동 모두 통과(1분 4초). pnpm이 루트 `engines` 불일치 경고를 한 줄 낸다(실패 아님) |
| 검증 (로컬, Node 24.22.3) | `pnpm build`, `typecheck`, `test`(58개 파일 968건), `check:api`, `test:a11y`(422건 통과·1건 skip), `size`(Button 1.33 KiB, CSS 16.12 KiB) 통과 |
| 검증 (로컬) | actionlint 통과, 검증기 `--strict` OK |
| CI · 종료 | PR #122 CI 6잡 통과(verify node 22·24, consumers 잡의 Node v20.20.2 단계 포함). 병합 `0c87869` 뒤 main CI #357, Release #175, Deploy Docs #123 통과. CR-088 closed |
| 남은 일 | Node 22가 필요한 도구(vitest 5, tsup 9, changesets 3, jsdom 31, size-limit 14)와 나머지 도구는 CR-089가 하나씩 올린다 |

### CR-089 개발 도구 최신 메이저 (2026-11-27)

| 범위 | 결과 |
| --- | --- |
| 지시 | "권장 순서대로 진행해" (개선 점검 4순위) |
| 기준 | main `0c87869` |
| PR 1 · eslint 10 | eslint 10.15.0, @eslint/js 10.0.1, globals 17.14.0, typescript-eslint 8.74.0. 검사 파일 229개(9.39.4와 같음), 지적 0건, `pnpm audit --audit-level high` 0건. lockfile 변경은 eslint 계열 트리뿐이다 |
| PR 2 · vite 8 | 문서 사이트 vite 6.4.6 → 8.4.0, @vitejs/plugin-react 4.7.0 → 6.3.0, lightningcss 1.33.0(devDependency). vitest 4.1.12도 같은 vite 8.4.0을 쓴다(peer `^6 \|\| ^7 \|\| ^8`). 발행 세 패키지 `dist` 83개 파일 sha256 동일. 문서 `dist` 파일 구성 동일, 1,457,382 → 1,450,178바이트. Lightning CSS가 `:dir(rtl)` 8개를 `:lang()` 목록으로 바꿔 RTL 미러링 시험이 WebKit에서 실패했다(DEV-072). `vite.config.ts`에 `css.lightningcss.exclude: Features.DirSelector`를 두어 `:dir()` 8개가 남고 시험이 통과한다. 남은 CSS 차이는 공백·`translate`→`translateX`·불필요한 `-moz-`/`-webkit-` 접두사 제거·같은 선언 규칙 병합(선택자 28개 동일)이고, `@layer` 첫 등장 순서는 세 파일 모두 같다. 로컬: typecheck, test 968, check:api, test:a11y 422(1 skip), size, lighthouse(LCP p75 1650ms), docs e2e 89, 교차 브라우저 WebKit 4/4, lint, audit 0 |
| PR 3 · vitest 5 | vitest 4.1.12 → 5.1.2, @vitest/browser-playwright 4.1.12 → 5.1.2(루트·css 패키지). Vitest 5는 상위 디렉터리에서 설정 파일을 찾지 않아 react 패키지의 `prebuild`(`vitest run --project react …`)가 "No projects matched the filter"로 실패했다. react의 `prebuild`·`test` 스크립트에 css 패키지처럼 `--config ../../vitest.config.ts`를 붙였다. 다른 기본값 변경(`clearMocks` 기본 켬, await 없는 비동기 단언 실패, inline 프로젝트의 루트 설정 상속, `expect.poll` 시간 초과 실패)에 걸리는 시험은 없었다. 발행 `dist` 83개 파일 sha256 동일. css·react `package.json`이 바뀌어 내부 patch changeset(`internal-vitest-5`)을 둔다. 로컬: build, typecheck, test 968, check:api, test:a11y 422(1 skip), size, lint, check:changesets |
| PR 4 · 개발 도구 patch·minor (2026-12-16) | eslint 10.17.0, typescript-eslint 8.76.0, globals 17.15.0, lighthouse 13.8.0, @microsoft/api-extractor 7.61.0, vite 8.4.4, @vitejs/plugin-react 6.3.1, @testing-library/react 16.3.3. 로컬: build, typecheck, test 968, check:api(api-extractor 7.61 보고서 동일), test:a11y 422(1 skip), lint, size, lighthouse(LCP p75 1595ms), docs e2e 89, 교차 브라우저 WebKit 4/4, `pnpm audit --audit-level low` 0건. 발행 `dist` 83개 파일 sha256 동일 |
| PR 5 · jsdom 31, size-limit 14 (2026-12-21) | 기준 main `b46f2b0`. jsdom ^31.3.0(react·docs), size-limit·@size-limit/esbuild·@size-limit/file 14.3.0(루트). lockfile 189줄 추가·531줄 삭제(size-limit 14의 의존성 정리). 검증(로컬, Node 22.24.0): build 뒤 세 패키지 `dist` 83개 파일이 갱신 전과 같다. typecheck, lint, lint:deps, check:api, test 968, test:a11y 422(1 skip), lint:tokens, check:contrast, size 통과. size-limit 11과 14가 같은 dist에서 Button 1366 B·index.css 16506 B로 같다. `Dockerfile.visual` 이미지(playwright v1.61.1-noble) Node는 v24.17.0 |
| tsup 9 (2026-12-21) | 사용자 결정 "Add tsup 9"로 PR 5에 더한다. tsup ^9.0.0(tokens·react). 로컬 빌드: JS 동일, `.d.ts` 32개에서 inline `type` export가 별도 `export type { … }` 문으로 나뉜다(다른 줄 0). 검증(로컬, Node 22.24.0): typecheck, lint, lint:deps, check:api, test 968, test:a11y 422(1 skip), lint:tokens, check:contrast, size, `check:consumer`(vite18·vite19·next19·vite8 tarball 설치·typecheck·빌드 통과) |
| PR 5 CI · 1.0.1 발행 (2026-12-21) | PR #140 CI 6잡 통과(head `3576f6b`), 병합 `6088336`(사용자 지시 "140 병합"). main CI #413, Release #195(version 잡이 Version packages #141을 열었다), Deploy Docs #142 통과. #141(head `c6f6026`, bot PR이라 check run 없음)은 세 패키지를 1.0.0 → 1.0.1로 올리고 두 changeset을 CHANGELOG로 옮겼다. 사용자 지시("Merge and publish 1.0.1")로 병합 `0b709fc`, main CI #415, Release #196, Deploy Docs #143 통과. Release #197(workflow_dispatch, run 50927608960, main `0b709fc`, 2026-12-21T23:41Z) publish 잡 `node: v22.24.0` 통과: npm `latest` tokens·css·react 1.0.1, 세 버전 SLSA provenance, annotated 태그 `@conductor-by-89soone/{tokens,css,react}@1.0.1` → `0b709fc`(origin). 받은 tarball의 `dist`는 main `0b709fc`의 로컬 빌드와 파일 단위로 같다. `fixed` 확인: tokens·react patch changeset만으로 세 패키지가 함께 1.0.1이 되었고, css CHANGELOG `## 1.0.1`은 `Updated dependencies` 줄뿐이다 |
| PR 6 · TypeScript 6.0 (2026-12-22) | 기준 main `46a2ec1`. typescript ~6.0.3. `tsconfig.base.json`: `baseUrl` 제거, `types: ["node"]`. `packages/react/tsconfig.json`: `noUncheckedSideEffectImports: false`. TS 7.1.2 시험(되돌림): tsup 9 빌드 실패(`parseJsonConfigFileContent is not a function`), typescript-eslint "does not support TS 7.0", typecheck `TS5102 baseUrl`. 검증(로컬, Node 22.24.0, TS 6.0.3): build 뒤 `dist`가 npm 1.0.1 tarball과 같다(세 패키지 diff 0). typecheck, lint, lint:deps, check:api, test 968, test:a11y 422(1 skip), lint:tokens, check:contrast, size, check:consumer(4개) 통과. typescript peer 경고 0 |
| PR 6 CI · 1.0.2 발행 (2026-12-22) | PR #143 CI 6잡 통과(head `96ea9cb`), 병합 `7430153`(사용자 지시 "143 병합"). main CI #419, Release #199(version 잡이 Version packages #144를 열었다), Deploy Docs #145 통과. #144(head `544b2ab`, bot PR이라 check run 없음)는 세 패키지를 1.0.1 → 1.0.2로 올리고 changeset **internal-typescript-6**을 CHANGELOG로 옮겼다. 사용자 지시("Merge and publish 1.0.2")로 병합 `6998e04`, main CI #421, Release #200, Deploy Docs #146 통과. Release #201(workflow_dispatch, run 50949141237, main `6998e04`, 2026-12-22T01:55Z) publish 잡 통과: npm `latest` tokens·css·react 1.0.2, 세 버전 SLSA provenance, annotated 태그 `@conductor-by-89soone/{tokens,css,react}@1.0.2` → `6998e04`(origin). 받은 1.0.2 tarball의 `dist`는 1.0.1과 파일 단위로 같다(TypeScript 6 전환은 발행 산출물을 바꾸지 않았다) |
| PR 7 · Playwright 1.66.1 (2026-12-22) | 사용자 지시 "CR-089 Playwright 1.65 진행해", 버전은 질의 응답으로 1.66.1(최신, 2026-12-17)을 골랐다. 기준 main `839829c`. 루트 `playwright` 1.61.1 → 1.66.1, 문서 사이트 `@playwright/test` ^1.50.0 → ^1.66.1(lockfile 1.61.1 → 1.66.1), `Dockerfile.visual` `mcr.microsoft.com/playwright:v1.66.1-noble@sha256:6e51ecafc37cbc4a35e851b5610767561f89e7f0de7d2e91032b74a24f854199`(registry 인덱스 digest), `compose.visual.yml` 이미지 이름, CI·Visual baselines 잡 이름. 검증(로컬): build, test:a11y 422(1 skip), test:e2e 89, test:cross의 Firefox 4건 통과. WebKit 1.66.1 브라우저는 다운로드 호스트가 이 세션 네트워크에서 막혀 CI에서 본다. 시각 회귀 이미지는 이 세션의 Docker 빌드가 npm에 닿지 못해 로컬에서 만들지 못했다. 기준 이미지는 PR 브랜치에서 Visual baselines(JOB-CI-008)로 갱신한다 |
| PR 7 기준 이미지 (2026-12-22) | 기준 이미지: Visual baselines run 51004275533이 4장을 다시 썼다(커밋 `b7e721e`): CodeBlock·Tool의 dark·light. 코드 글자가 더 좁고 작게 그려진다(`<Button>Save</Button>` 약 175px → 125px, CodeBlock 높이 80 → 81, Tool 314 → 319). 글꼴 스택 `--cdt-font-mono`의 이름 붙은 글꼴이 이미지에 없어 `monospace`로 넘어가고, 문서 `lang="ko"`에서 fontconfig가 WenQuanYi Zen Hei Mono를 고른다(CDP `getPlatformFontsForNode`). 로컬 Docker에서는 1.61.1 이미지도 같은 좁은 글꼴을 그려 CI의 이전 렌더링을 재현하지 못했으므로 원인은 확정하지 못했다. 사용자 결정(2026-12-22): "Keep new baselines" — 시험 이미지 글꼴을 고정하지 않고 새 기준 이미지를 그대로 쓴다. 발행 패키지 변경 없음 |
| 남은 도구 | TypeScript 7(tsup 9의 컴파일러 API 사용과 typescript-eslint `<6.1.0`이 막는다, PR 6), Playwright 1.65(`Dockerfile.visual`·기준 이미지), @changesets/cli 3, @types/node. jsdom 31·size-limit 14·tsup 9는 PR 5(2026-12-21) |

### CR-090 보안 권고 정리: cross-spawn, react-router (2026-12-01)

| 범위 | 결과 |
| --- | --- |
| 계기 | CR-089 PR 3 검증 중 `pnpm audit --audit-level high`: critical 1(`cross-spawn` 7.0.6), high 2·moderate 1(`react-router` 7.18.2) |
| 기준 | main `1a3150d` |
| 변경 | `pnpm.overrides`: `cross-spawn@>=7.0.0 <7.1.0` → 7.1.2 추가, `react-router@>=7.12.0 <7.18.2` → 7.18.2를 `react-router@>=7.0.0 <7.18.5` → 7.18.7로. `apps/docs` `react-router-dom` `^7.0.0` → `^7.18.7` |
| CI · 종료 | PR #126 CI 6잡 통과. 병합 `1290010` 뒤 main CI #369, Release #179, Deploy Docs #127 통과. CR-090 closed |
| 검증 (로컬) | audit 0건, `cross-spawn`은 모두 7.1.2, `react-router` 7.18.7. build, typecheck, test 968, lighthouse(LCP p75 1636ms), docs e2e 89, lint, check:changesets, `changeset status`(cross-spawn 경로) 통과. 발행 `dist` 83개 파일 sha256 동일 |

### CR-091 Pages 배포 전 artifact 목록 대기 (2026-12-01)

| 범위 | 결과 |
| --- | --- |
| 계기 | DEV-073: Deploy Docs run 126 실패(`deploy-pages@v5`, "No artifacts named github-pages") |
| 변경 | `deploy-docs.yml`: 업로드 뒤 `actions/runs/{run_id}/artifacts?name=github-pages`를 2초 간격 최대 30회 확인하는 단계, 잡 권한 `actions: read` |
| 검증 (로컬) | actionlint 통과, run 126에 같은 조회 `total_count` 1 |
| CI · 종료 | Deploy Docs #127 통과: 대기 단계 "github-pages listed after 2 check(s)", 이어 `deploy-pages` "Found 2 artifact(s)". DEV-073·CR-091 closed |

### CR-092 publish 잡 Node 고정 22.24.0 (2026-12-15)

| 범위 | 결과 |
| --- | --- |
| 지시 | 사용자 결정(2026-12-15): publish 잡 Node 22.14.0 → 22.22.x, 이 변경만 담은 PR을 먼저. 이어 "22.24.0으로 바꾼 뒤 병합"(보안 릴리스 포함). 다음 0.x 발행에서 확인되면 tsup 9·jsdom 31·size-limit 14 |
| 기준 | main `ef3b9bd` |
| 변경 | `.github/workflows/release.yml` publish 잡 `node-version: 22.24.0`(처음 22.22.3), 주석에 OIDC 최소 조건과 올린 까닭 |
| 검증 (로컬) | actionlint 통과. npm 11.18.0 `engines`(`^20.17.0 \|\| >=22.9.0`)가 22.24.0을 포함한다. Node 22.24.0에서 `pnpm build`·`check:api` 통과 |
| CI | PR #128 CI 6잡 통과(22.24.0 커밋 `a3e4818`). 병합 `72d9cd7` 뒤 main CI #376, Release #181(version), Deploy Docs #129 통과 |
| 발행 확인 (2026-12-18) | Release #193(workflow_dispatch, run 50223013712, main `3bdc96c`, 2026-12-18T04:13Z) publish 잡: `node: v22.24.0`, npm 11.18.0, 모든 단계 통과. CR-092 closed |
| 남은 확인 (당시) | 1.0 발행의 publish 잡(PR CI는 이 잡을 돌리지 않는다). 사용자 결정(2026-12-15): 1.0 전에 0.21.1을 따로 발행하지 않는다 |

### CR-093 보안 권고 정리: ws, minimatch (2026-12-15)

| 범위 | 결과 |
| --- | --- |
| 지시 | 사용자 결정(2026-12-15): #128 다음 "ws 취약점 수정 PR" |
| 기준 | main `72d9cd7` |
| 변경 | `pnpm.overrides`: `ws@>=7.0.0 <7.5.14` → 7.5.15, `ws@>=8.0.0 <8.23.0` → 8.23.2 추가, `minimatch@>=7.0.0 <11.0.1` → 11.0.9를 `minimatch@>=7.0.0 <11.0.10` → 11.0.13으로 |
| 검증 (로컬) | `pnpm audit --audit-level low` 0건. build, typecheck, test 968, test:a11y 422(1 skip), lighthouse(LCP p75 1548ms, `ws` 경로), lint, size, `changeset status` 통과. 발행 `dist` 83개 파일 sha256 동일 |
| CI · 종료 | PR #129 CI 6잡 통과. 병합 `5be51a7` 뒤 main CI #379, Release #182, Deploy Docs #130 통과. CR-093 closed |

### CR-094 Lightning CSS 소비자의 `:dir()` 안내와 Vite 8 소비자 (2026-12-15)

| 범위 | 결과 |
| --- | --- |
| 지시 | 사용자 결정(2026-12-15): DEV-072 두 가지 모두, Vite 8 fixture는 README 설정 그대로 |
| 기준 | main `5be51a7` |
| 변경 | `packages/css/README.md` Lightning CSS 절과 `consumer-fixture: vite8` 블록, `scripts/check-consumer.mjs`(`readmeFixture`, `rtlMirroring`, vite8 소비자, 소비자별 포트·Vite 버전 표), `.changeset/css-readme-lightningcss-dir.md`(css patch) |
| 검증 (로컬, Node 20.20.2) | 빌드 뒤 `pnpm check:consumer`: vite18·vite19·next19·vite8 모두 설치·typecheck·빌드·브라우저 통과, `rtlMirroring` 넷 다 ltr `9px`·rtl `-9px`. Next 16.3.1 빌드도 `:dir()`을 유지한다 |
| 대조 (로컬) | README 블록에서 `exclude`를 지운 채 vite8만 다시 돌리면 `:dir(rtl) must mirror the switch thumb (ltr 9px, rtl 9px)`로 실패한다. 검사가 회귀를 잡는다 |
| CI · 종료 | PR #130 CI 6잡 통과, consumers 잡 Node v20.20.2에서 네 소비자 통과. 병합 `fc41dab` 뒤 main CI #382, Release #183, Deploy Docs #131 통과. CR-094·DEV-072 closed |

### CR-095 보안 권고 정리: semver (2026-12-16)

| 범위 | 결과 |
| --- | --- |
| 지시 | "권장 순서대로 진행" (개선 점검 1순위) |
| 기준 | main `d4cdfe9` |
| 변경 | `pnpm.overrides`: `semver@>=7.0.0 <7.8.6` → 7.8.6 |
| CI · 종료 | PR #133 CI 6잡 통과. 병합 `131784d` 뒤 main CI #391, Release #186, Deploy Docs #134 통과. CR-095 closed |
| 검증 (로컬) | `pnpm audit --audit-level low` 0건, `semver`는 모두 7.8.6. build, check:api(api-extractor 경로), test 968, `changeset status`·check:changesets(changesets 경로), lint, size 통과. 발행 `dist` 83개 파일 sha256 동일 |

### CR-096 RadioGroup 키보드 시험 경쟁 상태 (2026-12-16)

| 범위 | 결과 |
| --- | --- |
| 계기 | main CI #394(`2b7e1db`) verify(node 24): `RadioGroup has a complete keyboard path` 실패(`expected '30' to contain '90'`). 같은 run의 나머지 5잡과 Release #187, Deploy Docs #135는 통과 |
| 기준 | main `2b7e1db` |
| 변경 | `a11y-scenarios.tsx`: 단계 타입에 `release?`, RadioGroup 단계 `{ArrowDown>}`·`{/ArrowDown}`. `a11y.browser.test.tsx`: 확인 뒤 `finally`에서 `release` 전송. `.changeset/internal-a11y-radio-test.md`(react patch, 발행 코드 동일) |
| 검증 (로컬) | 원래 시험 부하 15회 모두 통과(재현 실패). 0ms 타이머를 50ms로 늦춘 임시 시험에서 원래 단계는 CI와 같은 오류로 실패, 새 단계는 통과. 수정 뒤 test:a11y 422(1 skip) 통과, RadioGroup 시험 부하 10/10, lint, typecheck |
| CI · 종료 | PR #135 CI 6잡 통과. 병합 `0bed6fe` 뒤 main CI #397, Release #188, Deploy Docs #136 통과(main 녹색 복귀). CR-096 closed |

### CR-097 Vitest 산출물 정리와 `.vitest/` 무시 (2026-12-17)

| 범위 | 결과 |
| --- | --- |
| 지시 | 사용자 지시(2026-12-17): CR-096 문서 정리 PR에서 `b592204`의 디버그 스크린숏 2장 삭제, `.gitignore` 필요 여부 확인, changeset은 저장소 규약대로 |
| 기준 | main `0bed6fe` |
| 변경 | `packages/react/.vitest/attachments/` PNG 2장 삭제. 루트 `.gitignore`에 `.vitest/`(Vitest 5 산출물 디렉터리 기본값). `.changeset/internal-remove-vitest-attachments.md`(react patch, 발행 파일 동일) |
| 검증 (로컬) | `git check-ignore`가 `packages/react/.vitest/*`를 `.gitignore:12`로 무시. build 통과, `npm pack --dry-run`(react) 71개 파일에 `.vitest`·PNG 없음. check:changesets 6개 0건 위반, `changeset status --since origin/main` react patch, check:secrets 0건, lint 통과 |
| CI · 종료 | PR #136 CI 6잡 통과(head `ae99085`). 병합 `4a3fe1d` 뒤 main CI #400, Release #189, Deploy Docs #137 통과. CR-097 closed |

### CR-098 FR-DX-006 AC-5 판정 기록 (2026-12-17)

| 범위 | 결과 |
| --- | --- |
| 지시 | 사용자 지시(2026-12-17): "판정 기록 요청" — 재정의 목록을 다시 확인해 AC-5 판정을 기록하는 문서 PR을 draft로, 같은 PR에서 CR-097 종료. 병합·1.0 발행 없음 |
| 기준 | design-system main `4a3fe1d`. agent-ai-platform `origin/main` `c323530`(2026-12-17 fetch) |
| 후보 버전 | npm `latest`는 tokens·css·react 모두 0.21.0(2026-11-19 발행). 기간 중 새 발행 없음. `packages/web/package.json`이 세 패키지를 `0.21.0`으로 고정 |
| 앱 변경 | `git log --since=2026-11-19 origin/main`은 PR #28 병합만 보인다. 이슈·PR API(`since=2026-11-19`)도 #28만 돌려준다. PR #28은 `packages/web/src`를 바꾸지 않았다(`git diff d4e8e04 c323530 -- packages/web/src` 0건) |
| 재정의 재수집 | `packages/web/src/styles/*.css`(app·layers·tokens) 중 `.cdt-` 선택자는 `app.css`의 `.cdt-btn`뿐이다: 593(`flex: 1`), 743(로그인 `width: 100%; margin-top: 12px`), 833–834(`flex: 1 1 auto`), 875·887–888·903–910(좁은 화면 `width: 100%`). DS-PILOT-23의 593, 767, 857–858, 899, 911–912, 927–934와 같은 선택자·선언이고, `56fa3e0`(#27 전)의 같은 줄과 대조했다. `.cdt-message`·`.thread-message--other`·`.cdt-app-shell__main` 규칙은 없다. `layers.css`는 레이어 순서 선언, `tokens.css`는 `--cdt-*`를 읽는 앱 별칭뿐이라 Conductor 값을 덮지 않는다 |
| 판정 | AC-5 충족. 남은 재정의는 모두 §5.2에서 앱 고유로 판정된 항목이다. 릴리스 검증 계획 1.0 준비도 AC-5 행 `충족` |
| 한계 | 기간 중 agent-ai-platform 커밋·이슈·PR 0건, design-system 이슈 0건. 앱을 이번에 다시 빌드하거나 화면을 찍지는 않았다(마지막 화면 비교는 2026-11-19 DS-PILOT-25) |
| CI · 종료 | PR #137 CI 6잡 통과(head `2f89399`). 병합 `0ba51d2` 뒤 main CI #403, Release #190, Deploy Docs #138 통과. CR-098 closed |

### CR-099 1.0.0 발행 PR (2026-12-18)

| 범위 | 결과 |
| --- | --- |
| 지시 | 사용자 지시(2026-12-18): "발행 PR 초안 요청" — 1.0 발행 PR을 draft로, 병합·npm 발행 없음 |
| 기준 | main `0ba51d2` |
| 변경 | `.changeset/config.json` `fixed: [[tokens, css, react]]`, `linked: []`. `.changeset/conductor-1-0-0.md`(세 패키지 major, 인프라 운영 §6 8항 초안 + Lightning CSS `:dir()` 안내 한 줄, Refs에 CR-099). `.changeset/README.md`의 그룹·마이그레이션 노트 설명 |
| 0.21.0 대조 (로컬) | `pnpm build` 뒤 세 패키지를 `npm pack`해 npm의 0.21.0 tarball과 비교했다. `dist` 파일은 모두 같다. 다른 파일은 css `README.md`(CR-094)와 세 `package.json`(workspace 표기, 필드 순서, css의 `vitest` 5.1.2, react의 test scripts)뿐이다. 런타임 `dependencies`·`peerDependencies` 값은 같다 |
| 리허설 (로컬, 되돌림) | `changeset status`: 세 패키지 major. `changeset version`: 세 패키지 0.21.0 → 1.0.0, 세 CHANGELOG에 `## 1.0.0`·`### Major Changes`와 `Migration:` 절이 렌더되고 대기 patch 항목이 함께 들어갔다. 커밋을 `git reset --hard`로 되돌려 작업 트리를 깨끗이 했다 |
| 게이트 (로컬) | check:changesets 7개 0건 위반, validator `--strict` OK |
| 발행 경로 | 이 PR 병합 → release `version` 잡이 Version packages PR #113을 1.0.0으로 갱신 → 그 PR 병합 → Release 수동 실행(`publish`, Node 22.24.0 첫 실행, CR-092) → npm 확인. 각 단계는 사용자 지시로만 |
| CI · 병합 | PR #138 CI 6잡 통과(head `a56996d`), 병합 `2014d85`. main CI #406, Release #191(version 잡이 #113을 1.0.0으로 갱신, head `51c2f73`), Deploy Docs #139 통과 |
| Version packages | #113(head `51c2f73`)은 bot이 만든 PR이라 check run이 없었다(github-actions 스위트 `action_required`). 바뀐 파일은 세 `package.json`(0.21.0 → 1.0.0)·세 CHANGELOG와 소비된 changeset 7개. 병합 `3bdc96c` 뒤 main CI #408, Release #192, Deploy Docs #140 통과. Release #192의 version 잡은 HEAD가 병합 커밋이라 버전 커밋 판별이 false였고, 범위 검사가 `excluding the range consumed by version commit 51c2f73`으로 소비된 범위를 뺐다. changesets/action은 `No changesets present`로 끝나 새 PR은 없다 |
| 발행 | Release #193(workflow_dispatch, run 50223013712, main `3bdc96c`) success. publish 잡 `node: v22.24.0`, npm 11.18.0. `check:changesets --require-empty`, audit high, check:secrets, build, check:api, 태그 스냅숏(세 패키지 모두 미게시), `changeset publish`(세 패키지 1.0.0), 로컬 태그 검증, 태그 push, 원격 태그 검증 통과 |
| npm 확인 | `npm view`: 세 패키지 `latest` 1.0.0(게시 뒤 2 ~ 3분). 세 버전 `dist.attestations.provenance` SLSA v1. tarball을 0.21.0과 비교: tokens·react·css `dist`·`types` 동일, `package.json`(버전, 내부 의존성 1.0.0, scripts)과 css `README.md`만 다르다. css tarball은 04:20Z까지 404였다가 받아졌다 |
| 태그 | `@conductor-by-89soone/tokens@1.0.0`, `css@1.0.0`, `react@1.0.0` annotated, 모두 `3bdc96c`, origin에 있다 |
| 종료 | CR-099·CR-092 closed, FR-DX-006 검증됨, WP-043 done |

