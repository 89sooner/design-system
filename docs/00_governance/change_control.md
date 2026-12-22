# 변경 관리 대장

## 1. 목적

이 문서는 Conductor Design System 문서 세트의 변경 요청(CR), 게이트 통과 기록, cascade 수행 기록을 남긴다. 기준선(`baseline`) 이후의 모든 범위·설계 변경은 여기서 시작한다. 이 문서는 기록 문서이며 범위 우선순위 사다리 밖에 있다.

## 2. 변경 절차

1. CR 등록(아래 표): 유형, 트리거, 영향 ID/문서를 적는다.
2. 영향 분석: 요구사항, 화면, API, 데이터, WP 중 어디까지 번지는지 확인한다.
3. cascade 갱신: `srs_final.md`부터 `docs/README.md`의 순서대로 갱신한다.
4. validator 실행 결과를 기록한다.
5. CR을 종료한다. 영향받은 WP는 원장에서 상태를 재설정한다.

## 3. 변경 요청(CR) 대장

| CR ID | 날짜 | 유형 | 트리거 | 요약 | 영향 ID | 영향 문서 | 상태 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CR-001 | 2026-07-10 | correction | 초기 scaffold | 문서 세트 생성 | - | 전체 | closed |
| CR-002 | 2026-07-10 | scope | 사용자 결정 (제품 정의 인터뷰) | 제품을 "Conductor Design System"으로 확정. 산출물 = `@conductor/tokens` + `@conductor/css` + `@conductor/react` + 정적 문서 사이트. 다크 기준 + 라이트 테마. 스타일 엔진은 Vanilla CSS + CSS 커스텀 프로퍼티. CSS 변수 접두사 `--cdt-` | F-TOK-\*, F-THM-\*, F-CSS-\*, F-CMP-\*, F-DOC-\*, F-A11Y-\*, F-DX-\*, F-QA-\*, FR 48개, OD-001~004, ADR-002 | `feature.md`, `prd.md`, `glossary.md`, `srs_final.md`, `requirements_screen_traceability_matrix.md` | closed |
| CR-003 | 2026-07-10 | design | 소스 저장소 실측 분석 (`agent-ai-platform/packages/web`) | 화면 ID 체계를 `W-###`(문서 사이트)로 확정. `D-###`/`A-###`는 이 제품에 존재하지 않음. 컴포넌트 ID `C-001`~`C-072`, 플로우 `FLOW-001`~`FLOW-006`, API/ENT/JOB/EVT/ADR/REL ID 레지스트리 고정 | W-001~W-050, C-001~C-072, FLOW-001~006, API-PKG/TOK/THM/CMP/DOC, ENT-TOK/THM/CMP/DOC, JOB-BUILD/CI/REL, ADR-001~010, REL-001~004 | `20_derived_ui_specs/*`, `30_technical_architecture/*`, `40_delivery/*` | closed |
| CR-004 | 2026-07-10 | design | 아키텍처 문서군의 제품 형태 불일치 | Conductor에는 서버 런타임·DB·큐·인증이 없다. `backend_architecture.md`는 빌드 파이프라인, `api_contracts.md`는 패키지 공개 API, `data_model.md`는 토큰/메타데이터 스키마, `async_events_jobs.md`는 CI 잡과 릴리스 파이프라인으로 재해석한다 | JOB-BUILD-001~004, JOB-CI-001~004, JOB-REL-001, ENT-TOK-001~003, ENT-THM-001, ENT-CMP-001, ENT-DOC-001 | `prd.md` §9, `srs_final.md` §10·§11, `30_technical_architecture/*` | closed |
| CR-005 | 2026-07-10 | scope | OD-001·OD-002·OD-004 종결 (사용자 결정) | 소스 팔레트 실측 결과 WCAG 2.1 AA 미달 5건 확인. **OD-001 = 최소 수정**: `focusRing` alpha 0.30→0.80, 신규 `border.control`(slate alpha 0.60) 교정. `text.faint`·`border.*` → `decorative`, `status.queued`·`status.neutralEnd` → `nonText` 분류로 값 보존. 신규 요구사항 **FR-THM-005** 추가. **OD-002 = REL-004로 이월**: FR-QA-004 상태를 `deferred`로. **OD-004 = 패키지에 포함**: FR-CMP-009 유지, WP-023 실행 | FR-THM-005(신규), FR-THM-004, FR-A11Y-004, FR-A11Y-001, FR-QA-004, FR-CMP-009, WP-007, WP-023, WP-026, REL-001, REL-004, OD-001, OD-002, OD-004 | `srs_final.md`(§4.1·§4.2·§9.2·§12.1·§13·§14), `prd.md`(§12·§12.1), `requirements_screen_traceability_matrix.md`, `conductor_design_system_tokens.md`, `conductor_implementation_roadmap.md`, `conductor_work_packages.md` | closed |

| CR-006 | 2026-07-10 | correction | `conductor_design_system_tokens.md` §8.5가 `srs_final.md` §12.1의 내부 모순을 발견 (baseline 이후 최초 CR) | §12.1이 `status.neutralEnd`(`#475569`)에 `usage: nonText`(3:1 요구)를 부여하면서 값을 보존하도록 지시했으나, 실측 대비율은 표면 6종에서 2.04 ~ 2.60으로 3:1을 만족하지 못한다. 두 지시가 동시에 성립하지 않아 `pnpm check:contrast`가 다크 테마에서 종료 코드 1을 반환하고 M-3·FR-A11Y-004 AC-1이 충족되지 않는다. **해소안 A 채택(사용자 결정)**: 값 `#475569`를 보존하고 `usage`를 `decorative`로 낮춘다. 근거는 (1) FR-THM-005 AC-5가 아이콘·텍스트 병기를 이미 강제해 WCAG 1.4.1이 충족되고, (2) 소스의 `.timeline-marker`가 표면색 링(`app.css:585`)으로 도형 경계를 만들어 점의 식별이 채움 대비에 의존하지 않으며, (3) `border.subtle`·`border.default`·`border.strong`에 적용한 WCAG 1.4.11 예외와 동일한 논리이기 때문이다. `status.queued`(`#64748b`)는 3.25 ~ 3.56으로 통과하므로 `nonText`를 유지한다 | FR-THM-005 AC-5, FR-A11Y-004, `srs_final.md` §12.1, CP-025 | `srs_final.md`(§9.2 FR-THM-005, §12.1), `conductor_design_system_tokens.md`(§8.2·§8.4·§8.5·§8.6), `conductor_work_packages.md`(WP-007), `conductor_release_validation_plan.md`, `conductor_implementation_traceability.md` | closed |

| CR-007 | 2026-07-10 | correction | 소스 저장소 컴포넌트 인벤토리 재분석 결과, `feature.md`의 후보 풀에 누락된 시각 패턴 3건 발견 | `feature.md`는 `SRC-AAP` 실측을 근거로 삼는데, 다음 3건을 후보로 등록하지 않았다: (1) `StatCard`(IncidentDashboardPage)와 `Meta`(ArtifactPage)가 사실상 동일한 "라벨 위 값" 통계 타일을 각 페이지에서 중복 정의, (2) `CircularProgress`·`LinearProgress`·`Gauge`(UsageCostPage) 세 개의 독립 미터 구현이 같은 "비율 → 색상 막대/링" 개념을 재구현, (3) `MaskedPayloadViewer`의 코드 뷰어 셸(파일명 툴바 + 복사 버튼 + 스크롤 `<pre>`). **FR을 추가하지 않는다.** (1)은 후보 `F-CMP-011`로 보류 등록, (2)는 FR-CMP-008의 `Meter`·`ProgressRing`이 이미 통합 해소함을 명시, (3)은 C-032 `CodeBlock`이 셸을 담당하고 마스킹 하이라이팅은 도메인 결합이므로 `F-X-010`으로 명시 제외 | F-CMP-011(신규 후보, 보류), F-X-010(신규 제외), FR-CMP-008(근거 보강) | `feature.md`(§2.4, §3, §4) | closed |

| CR-008 | 2026-07-10 | implementation | `DEV-001` (WP-002 구현 착수 시 발견) | FR-TOK-002 AC-2("semantic은 primitive만 참조")가 토큰 설계의 semantic → semantic 참조 4건과 충돌한다. 그중 `surface.2` → `{surface.subtle}`와 `border` → `{border.default}`는 FR-THM-001 AC-2가 명시적으로 **요구**하는 별칭이므로, AC-2를 문자 그대로 구현하면 두 Must FR을 동시에 만족할 수 없다. **분류: 문서 오류.** FR-TOK-002의 설계 의도는 §2.1 제목이 밝히듯 참조 *방향*의 제약("역방향 참조가 하나라도 존재하면 실패")이지 동일 계층 별칭 금지가 아니다. **해소**: AC-2를 "primitive 또는 다른 semantic 토큰만 참조한다. component 토큰 참조는 빌드 오류다"로, AC-3을 "semantic 또는 다른 component 토큰만 참조한다. 상위 계층 참조는 빌드 오류다"로 정정한다. 불변식은 "토큰은 자기 계층 또는 하위 계층만 참조한다"로 통일된다. 동일 계층 내 순환은 FR-TOK-003 AC-3의 순환 검출이 잡는다. 값·범위 변경 없음 | DEV-001, FR-TOK-002 AC-2·AC-3·AC-6(신규), FR-THM-001 AC-2, ENT-TOK-001 | `srs_final.md`(§9.1 FR-TOK-002), `conductor_design_system_tokens.md`(§2.1, §2.3), `conductor_data_model.md`(ENT-TOK-001 불변식 2·3·4), `conductor_work_packages.md`(WP-002 DoD) | closed |

| CR-009 | 2026-07-10 | implementation | `DEV-002` (WP-003/WP-004 완료 후 발견) | 토큰 빌드가 `packages/tokens/src/tokens.ts`와 `src/breakpoints.ts`를 생성하는데, WP-001의 CI 순서가 `typecheck`를 `build`보다 먼저 실행한다. 생성 파일을 지우고 `pnpm typecheck`를 돌려 종료 코드 2와 `TS2307: Cannot find module './tokens'`를 재현했다. **분류: 기술 제약.** 생성된 타입 표면은 생성 전에 검사할 수 없다. **해소**: (1) CI 순서를 `install → lint → lint:deps → build → typecheck → test`로 바꾼다. (2) 생성 파일을 `.gitignore`에 추가해 소스 트리에서 배제한다 — 커밋된 생성물은 토큰 소스와 어긋날 수 있고 FR-TOK-001의 "토큰 소스가 유일한 입력"을 무력화한다. (3) 루트 `typecheck` 스크립트가 `build`를 전제한다는 사실을 `AGENTS.md`·`CLAUDE.md`의 명령 표에 명시한다. 범위·요구사항 변경 없음 | DEV-002, FR-TOK-006, FR-DX-001 AC-2, FR-TOK-001, WP-001 | `.github/workflows/ci.yml`, `.gitignore`, `AGENTS.md`, `CLAUDE.md`, `conductor_work_packages.md`(WP-001 구현 범위), `conductor_infrastructure_operations.md` | closed |
| CR-010 | 2026-07-11 | implementation | `DEV-003` (WP-008 착수 시 발견) | WP-008의 검증 방법이 실행 불가능한 명령(`pnpm size`, WP-025 소유)과 무의미하게 통과하는 명령(`pnpm --filter @conductor/css test`, 스크립트 부재로 no-op exit 0)을 포함한다. WP-008 검증 방법을 `pnpm --filter @conductor/css build && pnpm --filter @conductor/css test`로 정정하고, NFR-001의 `@conductor/css` gzip 20KB 예산은 `packages/css/test/bundle.test.ts`가 실제 gzip 측정으로 단언하도록 한다. `pnpm size`(Button 단독 4KB + css 20KB, JOB-CI-004)의 구현은 WP-025에 그대로 남는다. `packages/css`에 `"test": "vitest run --project css"`를 추가해 필터 실행이 실제로 테스트를 돌리게 한다. 요구사항(SRS)은 변경하지 않는다 | WP-008, WP-025, FR-DX-003 AC-3, NFR-001 | `conductor_work_packages.md`, `conductor_implementation_traceability.md`, `packages/css/package.json` | closed |
| CR-011 | 2026-07-11 | implementation | `DEV-004` (WP-008 검증 중 발견) | CR-009가 추가한 CI의 "토큰 빌드 재현성" 단계가 깨끗한 체크아웃에서도 항상 실패한다. `pnpm install`이 `bin` 항목을 0755로 chmod하기 때문에 `git status --porcelain`이 토큰 빌드와 무관하게 3줄을 출력한다. 해당 단계를 `git -c core.fileMode=false status --porcelain --untracked-files=all`로 정정한다. 파일 모드 비트만 무시하며, CR-009가 의도한 두 검사(재빌드가 추적 파일을 바꾸지 않는다 / gitignore를 빠져나간 미추적 파일이 없다)는 그대로 유지된다 | WP-001, CR-009, FR-TOK-001 | `.github/workflows/ci.yml`, `conductor_implementation_traceability.md` | closed |
| CR-012 | 2026-07-11 | implementation | `DEV-005` (WP-009 완료 검증 시 발견) | WP-009의 검증 방법이 `pnpm --filter @conductor/css test`만 실행한다. CSS 테스트는 기존 `dist/`를 읽으므로 소스를 변경한 뒤 빌드하지 않아도 과거 산출물을 검사할 수 있다. 검증 방법을 `pnpm --filter @conductor/css build && pnpm --filter @conductor/css test`로 정정해 현재 소스에서 산출물을 만든 뒤 검사하도록 한다. 요구사항과 구현 범위는 변경하지 않는다 | DEV-005, WP-009, FR-CSS-003, FR-TOK-009 | `conductor_work_packages.md`, `conductor_implementation_traceability.md` | closed |
| CR-013 | 2026-07-11 | correction | `DEV-006` (WP-017 착수 시 발견) | 사용자 결정으로 C-062의 component token 네임스페이스를 `feedbackMeter.*`로 분리하고, 원본 진행 트랙을 semantic `surface.track`으로 추가했다. FR-TOK-005의 semantic `meter` 3개 그룹과 렌더링 슬롯이 분리되어 `TOK-GROUP-SIZE` 없이 빌드된다 | DEV-006, WP-017, C-062, FR-CMP-008, FR-TOK-005 | UI component/token specs, token source, CSS, React, delivery ledger | closed |
| CR-014 | 2026-07-12 | implementation | `DEV-007` (WP-026 standalone Chromium 검증) | `prefers-reduced-motion: reduce`가 true여도 Button의 계산된 transition이 0.14s인 결함을 확인했다. component transition alias가 토큰 빌드에서 리터럴로 완전 해석되고 `cdt.component`가 base의 직접 duration 규칙보다 우선했다. 컴포넌트 전환이 live `--cdt-motion-*`를 직접 읽도록 바꾸고, base 감소 모드 토큰 selector가 생성된 테마 selector보다 높은 명시도를 갖게 했다. 요구사항·토큰 값·공개 API 변경 없음 | DEV-007, FR-CSS-005 AC-1, WP-008, WP-026 | `packages/css/src/base.css`, `components.css`, CSS/Playwright 테스트, delivery ledger | closed |
| CR-015 | 2026-07-13 | implementation | `DEV-008` (WP-027 구현 검증) | 인프라 운영 문서 §6의 "버전 상승 PR 병합 → 릴리스 워크플로가 태그 생성 → 태그가 배포 잡 트리거" 순서는 GitHub Actions에서 성립하지 않는다. `GITHUB_TOKEN`이 push한 태그는 재귀 방지 정책으로 워크플로를 트리거하지 않는다. 수동 승인을 maintainer의 workflow_dispatch 또는 태그 push로 정의하고, 릴리스 태그 생성·push는 배포 잡이 게시 후 수행하도록 정정한다. 배포 명령도 `pnpm publish -r --provenance`에서 재실행이 안전한 `pnpm changeset publish`(+`NPM_CONFIG_PROVENANCE=true`)로 정정한다. 요구사항·토큰 값·공개 API 변경 없음 | DEV-008, WP-027, FR-DX-005, NFR-002, JOB-REL-001 | `conductor_infrastructure_operations.md`, `.github/workflows/release.yml`, delivery ledger | closed |
| CR-016 | 2026-07-13 | implementation | `DEV-009` (WP-028 구현) | 인프라 운영 문서 §8은 문서 사이트 배포를 "커밋 SHA 디렉터리 업로드 → 별칭(pointer) 전환 → 직전 5개 버전 보존"으로 규정한다. GitHub Pages는 배포 단위가 사이트 스냅샷 전체이며 버전 디렉터리와 별칭 전환 API를 제공하지 않는다. 대신 각 배포가 원자적 스냅샷 교체이므로 §8의 실제 불변식(방문자가 신·구 자산이 섞인 상태를 받지 않는다)은 그대로 성립한다. 롤백은 별칭 되돌리기 대신 "직전 정상 커밋 ref 재배포"로 정정한다. lockfile 고정 재빌드는 결정적이며 10분 예산(NFR-004) 안에 끝난다 | DEV-009, WP-028, FR-DOC-001, NFR-004, JOB-BUILD-004 | `conductor_infrastructure_operations.md`, `.github/workflows/deploy-docs.yml`, delivery ledger | closed |
| CR-017 | 2026-07-13 | implementation | `DEV-010` (WP-028 LCP 측정) | NFR-001의 문서 사이트 LCP 지표를 Lighthouse 기본 스로틀(lantern 시뮬레이션)로 재면 프리렌더된 첫 페인트를 모델링하지 못해 3,002ms로 나오고, 같은 스로틀 계수를 실제 브라우저에 적용해 관측하면 1,793ms다. 두 값이 예산 2.5초의 양쪽에 놓여 판정을 뒤집는다. SRS가 명시한 측정 조건은 "로컬 프로덕션 빌드, Fast 3G 스로틀"이므로, 시뮬레이션 예측이 아니라 DevTools Fast 3G 프리셋(RTT 150ms, 1.6Mbps, CPU 4x)을 실제로 적용해 관측한 값을 지표로 삼는다. 두 값을 모두 원장에 기록한다. 목표치·요구사항은 변경하지 않는다 | DEV-010, WP-028, NFR-001, FR-DOC-001 | `scripts/check-lighthouse.mjs`, delivery ledger | closed |
| CR-018 | 2026-07-15 | design | 사용자 요청 (컴포넌트 심미성·시인성·가독성 개선) + `DEV-011` | 공개 API와 Radix 접근성 책임은 유지하면서 컴포넌트의 시각 언어를 "차분한 깊이 + 명확한 정보 위계"로 정비한다. 검증된 단색 Primary 액션과 대비 교정값은 보존하고, Card·Overlay의 글래스/고도 표현, Button·Form의 상호작용 피드백, Table의 구조적 위계, Banner의 중립 표면 + 상태색 가장자리, Feedback의 트랙/레이블 판독성을 강화한다. 문서 카탈로그 예시는 실제 구성 계층이 보이도록 현실적인 콘텐츠로 교체하고, 다크·라이트 시각 기준선을 갱신한다. 시각 검수에서 발견한 `DEV-011`을 함께 해소한다: 명세에만 있고 소스에 빠진 additive `radius.pill` 토큰을 복구하고, `Select.Content`가 자식을 버리던 결함과 Button의 variant×tone 우선순위 오류를 수정한다. 요구사항·공개 React API의 삭제/변경 없음 | DEV-011, FR-CSS-004, FR-CMP-002~008, FR-THM-002, FR-THM-005, FR-QA-003, FR-QA-004, WP-005, WP-008, WP-012~017, WP-020, WP-024, WP-026 | `conductor_ui_component_spec.md`, `conductor_design_system_tokens.md`, token/CSS/React source, docs catalog, unit/CSS tests, visual baselines, delivery ledger | closed |
| CR-019 | 2026-07-15 | design | 사용자 요청 (만족도가 높은 UI 컴포넌트 조사 기반 재정제) + `DEV-012` | Radix Themes·Primer·Atlassian Design System·Spectrum·Carbon·shadcn/ui·W3C 문서와 채택 신호를 교차 조사해 "강조의 희소성, 명확한 포커스, 가시 라벨, 실제 구성 맥락"을 2차 정제 원칙으로 채택한다. 실제 Chromium에서 `:focus-visible`이 참이어도 `cdt.component`의 장식용 `box-shadow`가 `cdt.reset`의 포커스 링을 덮는 결함과 이를 놓치는 테스트를 확인했다. shadow를 가진 핵심 컨트롤이 포커스 시 전체 `focusRing` 계산값을 복원하도록 하고, Button 라벨을 14px로 높이며 Field 라벨 위계를 강화한다. 대화형 Card에 pressed 피드백을 추가하고, 문서 카탈로그의 대화형 Card 안에 live control을 중첩하던 구성을 정적 Panel + 명시적 링크로 바꾼다. 폼 예시는 가시 라벨·설명과 해결 지향 문구를 사용한다. 요구사항 범위와 공개 React API 변경 없음 | DEV-012, FR-CSS-002, FR-CSS-004, FR-CMP-002, FR-CMP-003, FR-CMP-007, FR-A11Y-001, FR-A11Y-003, FR-DOC-003, FR-QA-003, FR-QA-004, WP-005, WP-008, WP-012, WP-016, WP-020, WP-024, WP-026 | `conductor_ui_component_spec.md`, `conductor_design_system_tokens.md`, token/CSS source, docs catalog, CSS/a11y/E2E tests, visual baselines, delivery ledger | closed |
| CR-020 | 2026-07-15 | correction | 남은 문서 작업 감사 + `DEV-013` | 파생 화면 상태 매트릭스와 QA-193이 최상위 SRS에 없는 `tokens.json` 부재 런타임 폴백을 FR-DOC-002의 예외로 추가했다. FR-DOC-002는 토큰 산출물을 Foundations의 필수 빌드 입력으로 규정하고 예외는 용도 설명 누락만 정의한다. 정적 사이트는 토큰 JSON을 번들에 포함하므로 빌드 입력 부재는 화면 상태가 아니라 빌드 실패다. 범위를 발명한 상태 행을 제거하고 안정 ID인 QA-193은 폐기 표시한다. 요구사항·코드·공개 API 변경 없음 | DEV-013, FR-DOC-002, QA-193, W-010~W-014, W-030 | `conductor_screen_state_matrix.md`, `conductor_screen_qa_checklist.md`, delivery ledger | closed |
| CR-021 | 2026-07-15 | correction | 남은 QA 순차 실행 + `DEV-014` | 승인된 화면 QA를 실제 소스와 대조해 SCN-001 CSS 누락 경고, Getting Started 전체 흐름, Foundations 타이포·레이아웃·모션 실물 예시, React 없는 CSS 예시, 이상 흐름 테스트를 완성한다. 루트 전용 프리렌더 HTML을 딥링크에서도 hydration해 셸을 교체하던 결함은 루트만 hydrate하고 딥링크는 client mount하도록 경계를 분리한다. 12개 화면의 두 테마·세 폭 레이아웃과 두 테마 Tab/focus 경로를 브라우저에서 검증하고, WP·REL·QA 체크리스트의 과거 미동기화 상태를 실제 증거와 일치시킨다. 요구사항 범위와 공개 React API의 삭제/변경 없음 | DEV-014, SCN-001, FR-DOC-001~007, FR-DX-004, FR-CSS-003~005, FR-A11Y-001~005, FR-QA-001~004, QA-001~QA-200, WP-001~WP-028, REL-001~REL-004 | docs app/source/tests, 화면 QA, WP, 릴리스 계획, delivery ledger | closed |
| CR-022 | 2026-07-15 | implementation | 실제 릴리스 권한 감사 + `DEV-015`·`DEV-016` | npm의 현재 Trusted Publishing 요구사항을 실제 워크플로와 대조했다. release job의 Node 20은 최소 Node 22.14.0/npm 11.5.1을 충족하지 못하고, private GitHub 저장소에서는 public npm 패키지라도 provenance가 생성되지 않는다. 또한 미게시 패키지는 Trusted Publisher를 등록할 수 없어 `@conductor/*` 3종을 `bootstrap` dist-tag로 최초 1회 생성한 뒤 패키지별 신뢰 관계를 등록해야 한다. release job을 Node 22.14.0/npm 11.18.0으로 고정하고 private repository를 provenance preflight에서 차단한다. 최초 namespace bootstrap은 npm 2FA 대화형 인증으로만 수행하며 장기 토큰을 저장하지 않는다. 공개 전 secret scan이 현재 추적 파일만 검사하던 편차도 작업 트리 전체와 Git 이력 검사로 해소한다. 요구사항·공개 API 변경 없음 | DEV-015, DEV-016, WP-027, FR-DX-005, NFR-002, NFR-004, JOB-REL-001 | release workflow, secret scanner, infrastructure/security/ADR, release plan, delivery ledger | closed |
| CR-023 | 2026-07-17 | scope | 사용자 결정 (공개 npm organization 확정) | 제3자가 소유한 `@conductor` 대신 사용자가 생성한 npm organization `conductor-by-89soone`을 공개 배포 namespace로 확정한다. 세 패키지와 모든 소비자 import·의존성·Changesets·릴리스 태그 계약을 `@conductor-by-89soone/*`로 일괄 전환한다. 첫 공개 릴리스 전 변경이므로 기존 게시 소비자 마이그레이션은 없으며, 제품명 Conductor와 CSS 계약 `--cdt-*`·`cdt-*`는 변경하지 않는다. 저장소는 MIT로 배포하고 패키지별 설치·사용 README를 포함한다 | SCN-001, FR-DX-001~005, FR-DOC-001~007, API-PKG-001~003, JOB-BUILD-001~004, JOB-CI-001~004, JOB-REL-001, WP-001~028, REL-001~004 | SRS, PRD, glossary, traceability, derived UI, architecture, delivery, agent briefs, repository source/config/workflows | closed |
| CR-024 | 2026-07-17 | implementation | CR-023 릴리스 게이트 + `DEV-017` | 라이트 테마의 열린 Dialog에서 axe `color-contrast` serious 위반 1건을 재현했다. 명세는 `Dialog.Close`의 `cdt-dialog__close` 클래스를 요구하지만 구현은 Radix 원시 버튼을 그대로 노출해 브라우저 기본 ButtonFace/텍스트 색을 사용했다. `asChild` 소비자 스타일은 보존하고 원시 `Dialog.Close`·`Drawer.Close`에만 기존 Conductor secondary compact Button 클래스를 기본 적용한다. Radix의 닫기 동작·포커스 복귀·role 책임과 공개 props 타입은 변경하지 않는다 | DEV-017, FR-CMP-006, FR-A11Y-004, FR-QA-003, C-040, C-041, WP-015, WP-024, WP-026 | overlay source/unit/a11y tests, component spec, delivery ledger | closed |
| CR-025 | 2026-07-17 | implementation | 첫 OIDC 릴리스 + `DEV-018` | `changeset publish`가 npm 0.1.0 3종과 provenance는 게시했지만 Git identity가 없는 runner에서 annotated tag 생성이 실패했다. Changesets CLI가 하위 git helper의 boolean 실패를 예외로 전파하지 않아 `git push --tags`까지 성공으로 끝났다. 누락 태그 3개를 릴리스 SHA에 복구하고, publish 전에 `github-actions[bot]` identity를 설정한다. publish 뒤 manifest의 현재 버전별 태그가 annotated object이고 릴리스 HEAD에서 도달 가능하며 원격 object와 같은지 `check:release-tags`로 강제한다. 요구사항·패키지 API 변경 없음 | DEV-018, FR-DX-005, NFR-002, WP-027, JOB-REL-001 | release workflow, release tag checker, infrastructure/async architecture, release plan, delivery ledger | closed |
| CR-026 | 2026-07-17 | implementation | 첫 npm 레지스트리 소비자 스모크 + `DEV-019` | `@conductor-by-89soone/react`의 `lucide-react: ^0.400.0` peer 범위는 semver 0.x에서 0.400.x만 허용하지만 저장소와 docs는 0.468.0을 사용하고 설치 문서는 버전을 고정하지 않는다. 아이콘을 번들하지 않고 소비자가 주입하는 기존 계약 안에서 호환 범위를 `>=0.400.0 <2`로 바로잡고 patch changeset을 추가한다. React 컴포넌트 props와 런타임 동작 변경 없음 | DEV-019, FR-CMP-004, FR-DX-004, WP-011, API-PKG-003 | react manifest/test/README, package API contract, work package, delivery ledger | closed |
| CR-027 | 2026-07-17 | correction | 첫 공개 릴리스 문서 감사 + `DEV-020` | 실제 릴리스와 운영 문서를 대조해 CR-023 cascade 뒤 남은 옛 org `conductor` 2건, 실행되지 않는 수동 `next` publish·dist-tag 승격 절차, CHANGELOG 생성 시점과 롤백 순서 불일치를 정정한다. 실제 계약은 org `conductor-by-89soone`, version PR에서 CHANGELOG 생성, 승인 후 OIDC `changeset publish`, deprecate 후 `react → css → tokens` dist-tag 롤백이다. SRS·제품 범위 변경 없음 | DEV-020, FR-DX-005, NFR-002, NFR-004, WP-027, JOB-REL-001 | infrastructure/security/async architecture, release plan, rollback script, delivery ledger | closed |
| CR-028 | 2026-07-17 | implementation | main CI 접근성 게이트 + `DEV-021` | 동일 SHA의 PR 및 Node 20 잡은 통과했지만 main Node 22 잡에서 라이트 테마의 열린 Dialog가 axe `color-contrast` serious 위반을 간헐적으로 냈다. 실패 색상은 정지 상태 토큰이 아니라 `cdt-dialog-enter`가 약 4.6% 진행된 opacity 합성값이었다. axe 실행 전에 브라우저가 애니메이션을 등록할 한 프레임을 보장하고 유한 애니메이션의 `finished`를 기다리되 Spinner 같은 무한 상태 표시는 제외한다. 제품 CSS·토큰·공개 API·접근성 허용 목록은 변경하지 않는다 | DEV-021, FR-QA-003, FR-A11Y-005, WP-024, JOB-CI-002 | frontend/async architecture, a11y browser test, work package, delivery ledger | closed |
| CR-029 | 2026-07-17 | implementation | 로컬 릴리스 게이트 재검증 + `DEV-022` | 저장소 blob의 LF Changeset은 CI에서 통과하지만 `core.autocrlf=true` 환경에서 CRLF로 체크아웃되면 `check-changesets.mjs`의 LF 전용 frontmatter 정규식이 유효한 항목을 누락으로 오판했다. 파싱 전에 CRLF와 단독 CR을 LF로 정규화해 Git 줄바꿈 정책과 무관하게 같은 계약을 검사한다. Changeset 형식·버전 정책·패키지 API 변경 없음 | DEV-022, FR-DX-005, WP-027, JOB-REL-001 | changeset checker, async architecture, work package, delivery ledger | closed |
| CR-030 | 2026-07-17 | implementation | 0.1.1 version PR 병합 + `DEV-023` | version PR이 Changeset을 package.json/CHANGELOG로 소비하고 삭제한 정상 커밋에서도 version 잡이 `changeset status --since <직전 태그>`를 실행해 “Changeset 없음”으로 실패했다. Changesets bot 작성자, 고정 제목, Changeset 삭제, 영향 패키지의 manifest/CHANGELOG만 바뀐 파일 집합을 모두 만족하는 version commit을 별도 분류하고, 이 경우 version PR 생성·누락 검사를 skip해 수동 publish를 기다린다. 일반 소스 커밋의 누락 Changeset 검사는 유지한다. 제품 API·버전 정책 변경 없음 | DEV-023, FR-DX-005, WP-027, JOB-REL-001 | release workflow, version commit classifier, async architecture, work package, delivery ledger | closed |
| CR-031 | 2026-07-18 | design + implementation | 사용자 요청 (원본 시각 언어 정제 및 Pages 빈 화면) + `DEV-024` | 원본 앱의 두 ambient glow와 glass navigation을 공용 `AppShell` 계약으로 승격한다. 기존 CSS가 참조하던 정의되지 않은 `surface.tint.1`을 포함해 장식 전용 tint 2개를 두 테마에 추가한다. GitHub Pages path rewrite/404 응답에 문서 라우팅을 의존하지 않도록 HashRouter와 legacy path → hash 404 fallback을 사용한다. 대비 쌍·공개 React API·화면/기능 범위는 변경하지 않는다 | DEV-024, FR-THM-001~002, FR-CSS-003~004, FR-CMP-009, FR-DOC-001, WP-008, WP-023, WP-028 | derived UI specs, frontend/infrastructure architecture, token/CSS/docs source, delivery ledger | closed |
| CR-032 | 2026-07-18 | implementation | 사용자 확인 (문서 사이트는 main 반영만으로 완성되어야 함) + `DEV-025` | 문서 배포가 수동 `workflow_dispatch`만 받는 탓에 CI가 통과해도 Pages artifact가 갱신되지 않았다. `main` push마다 triggering SHA를 자동 배포하고, 수동 `ref` 실행은 명시적 롤백/재배포 경로로 유지한다. Pages 빌드·Lighthouse·원자적 스냅샷 배포 게이트는 그대로 둔다 | DEV-025, FR-DOC-001, NFR-001~002, NFR-004, WP-028, JOB-BUILD-004 | infrastructure operations, deploy workflow, delivery ledger | closed |
| CR-033 | 2026-08-06 | design + implementation | 분석 리포트 적용(APPLY.md D-01 ~ D-06) + `DEV-026` | 문서 사이트의 화면당 URL을 하나로 확정한다. W-030·W-040이 두 경로에서 렌더되고 사이드 내비와 IA가 서로 다른 쪽을 정규로 삼던 상태를 내비 쪽(`/tokens/reference`, `/guidelines`)으로 통일하고, 옛 경로는 쿼리스트링을 보존하는 `replace` 리다이렉트로 남긴다. 함께 `lint:tokens` 대상에 `apps/docs/src`를 추가하고 `rem-literal` 규칙을 신설해 문서 사이트도 토큰 소스를 통과하게 만든다(생성물 디렉터리는 스캔에서 제외한다). 화면 ID·FR 매핑·공개 API·범위는 바꾸지 않는다 | DEV-026, W-030, W-040, FR-TOK-001, FR-DOC-001, FR-DOC-004, FR-DOC-007, WP-006, WP-021, WP-022, WP-028 | `conductor_product_ia.md`, `conductor_ui_component_spec.md`, docs 앱 라우팅·테마·포커스, 토큰 린트 규칙, 배송 원장 | closed |
| CR-034 | 2026-08-06 | design | 분석 리포트 적용(APPLY.md G-01, G-02) | 토큰 세트에 없던 두 스케일을 추가한다. (1) 선 두께 `border.width.hairline/emphasis/rail`과 그 기반 primitive `stroke.1/2/3`. 스타일시트의 모든 경계가 리터럴 `1px`이었고 그때마다 “토큰에 선 두께가 없다”는 허용 주석이 짝지어 붙어 있었다 — 결정으로 비운 자리가 아니라 빠뜨린 자리다. `table.headerBorderWidth`·`badge.marker.dotRingWidth`의 `2px` 리터럴도 별칭으로 바꾼다. (2) `page.sectionHeadingSize`·`page.subHeadingSize`와 각 줄 높이. `h2`·`h3`가 사용자 에이전트 기본값으로 떨어져 `h1` 아래 위계가 없었다. `page.headingSize`와 같이 `font.size.xl`에서 파생하므로 FR-TOK-007 AC-1의 타입 스케일 7단은 그대로다. 색·대비 쌍·공개 React API는 바꾸지 않는다 | FR-TOK-002, FR-TOK-007, FR-THM-001, FR-CSS-002, FR-CSS-004, WP-002, WP-005, WP-008 | `conductor_design_system_tokens.md`, 토큰 소스(primitives·scales·components), `packages/css/src/base.css`·`components.css`, `apps/docs/src/docs.css`, 배송 원장 | closed |
| CR-035 | 2026-08-06 | correction | 분석 리포트 적용(APPLY.md G-04 ~ G-06) + `DEV-027` | **CR-006의 해소안 A를 폐기하고 값 교정으로 대체한다.** CR-006은 소스 값 `#475569`를 보존하는 대가로 `status.neutralEnd`의 `usage`를 `decorative`로 낮췄고, 원장은 그 대가를 "다크 테마에서 종료 상태 점이 흐리게 읽힌다"는 승인된 제약으로 기록하면서 "시인성 불만이 제기되면 CR을 열어 값 교정을 검토한다"고 남겨 두었다. 그 CR이다. 다크 `status.neutralEnd`를 `slate.400`(`#94a3b8`)으로 올려 `surface.raised` 위 6.61:1을 확보하고 `usage`를 `nonText`로 되돌린다. 마커는 채움이 아니라 링으로 그려 queued의 채운 점과 형태로도 구분된다. 대비 쌍은 **새 ID CP-042**로 선언한다 — CP-025는 영구 결번이다. 함께 (1) 문서가 산문으로만 금지하던 조합을 `forbiddenPairs`(FP-001, FP-002)로 토큰 그래프 위에 선언해 별칭을 거쳐 도달하는 경로까지 `checkContrast`가 차단하고 매 실행마다 재측정하며, (2) 라이트 팔레트 파생을 `derivePalette`로 바꿔 base에 없는 키를 `TOK-THEME-KEY` 빌드 오류로 만든다(키 집합만 보는 FR-QA-001 검사가 볼 수 없는 유일한 실버그다). 라이트 값 `#3f4b5f`는 그대로다 **사용자 승인 기록 (2026-08-31, PR #8 리뷰 P1).** 이 교체가 확정된 대비 결정을 `focusRing`·`border.control` 밖에서 바꾼다는 지적이 있었고, 사용자가 현재 값 `#94a3b8`(`nonText`, 6.61:1)을 그 결정의 교체로 **승인했다.** 리뷰 시점에 없던 것은 기록이지 판단이 아니었다 — 근거는 이 행이 이미 담고 있었고 승인만 비어 있었다. | DEV-027, CR-006, FR-THM-005 AC-6, FR-THM-004, FR-A11Y-003, FR-A11Y-004, FR-QA-001, CP-042, FP-001, FP-002, WP-007, WP-010, WP-013 | `srs_final.md`(§9.2 FR-THM-005, §12.1), `conductor_design_system_tokens.md`, `conductor_ui_component_spec.md`, `conductor_release_validation_plan.md`, `conductor_work_packages.md`, 토큰 소스·대비 검사기, `packages/css/src/components.css`, 배송 원장 | closed |
| CR-036 | 2026-08-29 | design | PR Search 소비처의 `DEV-380`(차트가 20계열을 색으로 구분해야 하는데 승인된 디자인 시스템에 계열 색이 없다) | 차트 계열용 semantic 색 계열 `dataviz`를 추가한다. 범주형 `dataviz.series.1`~`20`과 순서형 `dataviz.sequential.1`~`5`(합 25키)이며 두 테마에 각각 정의된다. Conductor에는 차트 프리미티브가 없으므로(ADR-006) 차트는 semantic 토큰으로 구현되는데, 계열을 구분할 색만 빠져 있었다. 25키 모두 `usage`가 `nonText`이고 차트가 놓이는 세 표면(`surface.base`·`canvas`·`raised`)에 대해 두 테마 모두 3:1 이상을 새 쌍 CP-043~CP-117로 검사한다(그래픽 객체, WCAG 1.4.11; 실측 최악 3.28). 범주형은 서로 간 대비를 요구하지 않고 소비 제품이 범례·직접 라벨·표 대체로 계열 정보를 중복 전달한다(WCAG 1.4.1; 표 대체는 소비 제품 몫). 색 컴포넌트는 여전히 범위 밖이며(4.3 Out of Scope 유지) 색 토큰만 제공한다. 함께 CR-035가 문서에 남긴 잔재를 바로잡는다: `conductor_design_system_tokens.md` §8.2 표의 CP-042 행 누락과 개수 문장, §8.6 요약의 `neutralEnd` `decorative` 표기. 기존 색·기존 대비 쌍·공개 React API는 바꾸지 않는다 | DEV-380(PR Search), FR-TOK-005, FR-THM-002, FR-THM-004, FR-A11Y-004, FR-QA-001, CP-043~CP-117, WP-002, WP-007, WP-010 | `srs_final.md`(§9.1 FR-TOK-005, §12.1), `prd.md`(FR-TOK-005), `glossary.md`(dataviz 토큰), `requirements_screen_traceability_matrix.md`(FR-TOK-005), `conductor_design_system_tokens.md`(§5.14, §8.2, §8.6), 토큰 소스(`palette.dark.ts`·`palette.light.ts`·`schema.ts`·`contrast-pairs.ts`), 배송 원장 | closed |
| CR-037 | 2026-09-03 | correction | PR #14·#15 머지 후 리뷰 P1 둘 (0.3.0의 공개 계약 변경이 CR 없이 원장에서 closed 처리됐다) | **0.3.0 폴리시 라운드가 노출한 공개 계약을 사후에 승인 범위로 들인다.** 이 CR은 역사를 다시 쓰지 않는다 — `DEV-028`~`DEV-034`는 이미 구현·발행됐고, 그 과정에서 CR을 먼저 열지 않은 것이 이 정정의 대상이다. 세 갈래로 판정했다. (1) **기존 FR 범위 안**: `motion.spin` 토큰은 FR-TOK-001 AC-2가 모션 리터럴을 금지하므로 토큰화가 그 AC를 지키는 유일한 수단이었다(요구사항 확장이 아니라 공개 API 노출). 등장 모션 다섯은 FR-CMP-006·FR-CSS-004의 시각 구현이고 `prefers-reduced-motion` 처리는 FR-CSS-005가 이미 요구한다. `mark`·`fieldset` 리셋은 FR-CSS-002의 정규화다. SRS 변경 없음. (2) **문서화되지 않은 계약 확장**: `cdt-badge__dismiss` 제거 버튼 훅과 `aria-sort` 시각 표시기는 어느 AC도 승인한 적이 없다. FR-CMP-004 AC-6과 FR-CMP-005 AC-6으로 계약을 명시한다. (3) **파생이 상위 범위를 선취한 표현**: `conductor_ui_component_spec.md`가 제거 가능한 배지를 "칩"이라 불렀는데 칩은 F-CMP-010의 이름이고 OD-003이 열려 있다. 표현을 배지 범위로 좁히고, FR-CMP-004의 예외 처리에 "이 훅은 F-CMP-010을 승인하지 않는다"를 못 박는다 | FR-CMP-004 AC-6, FR-CMP-005 AC-6, DEV-028~DEV-034, OD-003(유지) | `srs_final.md`, `conductor_ui_component_spec.md`, `conductor_implementation_traceability.md` | closed |
| CR-038 | 2026-09-03 | correction | PR #23·#24 머지 후 리뷰 (등록된 DEV가 CR에 연결되지 않았다 · 릴리스 게이트가 manifest 동일성으로 소유를 판정한다) | **0.3.1 라운드가 남긴 구현 정정과 릴리스 게이트 정정을 한 CR로 묶는다.** 원장 1장이 "DEV를 등록하고 `change_control.md`의 CR로 연결한다"를 규율로 두는데, `DEV-035`·`DEV-037`·`DEV-039`·`DEV-040`이 "불필요"로 적힌 채 닫혀 있었다 — 그 표기는 이 저장소의 규율에 없다. 넷을 이 CR에 연결하고 성격을 여기서 분류한다. 함께 `DEV-041`을 등록해 게이트의 남은 구멍을 막는다: `DEV-040`이 세운 manifest 동일성 판정은 "버전이 오른 뒤 npm에 없는 채로 main이 전진한" 경우를 통과시키는데, 그때 발행되는 것은 HEAD의 내용이고 태그는 bump 커밋을 가리켜 둘이 갈린다. 판정 근거를 **발행 전 레지스트리 스냅숏**으로 바꿔 "이번 실행이 이 패키지를 발행했는가"를 직접 묻는다 | DEV-035, DEV-037, DEV-039, DEV-040, DEV-041 | `conductor_implementation_traceability.md`, `scripts/check-release-tags.mjs`, `.github/workflows/release.yml` | closed |
| CR-039 | 2026-09-03 | correction | PR #25 머지 후 리뷰 (발행 뒤 검사는 늦다 · 레지스트리 조회 오류를 미발행으로 센다) | **`CR-038`이 세운 게이트를 발행 앞으로 옮긴다.** 스냅숏 단계가 상태를 기록만 하고 돌아와, `DEV-041` 시나리오가 여전히 `changeset publish` 뒤에 보고됐다 — tarball이 이미 올라간 뒤이고 npm은 같은 버전을 다시 받지 않으므로 고친 소스로 재발행할 수도 없다. 스냅숏 단계가 그 자리에서 낡은 태그를 거부하게 했다(`DEV-042`). 함께 `npm view`의 실패 처리를 고쳤다 — 404가 아닌 실패(권한·프록시·일시 오류)를 "미발행"으로 세면 이미 발행된 패키지를 이번 실행이 발행한 것으로 오분류하고, 그 오류가 다른 패키지가 발행된 뒤에야 드러난다. 404만 `false`로 답하고 나머지는 스냅숏을 중단한다 | DEV-042 | `scripts/check-release-tags.mjs`, `.github/workflows/release.yml`, `conductor_implementation_traceability.md` | closed |
| CR-040 | 2026-09-03 | correction | PR #26 머지 후 리뷰 (가벼운 태그가 게시 전 게이트를 통과한다 · CR-039가 운영 문서로 cascade되지 않았다) | **게시 전 게이트가 태그의 종류도 본다.** Changesets는 annotated tag 생성 실패를 publish 실패로 전파하지 않으므로, 현재 버전 이름의 lightweight 태그가 이미 릴리스 HEAD에 놓여 있으면 이 실행은 그것을 대체하지 못한 채 npm에만 게시하고 종류 검사는 게시 뒤에야 실패한다 — 되돌릴 수 없는 자리를 지난 뒤다(`DEV-043`). 함께 `CR-039`의 빠진 cascade를 완성한다: 인프라 운영 6절과 릴리스 검증 계획 4절이 아직 "게시 먼저, 그다음 태그 검증"을 기술하고 있어 문서와 워크플로가 어긋나 있었다 | DEV-043, CR-039(cascade 보완) | `scripts/check-release-tags.mjs`, `conductor_infrastructure_operations.md`, `conductor_release_validation_plan.md`, `conductor_implementation_traceability.md` | closed |
| CR-042 | 2026-10-08 | design | 사용자 요청 (2026-10-08): 문서 사이트의 디자인을 Supahero·dark.design·Mac App Supply·Layers·Loadmore·Beautiful UI·BeUI·Rare UI·Transitions·shadcn/ui·Realtime Colors·Coolors·Paletton·Khroma·Color Hunt·Stanley·oh-my-design·Lazyweb를 참고해 "사용자에게 다가가기 좋은 친숙하고 고도화된 형태"로 개선 | **문서 사이트(W-001~W-050)의 시각 언어를 고도화한다. 요구사항은 바뀌지 않는다.** W-001을 히어로·라이브 쇼케이스·수치·패키지 카드·원칙·3단계·다음 단계 띠로 구성하고, 셸에 브랜드·내비 아이콘·상단바 액션·라우트 전환·푸터를 더하며, W-020을 컴포넌트군별 섹션과 이름 필터로, W-021을 복귀 링크·군 배지·스테이지 프리뷰로, W-002를 번호 단계와 복사 가능한 코드로, W-010을 스와치 갤러리로 다듬는다. 패키지 쪽 변경은 `page.displaySize`·`page.displayLineHeight`·`page.leadSize`·`page.leadLineHeight` 컴포넌트 토큰 4건(additive, `font.size.xl` 파생)뿐이며 `@conductor-by-89soone/css`·`react`의 공개 계약은 바꾸지 않는다. CR-018·CR-019와 같은 교차 WP 유지보수로 수행하고 새 WP·FR을 만들지 않는다. 레퍼런스 사이트는 작업 샌드박스의 egress 정책으로 열 수 없어 각 사이트의 알려진 패턴(히어로 구조, 다크 표면 계층, 문서 IA, 모션 규칙, 팔레트 제시)을 재구성해 적용했다 | W-001, W-002, W-010, W-020, W-021, W-030, W-040, W-050, C-070~C-072 소비, FR-TOK-007, FR-DOC-001~007, NFR-001 | `conductor_product_ia.md`, `conductor_wireframe_spec.md`, `conductor_design_system_tokens.md`, `conductor_frontend_architecture.md`, `conductor_implementation_traceability.md`, 토큰 API 리포트, Changeset | closed |
| CR-043 | 2026-10-09 | correction | DEV-046 수정 착수(사용자 지시 2026-10-09: 제안대로 이어서 진행): W-020의 화면 QA 실패를 재현해 원인을 측정하니 프리뷰가 아니라 검사의 판정 오류였다 | **화면 QA 검사(`apps/docs/e2e/screens.spec.ts`)의 판정 오류 넷을 고치고 DEV-046의 원인 가설을 정정한다. 요구사항·화면·패키지는 바뀌지 않는다.** (1) 패키지 소유 스크롤 컨테이너 안에서 스크롤로 가려진 컨트롤을 잘림으로 셌다, (2) Radix 롤링 포커스 그룹을 Tab 정지점 여러 개로 셌다, (3) 기본 정지점 `details > summary`를 빠뜨렸다, (4) 닫힌 `details` 내용을 정지점으로 셌다. 면제가 실제 결함을 숨기지 않도록 결함 주입 검증으로 강화했다. 함께 `e2e/workspaces.spec.ts` axe가 CR-042의 라우트 진입 페이드 도중에 대비를 재던 경합(DEV-047)을 고친다 | QA-001~QA-005, W-020, FR-A11Y-002, FR-CMP-005, FR-CMP-013, FR-THM-001, FR-THM-002, FR-QA-003, DEV-046, DEV-047, DEV-048 | `apps/docs/e2e/screens.spec.ts`, `apps/docs/e2e/workspaces.spec.ts`, `conductor_screen_qa_checklist.md`, `conductor_implementation_traceability.md` | closed |
| CR-044 | 2026-10-09 | correction | 0.5.0 Release 실행(run 37941395618)의 publish 잡이 NFR-002 audit 게이트에서 멈췄다(게시 없음). 사용자 결정 (2026-10-09): 패치 없는 권고 1건은 기한부 예외로 두고 0.5.0을 릴리스한다 | **릴리스 audit 게이트의 새 권고를 해소하고, 패치가 존재하지 않는 `braces` 권고 1건(GHSA-vfj7-8cjw-p6xm)에 기한부 예외를 둔다. 요구사항은 바뀌지 않는다.** 패치가 있는 권고(brace-expansion·source-map-js·tinypool, critical 2·high 7)는 `pnpm.overrides`로 패치 버전에 고정한다. `braces` 3.0.3은 최신판이며 패치 버전이 없고, 배포되는 세 패키지의 런타임 트리에 없다(`pnpm audit --prod` high 0). 이 1건만 `pnpm.auditConfig.ignoreGhsas`로 제외하고 DEV-049로 추적한다 | NFR-002, JOB-REL-001, DEV-049 | `package.json`, `pnpm-lock.yaml`, `conductor_release_validation_plan.md`, `conductor_implementation_traceability.md` | closed |
| CR-045 | 2026-10-12 | correction | 사용자 보고 (2026-10-12): 클릭한 버튼의 테두리가 흰색으로 보인다 | **눌린 버튼(`:active`)의 그림자를 두 테마 모두에서 어두운 값으로 고친다. 요구사항은 바뀌지 않는다.** 기존 규칙은 모든 변형에 `inset 0 1px 0 var(--cdt-border-strong)`을 그렸는데, 다크 팔레트의 `border.strong`(`#94a3b8` 30%)이 밝아 누르는 동안 윗변에 흰 테두리가 보였다. primary·secondary는 중립 검정 안쪽 그림자(`cdt-allow-literal` 사유 기록)로, ghost는 그림자 없이 1px 이동만 남긴다. 셀렉터 명시성을 기본 버튼과 같게 유지해 키보드 누름 중에도 포커스 링이 이긴다 | FR-CMP-002, FR-A11Y-001, DEV-050 | `packages/css/src/components.css`, `packages/css/test/bundle.test.ts`, Changeset(css patch), `conductor_implementation_traceability.md` | closed |
| CR-046 | 2026-10-12 | correction | CR-045 후속 (사용자 지시 2026-10-12: 카드도 같은 방식으로 고친다) | **눌린 클릭형 카드(`.cdt-card--interactive:active`)의 안쪽 그림자를 두 테마에서 어두운 값으로 고친다. 요구사항은 바뀌지 않는다.** 버튼과 같은 원인(`inset 0 1px 0 var(--cdt-border-strong)`이 다크 팔레트에서 밝은 윗선)이며, CR-045와 같은 중립 검정 안쪽 그림자로 바꾼다. hover 강조 경계(FR-CMP-003 AC-2)와 포커스 링은 그대로다 | FR-CMP-003, FR-A11Y-001, DEV-051 | `packages/css/src/components.css`, `packages/css/test/bundle.test.ts`, Changeset(css patch), `conductor_implementation_traceability.md` | closed |
| CR-047 | 2026-10-12 | design | 사용자 요청 (2026-10-12): Supahero·dark.design·Mac App Supply·Layers·Loadmore·Beautiful UI·BeUI·Rare UI·Transitions·shadcn/ui·Realtime Colors·Coolors·Paletton·Khroma·Color Hunt·Stanley·oh-my-design·Lazyweb를 참고해 디자인 모션을 대폭 업데이트 | **모션 어휘를 넓히고 컴포넌트·문서 사이트 모션을 그 어휘로 다시 짠다. 요구사항은 바뀌지 않는다.** 이징 primitive 3건(`ease.exit`·`ease.emphasized`·`ease.spring`)과 모션 토큰 5건(`motion.instant`·`motion.exit`·`motion.slow`·`motion.spring`·`motion.stagger`)을 additive로 더하고 `overlay.exit`를 `motion.exit`로 옮긴다. 진입은 스프링·강조 감속, 퇴장은 가속 곡선으로 나누고, 팝오버가 Radix `data-side` 방향에서 미끄러져 나오며, Popover·Tabs·Collapsible·체크 표시에 모션을 더한다. 문서 사이트는 원형 테마 리빌, 스크롤 연동 상승(transform 전용), 포인터 스포트라이트, 토큰 스태거, W-014 Playground(DEV-052 해소)를 얻는다. 감소 모드에서는 전부 0이다(FR-CSS-005). 레퍼런스 사이트는 샌드박스 egress 정책으로 열 수 없어 알려진 패턴을 재구성했다 | FR-CSS-005, FR-CMP-006, FR-CMP-007, FR-CMP-008, FR-DOC-001, FR-DOC-002, FR-DOC-005, NFR-001, W-001, W-014, DEV-052 | `conductor_design_system_tokens.md`, `conductor_wireframe_spec.md`, `conductor_implementation_traceability.md`, 토큰 API 리포트, Changeset(tokens minor, css minor) | closed |
| CR-048 | 2026-10-13 | scope + design | 사용자 지시 (2026-10-13): 디자인 업그레이드 우선순위 리포트의 추천대로 1번(에이전트 판독용 문서)과 2번(컴포넌트 문서 틀 통일)을 진행 | **문서 사이트에 에이전트 판독용 산출물을 더하고(새 FR-DOC-008), 컴포넌트 화면의 "사용 규칙"을 검증 가능하게 만든다(FR-DOC-003 AC-6).** 산출물 루트에 DESIGN.md·llms.txt·tokens.md와 공개 컴포넌트 47종의 Markdown을 같은 데이터에서 생성한다. W-021은 목적·Use/Avoid(대체 컴포넌트 링크)·Keyboard 표·Accessibility와 Markdown 링크를 보인다. 지침 원본(ENT-DOC-002)은 47종 전수이고 누락·잘못된 대체 컴포넌트는 빌드 실패다. FR-DOC-003의 "사용 규칙"이 구현되지 않았던 편차는 DEV-054로 등록하고 종료한다. 패키지 공개 계약 변경 없음 | FR-DOC-003, FR-DOC-008, W-021, DEV-054 | `srs_final.md` v1.8, `prd.md`, `feature.md`, `glossary.md`, `requirements_screen_traceability_matrix.md`, `conductor_product_ia.md`, `conductor_wireframe_spec.md`, 아키텍처 문서 4종, `conductor_work_packages.md`, `conductor_implementation_traceability.md` | closed |
| CR-049 | 2026-10-13 | design | 사용자 지시 (2026-10-13): 우선순위 리포트 4순위(랜딩 bento 그리드 + Kbd 단축키 칩 + 코드 중심 히어로)를 진행 | **W-001 랜딩의 히어로와 원칙 섹션을 다시 짠다. 요구사항은 바뀌지 않는다.** 히어로의 설치 한 줄을 코드 창(app.tsx 3줄 + 설치 명령, 각각 복사)으로 바꾸고, 원칙 4타일을 6타일 bento로 확장한다(키보드 타일은 Radix 동작을 Kbd 표로, 에이전트 타일은 DESIGN.md·llms.txt 링크). 구문 색은 대비 검사를 통과한 토큰 쌍만 쓴다 | W-001, FR-DOC-001, FR-DOC-006, NFR-001 | `conductor_wireframe_spec.md`, `conductor_implementation_traceability.md` | closed |
| CR-050 | 2026-10-13 | design | 사용자 지시 (2026-10-13): 우선순위 리포트 5순위(OKLCH로 상태색 파생)를 진행하고 0.6.1을 릴리스 | **secondary tone 버튼의 상태색 8종을 렌더 시점 sRGB `color-mix()`에서 빌드 시점 OKLab 토큰으로 바꾼다. 요구사항은 바뀌지 않는다.** 시맨틱 토큰 `tone.accent.*`·`tone.danger.*`(테마당 8종, additive)를 `oklab.ts`가 같은 비율로 계산해 hex로 내보낸다. 브라우저 지원 문제가 사라지고 채움 4종이 대비 쌍 CP-118~CP-121로 측정된다. OKLCH 대신 그 직교 좌표형인 OKLab에서 섞는 이유는 토큰 명세 5.11.1에 적었다 | FR-THM-004, FR-TOK-001, FR-CMP-002 | `conductor_design_system_tokens.md`, `conductor_implementation_traceability.md`, 토큰 API 리포트, Changeset(tokens·css patch) | closed |
| CR-051 | 2026-10-13 | scope + design | 사용자 지시 (2026-10-13): 우선순위 리포트 6순위(블록 단위 패턴)를 예시 화면 W-063~W-065로 진행하고, 새 FR 추가를 승인 | **문서 사이트에 블록 예제 화면 3개(빈 상태, 필터 테이블, 설정 폼)를 더한다.** 새 FR-DOC-009(Should)를 SRS §19에 추가한다. 패키지 공개 API와 컴포넌트·CSS 동작은 바뀌지 않으며 화면은 공개 export만 조합한다 | FR-DOC-009, W-063, W-064, W-065, WP-035 | `srs_final.md`, `prd.md`, `feature.md`, `glossary.md`, `requirements_screen_traceability_matrix.md`, `conductor_product_ia.md`, `conductor_wireframe_spec.md`, `conductor_work_packages.md`, `conductor_implementation_traceability.md` | closed |
| CR-052 | 2026-10-13 | scope + design | 사용자 지시 (2026-10-13): 우선순위 리포트 3순위(테마 패널)를 tokens 패키지에 대비 함수를 공개하는 범위로 진행하고, 새 FR 추가를 승인 | **문서 사이트에 테마 플레이그라운드(W-031)를 더하고, `@conductor-by-89soone/tokens`가 빌드의 색 연산(`contrastRatio`, OKLab 함수)을 공개한다(API-TOK-004, minor).** 새 FR-DOC-010(Should)을 SRS §20에 추가한다. 토큰 값과 컴포넌트·CSS 동작은 바뀌지 않는다 | FR-DOC-010, W-031, API-TOK-004, WP-036 | `srs_final.md`, `prd.md`, `feature.md`, `glossary.md`, `requirements_screen_traceability_matrix.md`, `conductor_product_ia.md`, `conductor_wireframe_spec.md`, `conductor_api_contracts.md`, `conductor_work_packages.md`, `conductor_implementation_traceability.md`, 토큰 API 리포트, Changeset(tokens minor) | closed |
| CR-053 | 2026-10-13 | scope + design | 사용자 지시 (2026-10-13): 경쟁력 평가 리포트 1번(문서 언어 통일)을 영어로, 패키지 고정 문구는 prop으로 바꿔 진행 | **문서 사이트 화면 문구를 영어로 통일하고, react 패키지 CR-041 컴포넌트의 고정 한국어 문구를 `labels` prop(영어 기본값)으로 바꾼다.** FR-DOC-001 AC-5와 FR-CMP-013 AC-5를 SRS §21에 더한다. 토큰 설명 3건을 영어로 고친다 | FR-DOC-001, FR-CMP-013, W-060 ~ W-065, W-030 | `srs_final.md`, `requirements_screen_traceability_matrix.md`, `conductor_product_ia.md`, `conductor_wireframe_spec.md`, `conductor_api_contracts.md`, `conductor_implementation_traceability.md`, react API 리포트, Changeset(react minor, tokens patch) | closed |
| CR-054 | 2026-10-13 | scope + design | 사용자 지시 (2026-10-13): 경쟁력 평가 리포트 2번(Toast·DatePicker·Command palette·Pagination), DatePicker는 react-day-picker 의존 | **`@conductor-by-89soone/react`에 C-073~C-076 네 컴포넌트를 더하고 `@conductor-by-89soone/css`에 스타일을 더한다.** 새 FR-CMP-014(Should)를 SRS §22에 추가하고, 토스트·페이지네이션을 제외하던 FR-CMP-008·FR-CMP-005의 예외 문구를 고친다. DEV-055(CR-052가 놓친 Out of Scope 문구)도 함께 고친다 | FR-CMP-014, FR-CMP-008, FR-CMP-005, FR-DOC-010, C-073 ~ C-076, WP-037, DEV-055 | `srs_final.md`, `prd.md`, `feature.md`, `requirements_screen_traceability_matrix.md`, `conductor_ui_component_spec.md`, `conductor_api_contracts.md`, `conductor_security_privacy_architecture.md`, `conductor_work_packages.md`, `conductor_implementation_traceability.md`, `CLAUDE.md`(C-ID 범위), react API 리포트, Changeset(react·css minor) | closed |
| CR-055 | 2026-10-13 | scope wording + 소비자 검증 | 사용자 지시 (2026-10-13): 경쟁력 평가 리포트 4번, "파일럿: 토큰·CSS·셸 교체" | **출처 제품 agent-ai-platform이 Conductor 0.7.0을 채택하는 파일럿을 그 저장소에서 수행한다.** Conductor 패키지 코드는 바꾸지 않는다. SRS 4.3과 PRD NG-4의 "저장소 마이그레이션" 제외 문구를 소비 저장소의 결정이라는 경계로 고치고, 파일럿에서 드러난 한계를 DEV-057·DEV-058로 기록한다 | SRS 4.3, NG-4, DEV-057, DEV-058, C-070, C-071 | `srs_final.md`(v1.13 §23), `prd.md`, `conductor_implementation_traceability.md` | closed |
| CR-056 | 2026-10-14 | defect fix | 사용자 지시 (2026-10-14): DEV-057 → DEV-058 순서로 진행 | **CR-055 파일럿이 찾은 포커스 결함 둘을 패키지에서 고친다.** ① `component.css`가 reset 없이도 포커스 링을 그린다. ② `AppShell` 안 오버레이에서 라우트를 바꾸면 포커스가 main에 남는다. 새 shall은 없다. FR-A11Y-001 AC-1과 FR-A11Y-002의 기존 수용 기준을 `component.css` 진입점과 오버레이 경로에서도 지키게 한다. react·css patch | FR-A11Y-001, FR-A11Y-002, FR-CSS-002, FR-CMP-009, C-070, C-071, DEV-057, DEV-058 | `packages/css/src/components.css`, `packages/react/src/route-focus.ts`·`shell.tsx`·`overlay.tsx`·`interaction.tsx`, 시험, `conductor_implementation_traceability.md`, Changeset(react·css patch) | closed |
| CR-057 | 2026-10-15 | defect fix + design rule | 사용자 보고·지시 (2026-10-15): "컴포넌트 내부 텍스트에서 커서가 입력 가능한 것처럼 변경된다" → 확인·조사 후 제안대로 구현하고 0.8.2까지 릴리스 | **컨트롤은 손가락, 인터페이스 레이블은 화살표, 본문은 I자로 커서 규칙을 정한다.** 결함 두 가지를 고친다. ① 레이블에 커서 지정이 없어 I자로 보였다. ② `component.css`에서는 reset에만 있던 버튼 `pointer`가 빠졌다. 새 shall은 없다. 컴포넌트 명세 §1.5에 규칙을 추가한다. css patch | FR-CSS-002, FR-CMP-002, FR-CMP-004, FR-CMP-008, FR-CMP-009 | `packages/css/src/components.css`·`base.css`, `packages/react/src/testing/cursor-contract.ts`와 브라우저 시험 2건, `conductor_ui_component_spec.md`(v0.11 §1.5), `conductor_implementation_traceability.md`, Changeset(css patch) | closed |
| CR-058 | 2026-10-15 | defect fix + dependency hygiene | agent-ai-platform 파일럿(DS-PILOT-05) 보고, 사용자 지시 (2026-10-15): "0.8.3 릴리스도 진행해" | **Drawer 패널을 자기 가림막 위로 올리고, Radix 프리미티브 버전을 한 배포 묶음에 맞춘다.** ① `overlay.drawerZ`가 `z.drawer`(30)라 가림막 `z.overlay`(40) 아래에 그려졌다. ② Radix 고정 버전이 서로 다른 배포 묶음에 걸쳐 있어 내부 모듈이 소비자 번들에 여러 벌 들어갔다. 새 shall은 없다. tokens·css·react patch | FR-CMP-006, FR-TOK-008, NFR-002 | `packages/tokens/src/components.ts`, `packages/react/package.json`·`pnpm-lock.yaml`, `packages/react/src/testing/stacking-contract.ts`와 브라우저 시험 2건, `conductor_design_system_tokens.md`(v0.14), `conductor_security_privacy_architecture.md`, `conductor_implementation_traceability.md`, Changeset(tokens·css·react patch) | closed |
| CR-059 | 2026-10-15 | defect fix | 사용자 지시 (2026-10-15): "체크박스가 너무 크다 … 보통의 컴포넌트 사이즈로 맞춰라. switch 컴포넌트도 겉 테두리가 이상하다" | **Checkbox와 Switch를 C-054·C-055 결정대로 시각 크기(20×20 상자, 42×24 트랙)로 그리고, 40px 히트 영역은 투명 `::after`로 둔다.** 포커스 링이 트랙·상자 모양을 따른다. 오류 경계가 기본 경계에 덮이던 순서도 바로잡는다. 새 shall은 없다. css patch | FR-CMP-007, FR-A11Y-002 | `packages/css/src/components.css`, `packages/css/test/bundle.test.ts`, `conductor_ui_component_spec.md`(v0.12), `conductor_implementation_traceability.md`(DEV-059), Changeset(css patch) | closed |
| CR-060 | 2026-10-18 | scope + design | 사용자 지시 (2026-10-18): 최신 디자인 시스템 대비 미제공 컴포넌트 점검 후 "1번 묶음부터 CR 등록하고 진행해" | **AlertDialog·RadioGroup·ToggleGroup·Avatar·NumberInput을 더한다.** 새 FR-CMP-015(SRS §24, v1.14). 동작은 Radix와 기본 `<input type="number">`에 위임한다. react·css minor | FR-CMP-015, FR-CMP-007, FR-A11Y-002 | SRS v1.14, PRD v0.8, feature v0.8, RTM v0.9, UI 명세 v0.13, API 계약 v0.9, 보안 v0.7, WP v0.14(WP-038), 원장 v0.48, `packages/react/src/*`, `packages/css/src/controls.css`, 카탈로그·지침, Changeset(react·css minor) | closed |
| CR-061 | 2026-10-18 | scope + design | 사용자 지시 (2026-10-18): "Vercel AI Elements도 도입해라" — 질의 응답으로 Conductor 방식 재구현, 핵심 에이전트 UI 1차분, SDK에 묶이지 않는 props를 골랐다 | **에이전트 대화 UI 11종을 더한다.** 새 FR-CMP-016(SRS §25, v1.15). Tailwind·shadcn·AI SDK 없이 토큰·Radix로 다시 만든다. react·css minor | FR-CMP-016, FR-CMP-007, FR-A11Y-002 | SRS v1.15, PRD v0.9, feature v0.9, RTM v0.10, UI 명세 v0.14, API 계약 v0.10, WP v0.15(WP-039), 원장 v0.49, `packages/react/src/agent.tsx`, `packages/css/src/agent.css`, 카탈로그·지침, Changeset(react·css minor), `packages/css` 선택 진입점 `./agent.css` | closed |
| CR-062 | 2026-10-19 | defect fix | 사용자 지시 (2026-10-19): "0.10.1로 도구 카드 여백 고치고 릴리스까지" | **닫힌 `Tool` 카드 아래 12px 여백을 없앤다.** Radix가 닫힌 Collapsible 내용을 `hidden`으로 남기는데 `.cdt-tool__content { display: grid }`가 그것을 덮었다. 에이전트 펼침 부품 3종에 `[hidden] { display: none }`을 두고, 모든 시나리오에서 `[hidden]` 요소가 자리를 차지하지 않는 브라우저 계약을 더한다. css patch | FR-CMP-016, FR-CSS-004, C-085, C-086, C-088 | `packages/css/src/agent.css`, `packages/react/src/testing/hidden-contract.ts`·a11y·component-css 브라우저 시험, UI 명세 v0.15, 원장 v0.50(DEV-060), Changeset(css patch) | closed |
| CR-063 | 2026-10-20 | scope | 사용자 지시 (2026-10-20): "NumberInput에 glass 변형 추가하고 릴리스까지" | **`NumberInput`에 `variant="solid" \| "glass"`를 더한다.** TextField·TextArea와 같은 표면 질감이다. `glass`는 쉬는 상태의 입력 배경을 `surface.tint.1`로 두고, 포커스·비활성 배경은 solid와 같다. 기본값은 `solid`라 기존 화면은 바뀌지 않는다. react·css minor | FR-CMP-015, C-081, C-051 | SRS v1.16(§26 FR-CMP-015 AC-7), PRD v0.10, RTM v0.11, UI 명세 v0.16, API 계약 v0.11, 원장 v0.51, `packages/react/src/number-input.tsx`, `packages/css/src/controls.css`, selection·component-css 시험, 지침, API 리포트, Changeset(react·css minor) | closed |
| CR-064 | 2026-10-21 | correction + scope | 사용자 지시 (2026-10-21): PR 조사 화면 개선 작업 요청서의 감사 결과를 패키지에 반영하라 — "진행해라"로 권장안(placeholder 역할 토큰, 패널 고정 기본값, 패키지 수정 먼저) 채택 + `DEV-061` | **placeholder를 읽기용 역할 토큰으로 옮기고, 배지·셀 버튼의 줄바꿈과 작업대 미리보기 소실을 고친다.** 새 `text.placeholder`(`body`, `text.muted`와 같은 값 — 새 색 없음)를 `input.placeholder`가 가리킨다. 입력이 실제로 칠하는 `surface.raised` 위 대비 3.22/4.36 → 5.22/6.81. `.cdt-badge`·표 셀 버튼 `nowrap`, `StatusBadge appearance="plain"`, `DataTable`의 `data-row-id`·`minInlineSize`·`stateAction`·선택 행 버튼 대비·정렬 헤더 글자, `WorkbenchLayout` 패널 고정. tokens·css·react minor | FR-THM-005, FR-CMP-004, FR-CMP-010, C-020, C-021, C-051, C-081 | SRS v1.17(§12.1, §27), PRD v0.11, RTM v0.12, 토큰 명세 v0.15, UI 명세 v0.17, API 계약 v0.12, 원장 v0.52, `packages/tokens/src/{palette.dark,palette.light,components,contrast-pairs}.ts`, `packages/css/src/{components,workbench,agent}.css`, `packages/react/src/{status,workbench}.tsx`, 시험, 지침, API 리포트, Changeset(tokens·css·react minor) | closed |
| CR-065 | 2026-10-22 | correction + design | 사용자 지시 (2026-10-22): "design-system의 tab에 테두리가 비치는 부분이 어색하고 예쁘지 않다 … 라이트 모드일때 다크모드일때보다 심미적으로 굉장히 뒤쳐지는데 테두리도 어정쩡하고 이런 부분들을 개선해라" + `DEV-062` | **Tabs의 활성 표시를 구분선 위의 곧은 강조선 하나로 바꾸고, 라이트 테마의 경계 무게를 다크와 같은 사다리로 되돌린다.** 활성 탭은 채운 상자(`surface.2`) 안에 둥근 모서리를 따라 휜 안쪽 밑줄을 그려 목록 구분선(`border.control`) 위에 선 두 개가 겹쳐 보였다 → 배경·그림자 없이 `::after` 2px `accent` 선이 `border.default` 구분선 위에 정확히 놓인다. 라이트 장식 경계는 불투명 중간 회색(`border.default` `#6b788c` 4.36:1, `border.strong` `#5b6879` 5.52:1)으로 다크(1.37·1.75)의 세 배 무게였고 컨트롤 경계(4.63)와 구분되지 않았다 → 다크처럼 반투명 잉크(`rgba(12,18,28,α)` α 0.07·0.12·0.20, `surface.raised` 위 1.15·1.29·1.55), `border.control`은 α 0.50(3.40~3.51, 3:1 유지). 배지 칩은 `surface.raised`에 섞던 색을 부모 표면 위 반투명 색으로 바꿔 라이트 흰 표면에서도 보이고, 표 머리글은 텍스트 색 쪽으로 한 단계 움직여 라이트에서 본문보다 어둡다. SRS 내부 충돌(FR-THM-002 AC-3 ↔ FR-THM-005 AC-4) 정정. tokens·css minor | FR-THM-002, FR-THM-005, FR-CMP-004, FR-CMP-005, FR-CMP-013, C-020, C-021, C-030, DEV-062 | SRS v1.18(FR-THM-002 AC-3·AC-5, §12.1, §28), PRD v0.12, RTM v0.13, 토큰 명세 v0.16, UI 명세 v0.18, 원장 v0.53, `packages/tokens/src/{palette.light,primitives}.ts`, `packages/css/src/{interaction,components}.css`, 시험(토큰·번들·브라우저), Changeset(tokens·css minor) | closed |
| CR-066 | 2026-10-22 | design | 사용자 지시 (2026-10-22): "라이트 배경색과 그림자도 개선해" — CR-065가 범위 밖으로 남긴 후속 | **라이트 표면을 밝고 덜 탁하게, 라이트 그림자를 두 층으로 바꾼다. 요구사항은 바뀌지 않는다.** 라이트 `surface.*`를 같은 220° 색상각·같은 서열로 두되 상대 휘도 구간을 `[0.84, 1.00]` → `[0.88, 1.00]`으로 올리고 채도를 낮췄다(`surface.base` `#e8ecf2` → `#eff1f5`). 라이트 `elevation.*`는 다크의 넓은 블러 하나를 alpha만 낮춰 쓰던 것을, 짧은 접촉 그림자 + 옅은 주변 그림자 두 층으로 바꿨다(밝은 바탕에서 넓은 블러는 회색 번짐으로 읽혔다). 대비는 올라가기만 했다(244/244, 라이트 최저 `focusRing`/`surface.base` 3.30 → 3.42). tokens minor | FR-THM-002, FR-THM-005 | 토큰 명세 v0.17(4절 primitive, 5절, 6.1·6.3·6.3.1·6.4·6.5, 8.2 라이트 열 24행), 원장 v0.54, `packages/tokens/src/{palette.light,primitives}.ts`, 시험, Changeset(tokens minor) | closed |
| CR-067 | 2026-10-22 | correction + scope | 사용자 지시 (2026-10-22): "탭 선택 시 아직도 아래쪽 테두리 지는게 어색하다 다른 디자인 시스템들의 탭 컴포넌트를 참조해봐 그리고 그에 따라 우리것도 개선하자" | **기본 Tabs를 아래 테두리 없는 세그먼트형으로 바꾸고, 밑줄형은 `Tabs.List variant="line"`으로 남긴다.** shadcn/ui·Radix Themes·Mantine·Primer의 공개 소스를 비교했다. 같은 자리의 패널을 바꾸는 탭은 shadcn 기본·Radix SegmentedControl·Mantine `pills`처럼 트랙 안의 떠오른 알약으로, 페이지 단위 이동은 Radix Tabs·Mantine `default`·Primer UnderlineNav처럼 밑줄로 그린다. 세그먼트형: `surface.base` 트랙, `surface.elevated` 선택 알약 + `border.default` 고리, 굵기 고정(500), 구분선·표시선 없음. 밑줄형: CR-065 모양 유지. FR-CMP-013 AC-6 정정(SRS §29). react·css minor | FR-CMP-013 | SRS v1.19(§29), PRD v0.13, RTM v0.14, UI 명세 v0.19, API 계약 v0.13, 원장 v0.55, `packages/react/src/{interaction,index}.tsx`, `packages/css/src/interaction.css`, 시험, 카탈로그·지침, API 리포트, Changeset(react·css minor) | closed |
| CR-068 | 2026-10-23 | correction + scope | 사용자 지시 (2026-10-23): "1번 2번 둘 다 CR로 보강해서 진행해" — 품질 평가 권고 1(시각 회귀 확대) | **시각 회귀를 공개 컴포넌트 전부(67개) × 두 테마의 정지 상태와 오버레이 11개의 열린 상태로 넓히고, 이미 구현된 FR-QA-004의 `deferred` 상태를 `approved`로 정정한다.** 대표 12개만 비교하던 탓에 Tabs 모양 문제가 시험이 아니라 사용자 눈으로 세 번 발견됐다. 목록은 `component-meta.json`에서 읽어 기준 이미지 없는 새 컴포넌트가 실패하게 하고, 시계를 고정한다. 기준 이미지 27 → 159장 | FR-QA-004 | SRS v1.20(§30, FR-QA-004 상태·요구사항·AC-1·AC-5, §4.1·§4.2·§13), PRD v0.14, RTM v0.15, QA 체크리스트 v0.7, 비동기 작업 v0.9·프런트엔드 v0.6·관측성 v0.4, 검증 계획 v0.10, 로드맵 v0.4, 원장 v0.56, `apps/docs/visual/visual.spec.ts`, 기준 이미지 | closed |
| CR-069 | 2026-10-23 | scope | 같은 지시 — 품질 평가 권고 2(`component.css` 통합 가이드) | **reset 없는 `component.css`를 쓰는 소비자에게 전역 요소 규칙을 `cdt`보다 먼저 선언한 레이어에 두라고 안내하고, 그 패턴을 브라우저 시험으로 고정한다.** 첫 소비자 agent-ai-platform에서 레이어 밖 `font: inherit`가 Conductor 버튼·탭·입력 29개의 굵기·크기를 지운 일(그 저장소의 DS-PILOT-21)이 근거다. FR-CSS-001 AC-5 추가. css patch(README) | FR-CSS-001 | SRS v1.20(§30, FR-CSS-001 AC-5), PRD v0.14, RTM v0.15, IA v0.10·와이어프레임 v0.11(W-002), 원장 v0.56, `packages/css/README.md`, `apps/docs/src/getting-started.tsx`, `e2e/guides.spec.ts`, `packages/react/src/testing/consumer-layers.browser.test.tsx`, `vitest.a11y.config.ts`, Changeset(css patch) | closed |
| CR-070 | 2026-10-23 | correction | 사용자 지시 (2026-10-23): "LCP 예산 측정 안정화 CR도 진행해" | **Lighthouse LCP 게이트를 배포 대상과 같은 gzip 전송으로 잰다.** 측정용 정적 서버가 압축하지 않아 첫 페인트가 CSS 127KB·HTML 47KB의 Fast 3G 전송에 묶였고, 문서 사이트가 커지며 p75가 1,917ms(CR-017)에서 2,476ms(main)까지 밀려 무관한 PR이 2503~2509ms로 실패했다. 서버를 `scripts/static-server.mjs`로 떼어 gzip·`Vary`·SPA 폴백을 시험하고, 자원별 전송 바이트와 90% 여유 경고를 출력한다. 배포 잡이 Pages의 gzip 전송을 확인한다. 예산·스로틀·7회 p75는 그대로 | NFR-001 | SRS v1.21(§31, NFR-001 측정 방법), PRD v0.15, RTM v0.16, 프런트엔드 v0.7, 검증 계획 v0.11, 원장 v0.57, `scripts/static-server.mjs`·`.test.mjs`, `scripts/check-lighthouse.mjs`, `.github/workflows/deploy-docs.yml` | closed |
| CR-071 | 2026-10-23 | correction + scope | 사용자 지시 (2026-10-23): "1번 CR로 진행해" — 품질 재평가 권고 1(강제 색 모드) | **강제 색 모드(Windows 고대비)에서 포커스와 상태 표시가 사라지지 않게 한다.** 그 모드는 배경과 `box-shadow`를 지우는데, Conductor는 포커스 링과 대부분의 선택 표시를 그 둘로 그렸다. 실측에서 키보드 포커스가 Button·Switch·Checkbox·Radio·ToggleGroup·Pagination·Collapsible에서, 상태가 Switch·Radio·Meter·ToggleGroup·Pagination·Timeline과 목록·메뉴 강조 항목에서 사라졌다. 포커스 규칙의 `outline: none`을 투명 외곽선으로 바꾸고, 상태를 시스템 색으로 다시 그린다. 평소 화면은 바뀌지 않는다. FR-CSS-002 AC-3·FR-CMP-013 AC-6 정정, FR-A11Y-001 AC-5·FR-A11Y-003 AC-5·FR-QA-004 AC-6 추가, §4 고대비 제외 문구 명확화. css patch | FR-CSS-002, FR-A11Y-001, FR-A11Y-003, FR-CMP-013, FR-QA-004 | SRS v1.22(§32, §4, NFR-003), PRD v0.16, feature v0.10, 용어집 v0.7, RTM v0.17, 컴포넌트 명세 v0.20, QA 체크리스트 v0.8, 프런트엔드 v0.8, 비동기 작업 v0.10, 검증 계획 v0.12, 원장 v0.58, `packages/css/src/*.css` 6개, `apps/docs/src/styles/base.css`, `packages/css/test/bundle.test.ts`, `apps/docs/e2e/forced-colors.spec.ts`, `apps/docs/visual/visual.spec.ts` + 기준 이미지 9장, Changeset(css patch) | closed |
| CR-072 | 2026-10-24 | correction | 사용자 결정 (2026-10-24): "DEV-063은 CI에 문서 E2E 잡 추가로 진행해" | **문서 사이트 Playwright E2E를 PR·main CI 잡(JOB-CI-005)으로 실행한다.** 검증 계획은 처음부터 이 검사를 PR 게이트로 적었지만 실행하는 잡이 없었다(DEV-048·DEV-063). `ci.yml`에 `docs e2e` 잡, 루트 `pnpm test:e2e`, Playwright `forbidOnly`·실패 trace를 두고, 30초 기본 한도에 걸리던 화면 전체 Tab 순서 시험의 한도를 90초로 둔다. 패키지 변경 없음 | NFR-003, FR-DOC-001~007 | SRS v1.23(§33, NFR-003), 비동기 작업 v0.11(JOB-CI-005), 검증 계획 v0.13, 프런트엔드 v0.9, 보안 v0.8, 시스템 v0.4, 인프라 운영 v0.10, 구현 요청 v0.4, 원장 v0.59(DEV-048·DEV-063 closed), `.github/workflows/ci.yml`, `package.json`, `apps/docs/playwright.config.ts`, `apps/docs/e2e/screens.spec.ts` | closed |
| CR-073 | 2026-10-24 | correction | 사용자 지시 (2026-10-24): "그대로 남은 한계를 개선하기 위해 추천 순서대로 작업 진행 하라" — 품질 재평가 권고 1 | **문서 사이트 컴포넌트 페이지에서 넓은 예제가 좁은 폭에 잘리던 문제를 고친다.** `.docs-stage > .docs-preview`에 `min-width: 0`이 없어, 800px Table 예제가 미리보기를 스테이지 밖으로 넓히고 스테이지의 `overflow: hidden`에 잘렸다. 폭 약 850px 미만에서 표 오른쪽에 닿을 수 없었다(DEV-064). 67개 페이지를 320px에서 검사하는 E2E를 더한다 | FR-DOC-003 | `apps/docs/src/styles/catalog.css`, `apps/docs/e2e/catalog.spec.ts`, QA 체크리스트 v0.9, 원장 v0.60(DEV-064) | closed |
| CR-074 | 2026-10-24 | scope | 사용자 지시 (2026-10-24): "그대로 남은 한계를 개선하기 위해 추천 순서대로 작업 진행 하라" — 품질 재평가 권고 2 | **오른쪽→왼쪽(RTL) 문서를 지원한다.** Radix가 방향을 받지 못해 Tabs·RadioGroup·ToggleGroup·Select가 RTL 문서에서 `dir="ltr"`로 그려지고 화살표 키가 거꾸로 움직였고, 코드·키 캡이 양방향 알고리즘에 재배열됐고, Switch 손잡이·모바일 내비게이션·토스트 퇴장이 물리 방향이었다. FR-CSS-006을 신설하고 `DirectionProvider`·`useDirection`을 export한다 | FR-CSS-006 (신설) | SRS v1.24(§34), PRD v0.17, 용어집 v0.8, RTM v0.18, UI 컴포넌트 명세 v0.21, API 계약 v0.14(API-CMP-013), 프런트엔드 v0.10, 보안 v0.9, QA 체크리스트 v0.10(QA-218~220), 검증 계획 v0.14, 원장 v0.61, `packages/css/src/*`, `packages/react/src/direction.tsx`, `apps/docs/src/getting-started.tsx` | closed |
| CR-075 | 2026-10-24 | scope | 사용자 지시 (2026-10-24): "그대로 남은 한계를 개선하기 위해 추천 순서대로 작업 진행 하라" — 품질 재평가 권고 3 | **1.0의 공개 계약·검출·폐기 절차·품질 게이트·실사용 검증을 정한다.** SRS에 1.0 기준이 없어, 소비자가 버전만으로 깨질 수 있는 변경을 알 수 없었다. FR-DX-006을 신설하고, 사용자 결정이 필요한 넷을 OD-005 ~ OD-008로 연다. 1.0을 발행하지 않는다. 기준과 CI를 대조하다 NFR-005 매트릭스 공백을 DEV-065로 등록했다 | FR-DX-006 (신설), NFR-005 | SRS v1.25(§35, §14), PRD v0.18, 용어집 v0.9, RTM v0.19, API 계약 v0.15(§6.5), 로드맵 v0.5(REL-005), 검증 계획 v0.15(§1.0 준비도), 원장 v0.62(DEV-065) | closed |
| CR-076 | 2026-10-24 | scope | 사용자 결정 (2026-10-24): "OD-005 ~ 008까지 모두 너의 추천대로 진행하라 그리고 WP-041 042도 진행" | **1.0 기준의 미결정 넷을 닫고, 공개 표면 검출과 호환성 매트릭스를 CI에 둔다.** OD-005 소비자 한 곳·4주·재정의 0건, OD-006 같은 이름의 시각 변경은 minor, OD-007 기본 단위 6종(FR-CMP-017 신설), OD-008 1.0부터 lockstep. WP-041: 공개 표면 기준 **public-surface.txt**와 `check:api` 대조. WP-042: consumers·cross-browser CI 잡. 낡은 소비자 검사 스크립트를 고쳤다(DEV-067) | FR-DX-006, FR-CMP-017 (신설), NFR-005 | SRS v1.26(§14.1, §35, §36), PRD v0.19, RTM v0.20, UI 컴포넌트 명세 v0.22(C-093 ~ C-098), API 계약 v0.16(API-CMP-014, §6.5), 비동기 작업 v0.12(JOB-CI-006·007), 프런트엔드 v0.11, QA 체크리스트 v0.11(QA-221 ~ 223), 로드맵 v0.6, WP v0.17(WP-044), 검증 계획 v0.16, 원장 v0.64(DEV-067), `scripts/*`, `etc/public-surface.txt`, `.github/workflows/ci.yml`, `apps/docs/e2e-cross/*` | closed |
| CR-077 | 2026-10-25 | scope | 사용자 지시 (2026-10-24): "WP-043 실사용 검증 진행해" | **소비자 재정의를 판정하고, 결함을 가리킨 셋을 1.0 전에 고친다.** agent-ai-platform 재정의 13규칙 중 7규칙(`.cdt-btn` 배치)은 앱 고유, 6규칙은 결함 셋: 에이전트·시스템 턴 본문이 내용 폭으로 줄었다, 다른 참여자를 나타낼 `from`이 없었다, 포커스를 받은 main이 링을 그렸다. `participant` 역할, 행 전체 폭 본문, main 무표시로 고친다. CLI 옵션을 공개 표면 기준에 더하고(AC-1 ⑦), FR-CMP-010~013을 원장 §3으로 옮긴다. 다음 릴리스(css·react 0.18.0)를 1.0 후보로 둔다 | FR-CMP-016, FR-CMP-009, FR-A11Y-001, FR-DX-006 | SRS v1.27(§37), PRD v0.20, RTM v0.21, UI 컴포넌트 명세 v0.23(C-070, C-083), API 계약 v0.17(API-CMP-012, 버전 정책 2항), QA 체크리스트 v0.13(QA-225 ~ 227), 로드맵 v0.7, WP v0.18(WP-043 진행), 검증 계획 v0.18(1.0 준비도), 원장 v0.66(§3, §5.2), `packages/react`, `packages/css`, `scripts/*`, `etc/public-surface.txt`, 시각 기준 2장 | closed |
| CR-078 | 2026-10-25 | scope | 사용자 지시 (2026-10-25): "너의 권장 조건대로 진행하도록하고, 다양한 브라우저 검증까진 할필요없다 다만 상용 서비스 전에 알아야 할 위험 중 6번 7번을 우선 진행한다" + 질의 응답(ContextMenu·Slider·Tree, "추가만이면 기간 유지") | **1.0 전에 ContextMenu·Slider·Tree를 더하고, 낡은 원장 제약을 정리하고, 운영 사용 안내를 둔다.** FR-CMP-018 신설(C-099~C-101), FR-DX-006 AC-6에 1.0 범위로 추가, OD-007 일부 앞당김(FileUpload는 1.0 이후). 질의에서 고른 필터 칩은 FR-CMP-010에 이미 있어 만들지 않는다. Tree는 Headless Tree에 위임(ADR-004 보강). 추가만 있는 minor는 1.0 실사용 기간을 끊지 않는다(검증 계획 운영 가정). 원장 §5의 해소된 제약 3줄 정리, DEV-049 재확인, `SECURITY.md`, README 운영 안내 | FR-CMP-018 (신설), FR-DX-006, FR-CMP-010(정정 기록) | SRS v1.28(§14.1 OD-007 주석, §38), PRD v0.21, RTM v0.22, UI 컴포넌트 명세 v0.24(C-099~C-101), API 계약 v0.18(API-CMP-015), ADR v0.5(ADR-004 보강), 보안 아키텍처 v0.10(3.1), QA 체크리스트 v0.14(QA-228~230), 로드맵 v0.8, WP v0.19(WP-045), 검증 계획 v0.20, 원장 v0.68(§3, §5, WP-045, DEV-049), CLAUDE.md(C-ID 범위), `packages/react`, `packages/css`, `apps/docs`, `SECURITY.md`, `README.md` | closed |
| CR-079 | 2026-10-29 | scope | 사용자 지시 (2026-10-29): "2026-10-29 기준 최근 디자인 시스템에 업데이트가 있었다 그걸 기준으로 다시 분석해" → "그래서 부족한 부분이 확인된게 있다면 개선 진행해라" | **PR 조사 시제품의 0.19.0 재분석에서 확인된 공백 중 1.0 실사용 기간을 끊지 않는 것을 고친다.** CommandPalette IME 확정 Enter 차단, `Command.description`·`disabledReason`, `DataTable fit="columns"`, 토큰 `workbench.stickyOffset`, `RelationEdge.inferred`, `RelationGraph layout="focus"`, 문서 워크벤치 예제의 뒤로 가기 복원(소비자 참조 구현). 기존 시각을 바꾸는 항목(선택 레일, 입력 배경 통일, 그래프 라벨 겹침, 셀 줄바꿈)은 1.0 뒤로 미룬다 | FR-CMP-010, FR-CMP-011, FR-CMP-014 | SRS v1.29(§39), PRD v0.22, RTM v0.23, 토큰 명세 v0.18, UI 컴포넌트 명세 v0.25, QA 체크리스트 v0.15(QA-231~235), API 계약 v0.19, WP v0.20(WP-046), 검증 계획 v0.21, 원장 v0.69(§3, §5, WP-046), `packages/tokens`, `packages/css`, `packages/react`, `apps/docs` | closed |
| CR-080 | 2026-11-18 | scope | 사용자 지시 (2026-11-18): "agent-ai-platform은 그냥 두고 design-systemㄹ 개선하자" + 질의 응답(보안 권고 정리, CR-079 시각 개선 4건, 의존성 갱신과 Tree 타이프어헤드, FileUpload 모두; "지금 하고 기간 재시작") | **개발 도구 보안 권고를 0건으로, 런타임 의존성을 최신 묶음으로 올리고, Tree 타이프어헤드와 FileUpload를 더하고, CR-079가 미룬 시각 개선 4건을 넣는다. 기존 시각이 바뀌어 이 릴리스가 새 1.0 후보다.** FR-CMP-019 신설(C-102), FR-CMP-018 AC-5, FR-CMP-005 AC-7, FR-CMP-007 AC-6, FR-CMP-010 AC-9, FR-CMP-011 AC-7, FR-DX-006 AC-6 보강 | FR-CMP-019(신설), FR-CMP-018, FR-CMP-005, FR-CMP-007, FR-CMP-010, FR-CMP-011, FR-DX-006 | SRS v1.30(§1, §14.1 OD-007 주석, §38 예외 열, §40), PRD v0.23, RTM v0.24, UI 컴포넌트 명세 v0.26(C-102, 결정 3건), 토큰 명세 v0.19, QA 체크리스트 v0.16(QA-236~241), API 계약 v0.20(API-CMP-016), ADR v0.6(ADR-004 보강), 보안 아키텍처 v0.11(3.1, 3.2), 로드맵 v0.10, WP v0.21(WP-047, WP-043 선행), 검증 계획 v0.22, 원장 v0.70(§3, §5, WP-047, WP-043, DEV-068), CLAUDE.md(C-ID 범위), `package.json`, `packages/*`, `apps/docs`, `vitest.a11y.config.ts` | closed |
| CR-081 | 2026-11-20 | correction | 사용자 지시 (2026-11-20): "1번부터 진행해"(개선 점검의 1순위: 시각 기준 이미지를 CI 고정 컨테이너에서 갱신하는 수동 잡) | **시각 회귀 기준 이미지 갱신을 고정 컨테이너에서 하는 수동 CI 잡(JOB-CI-008)을 둔다.** Docker와 고정 Chromium이 없는 세션이 기준 이미지를 컨테이너 밖에서 만든 일이 네 번(DEV-045·056·059·068) 되풀이됐다. `visual-baselines.yml`(workflow_dispatch, 기본 브랜치 거부, 스냅샷 PNG만 커밋, 새 커밋에 CI 디스패치)과 `ci.yml`의 `workflow_dispatch` 트리거. 패키지 변경 없음 | FR-QA-004 | SRS v1.31(§41), PRD v0.24, RTM v0.25, QA 체크리스트 v0.17(QA-242), 비동기 작업 v0.13(JOB-CI-008), 관측·신뢰성 v0.5(§7 5단계), 보안 아키텍처 v0.12(4절), 로드맵 v0.11, WP v0.22(WP-048), 원장 v0.72(§3 FR-QA-004, WP-048), `.github/workflows/visual-baselines.yml`, `.github/workflows/ci.yml`, `scripts/test-visual.mjs` | closed |
| CR-082 | 2026-11-23 | implementation | 사용자 지시 (2026-11-23): "2번 진행해"(개선 점검의 2순위: 1.0 발행 준비) | **1.0.0 발행을 미리 준비한다: 개발 빌드 폐기 경고 장치(FR-DX-006 AC-3), 1.0 major changeset의 마이그레이션 노트 초안, `fixed` 전환 절차와 그 리허설.** 리허설에서 `fixed` 그룹은 changeset이 없는 패키지도 함께 올리고 그 CHANGELOG에 빈 버전 제목을 남겼다. FR-DX-005 AC-3("변경 이력 항목이 없는 패키지는 버전이 오르지 않는다")은 OD-008("이후에도 같은 버전으로 낸다")과 1.0.0부터 함께 성립할 수 없어 0.x로 한정한다. 발행 dist는 바이트 단위로 같다 | FR-DX-005, FR-DX-006 | SRS v1.33(FR-DX-005 AC-3, §42), PRD v0.25, RTM v0.26, ADR v0.8(ADR-010), API 계약 v0.21(§6), 인프라 운영 v0.12(§6 8항), 검증 계획 v0.25(§1.0 준비도 AC-3·AC-4·AC-7), WP v0.25(WP-043), 원장 v0.74(§3 FR-DX-005·FR-DX-006, WP-043, CR-082 절), `packages/react/src/deprecation.ts`, `packages/react/src/testing/deprecation.test.ts`, 원장 v0.76(DEV-069, DEV-070), `.changeset/internal-deprecation-helper.md`, `.github/workflows/ci.yml` | closed |
| CR-083 | 2026-11-25 | correction | 사용자 지시 (2026-11-25): "timeout-minutes PR 진행해" | **교차 브라우저 잡(JOB-CI-007)에 작업 목록의 10분 타임아웃을 건다.** 2026-11-24 main CI #329에서 브라우저 내려받기가 18분 멈췄고, 잡에 제한이 없어 GitHub 기본값 6시간까지 실행기를 붙잡을 수 있었다. 작업 목록의 다른 잡 타임아웃도 워크플로에 걸려 있지 않다(DEV-071) | JOB-CI-007, NFR-005 | 비동기 작업 v0.15(§2.8c), 원장 v0.77(DEV-071, CR-083 절), `.github/workflows/ci.yml` | closed |
| CR-084 | 2026-11-25 | correction | 사용자 지시 (2026-11-25): "DEV-071 권장안대로 진행해" | **모든 워크플로 잡에 `timeout-minutes`를 걸고, 작업 목록의 타임아웃을 실제 잡 시간에 맞춘다.** verify 20분, docs e2e 15분, consumers 15분, visual 10분(목록 3분에서), visual-baselines 20분, release version 10분·publish 15분(목록 5분에서), deploy-docs 15분. 문서 E2E는 목록 10분에서 15분. verify 안의 단계 값은 단계 예산으로 명시한다. DEV-071을 닫는다 | JOB-CI-002~008, JOB-REL-001, JOB-BUILD-001~004 | 비동기 작업 v0.16(§2 머리말과 표), 원장 v0.78(DEV-071, CR-084 절), `.github/workflows/ci.yml`·`release.yml`·`deploy-docs.yml`·`visual-baselines.yml` | closed |
| CR-085 | 2026-11-25 | correction | 사용자 지시 (2026-11-25): "DEV-070 권장안대로 진행해" | **DEV-070을 제품 결함이 아닌 CI 첫 로드 지연으로 정정하고, 교차 브라우저 스모크의 첫 라우트 대기를 15초로 둔다.** PR #111 WebKit 잡에서 첫 라우트가 청크 도착 약 5.3초 뒤에 그려져 5초 대기를 넘겼다(trace 마지막 스냅숏에 `.docs-preview` 7개). 로컬 WebKit 첫 로드 780회(CPU 부하 포함)는 0.4 ~ 0.9초, 멈춤 0회 | DEV-070, JOB-CI-007, NFR-005, FR-DX-006 AC-4 | 비동기 작업 v0.17(§2.8c), 검증 계획 v0.26(AC-4), WP v0.26(WP-043), 원장 v0.80(DEV-070, CR-085 절), `apps/docs/e2e-cross/engines.spec.ts` | closed |
| CR-086 | 2026-11-25 | correction | 사용자 지시 (2026-11-25): "권장 순서대로 진행해"(개선 점검 1·2순위) | **audit 제외(DEV-049)를 지우고, 메뉴 Escape 접근성 시험의 경쟁 상태를 없앤다.** 제외 없이도 `pnpm audit --audit-level high`가 0건이다. 메뉴 시험은 포커스가 메뉴 안으로 옮겨진 뒤 키를 누른다(#112 node 22에서 Escape 뒤 메뉴가 남은 1회) | NFR-002, FR-A11Y-002, DEV-049 | 보안 아키텍처(4절), 검증 계획 v0.27(§3 audit, AC-4), WP v0.27(WP-043), 원장 v0.82(DEV-049, CR-086 절), `package.json`, `SECURITY.md`, `packages/react/src/testing/a11y.browser.test.tsx`, `.changeset/internal-a11y-menu-test.md` | closed |
| CR-087 | 2026-11-25 | correction | 사용자 지시 (2026-11-25): "권장 순서대로 진행해"(개선 점검 3순위) | **워크플로 액션을 Node 24로 도는 최신 메이저로 올린다.** 모든 잡이 "Node.js 20 is deprecated … forced to run on Node.js 24" 경고를 냈다. checkout v7, setup-node v7, upload-artifact v7, upload-pages-artifact v5, configure-pages v6, deploy-pages v5, pnpm/action-setup v6. changesets/action은 v2의 입력·동작 변경 때문에 v1을 유지한다 | JOB-CI-001~008, JOB-REL-001 | 원장 v0.82(CR-087 절), `.github/workflows/*.yml` | closed |
| CR-088 | 2026-11-26 | correction | 사용자 결정 (2026-11-26): 개발 도구 메이저 중 Node 22 이상만 지원하는 도구의 처리로 "소비자는 Node 20 유지" | **소비자 Node 20 약속은 두고, 저장소 개발·verify 매트릭스를 Node 22·24로 옮긴다.** vitest 5, tsup 9, changesets 3, jsdom 31, size-limit 14의 `engines.node`가 Node 22 이상이다. NFR-005의 Node 20 측정은 consumers 잡(JOB-CI-006)이 Node 22로 만든 tarball과 토큰 CLI를 Node 20에서 돌리는 방식으로 바꾼다 | NFR-005, FR-DX-006 AC-4, JOB-CI-006 | SRS v1.34(NFR-005, §43), RTM v0.27, 시스템 아키텍처 v0.5, 인프라 운영 v0.13(§4), 비동기 작업 v0.18(§2.8b), 검증 계획 v0.28, 원장 v0.84(CR-088 절), `.github/workflows/*.yml`, `package.json` `engines`, `README.md` | closed |
| CR-089 | 2026-11-27 | correction | 사용자 지시 (2026-11-25): "권장 순서대로 진행해"(개선 점검 4순위, 개발 도구 메이저) | **개발 도구를 최신 메이저로 올린다. 도구마다 PR 하나로 하고, 각 PR은 발행 산출물(`dist`)이 바뀌지 않음을 보인다.** 첫 PR은 eslint 10(@eslint/js 10, globals 17, typescript-eslint 8.74). 이어서 vite 8·@vitejs/plugin-react 6, vitest 5, tsup 9, TypeScript 7, Playwright 1.65, changesets 3, size-limit 14, jsdom 31, @types/node | NFR-002, NFR-005, ADR-009 | 보안 아키텍처 §3.2, 원장 v0.85(CR-089 절), `package.json`, `pnpm-lock.yaml` | open |
| CR-090 | 2026-12-01 | correction | 사용자 지시 (2026-11-25): "권장 순서대로 진행해"의 개발 도구 갱신 중 발견. 릴리스 audit 게이트(NFR-002) 유지 | **새로 공개된 보안 권고 4건을 정리해 `pnpm audit --audit-level high`를 0건으로 되돌린다.** `cross-spawn` 7.0.6(critical, GHSA-ghv9-86vm-4v8m, `@changesets/cli` 2.31.0 경로)은 overrides로 7.1.2, 문서 사이트 `react-router` 7.18.2(high GHSA-2rq8-3rm6-2w8f·GHSA-qhgm-jj2j-75wj, moderate GHSA-mjj8-rxh9-q8f5)는 `react-router-dom` ^7.18.7과 override 7.18.7 | NFR-002, JOB-REL-001 | 보안 아키텍처 §3.2, 원장 v0.88(CR-090 절), `package.json` overrides, `apps/docs/package.json`, `pnpm-lock.yaml` | closed |
| CR-091 | 2026-12-01 | correction | DEV-073 (Deploy Docs run 126 실패, 2026-12-01). 배포 잡 신뢰성 | **Pages artifact가 run의 artifact 목록에 보일 때까지 기다린 뒤 배포한다.** `deploy-pages`가 업로드 약 0.5초 뒤 목록을 한 번 조회해 `github-pages`를 찾지 못하는 실패가 v4(run 114·118·120)와 v5(run 126)에서 되풀이됐다. 재실행은 artifact가 중복돼 다시 실패한다 | DEV-073, JOB-BUILD-004, FR-DOC-001 | 비동기 작업 v0.19(§2 머리말), 원장 v0.88(DEV-073, CR-091 절), `.github/workflows/deploy-docs.yml` | closed |
| CR-092 | 2026-12-15 | correction | 사용자 결정 (2026-12-15): "release.yml publish job의 Node 고정 버전을 22.14.0에서 22.22.x로 올려 주세요. 이 변경만 담은 작은 PR로 먼저 올리고, 다음 0.x 발행에서 확인되면 그때 tsup 9, jsdom 31, size-limit 14 업그레이드를 진행" | **publish 잡의 Node 고정을 22.14.0 → 22.24.0으로 올린다.** 이 잡은 `pnpm build`를 돌리는데, CR-089의 남은 도구 중 tsup 9(`^22.18.0`), jsdom 31(`^22.22.2`), size-limit 14(`^22.19.0`)가 22.14.0을 지원하지 않는다. OIDC 최소 조건(Node 22.14.0/npm 11.5.1, CR-022)은 그대로 충족한다 | JOB-REL-001, NFR-002 | 인프라 운영 v0.14(§4), 원장 v0.90(CR-092 절), `.github/workflows/release.yml` | closed |
| CR-093 | 2026-12-15 | correction | 사용자 결정 (2026-12-15): #128 다음에 "ws 취약점 수정 PR". 릴리스 audit 게이트(NFR-002) 유지 | **새로 공개된 `ws` 권고(high 3)와 `minimatch` 권고(low 1)를 정리해 `pnpm audit`를 0건으로 되돌린다.** 다음 0.x 발행(CR-092 확인)이 audit 게이트에서 막히지 않게 한다 | NFR-002, JOB-REL-001 | 보안 아키텍처 §3.2, 원장 v0.91(CR-093 절), `package.json` overrides, `pnpm-lock.yaml` | closed |
| CR-094 | 2026-12-15 | correction | 사용자 결정 (2026-12-15): DEV-072에 "두 가지 모두 진행해 주세요. css README에 소비자 안내를 넣고, 소비자 매트릭스(JOB-CI-006)에 Vite 8 소비자를 추가해 주세요. Vite 8 fixture에는 README에 적은 설정을 그대로 써서, 안내 내용이 맞는지 CI가 확인하게 해 주세요" | **Lightning CSS가 `:dir()`을 낮추는 소비자 빌드를 안내하고, 그 안내를 CI로 확인한다.** css README에 `Features.DirSelector` 제외 설정을 두고, JOB-CI-006에 그 코드 블록을 그대로 쓰는 Vite 8 소비자와 모든 소비자의 `dir="rtl"` 미러링 검사를 더한다 | DEV-072, FR-CSS-006, NFR-005, JOB-CI-006 | 비동기 작업 v0.20(§2.8b), 검증 계획 v0.32, 원장 v0.92(DEV-072, CR-094 절), `packages/css/README.md`, `scripts/check-consumer.mjs`, `.changeset/css-readme-lightningcss-dir.md` | closed |
| CR-095 | 2026-12-16 | correction | 사용자 지시 (2026-12-16): "권장 순서대로 진행"(개선 점검 1순위, semver 권고) | **새로 공개된 `semver` 권고(moderate 1)를 정리해 `pnpm audit`를 0건으로 되돌린다.** overrides `semver@>=7.0.0 <7.8.6` → 7.8.6 | NFR-002 | 보안 아키텍처 §3.2, 원장 v0.95(CR-095 절), `package.json` overrides, `pnpm-lock.yaml` | closed |
| CR-096 | 2026-12-16 | correction | main CI #394(`2b7e1db`) verify(node 24) 실패 | **RadioGroup 키보드 접근성 시험의 경쟁 상태를 없앤다.** Radix는 화살표 keydown 뒤 `setTimeout`으로 포커스를 옮기고, 포커스가 들어올 때 화살표 키가 아직 눌려 있어야 radio를 선택한다. 시험이 키를 누르자마자 떼면 keyup이 먼저 와 선택이 일어나지 않을 수 있다. 시험 단계가 값이 바뀔 때까지 ArrowDown을 누른 채로 두고 그 뒤에 뗀다 | FR-A11Y-002, JOB-CI-002 | 원장 v0.97(CR-096 절), `packages/react/src/testing/a11y-scenarios.tsx`, `packages/react/src/testing/a11y.browser.test.tsx`, `.changeset/internal-a11y-radio-test.md` | closed |
| CR-097 | 2026-12-17 | correction | 사용자 지시 (2026-12-17): "CR-096을 닫는 문서 정리 PR"에서 #135 커밋 `b592204`가 실수로 넣은 디버그 스크린숏 2장 삭제, `.gitignore` 필요 여부 확인 | **Vitest 산출물이 저장소에 다시 들어오지 않게 한다.** `packages/react/.vitest/attachments/` 아래 PNG 2장(CR-096 임시 재현 시험의 실패 스크린숏)을 지우고, 루트 `.gitignore`에 `.vitest/`를 더한다 | NFR-005, FR-A11Y-002 | 원장 v0.98(CR-097 절), `.gitignore`, `.changeset/internal-remove-vitest-attachments.md` | closed |
| CR-098 | 2026-12-17 | 소비자 검증 (기록) | 사용자 지시 (2026-12-17): "판정 기록 요청"(AC-5 관찰 기간 2026-11-19 ~ 12-17 종료) | **FR-DX-006 AC-5를 판정해 기록한다.** agent-ai-platform main의 Conductor 재정의를 다시 모아 원장 §5.2와 대조하고, 1.0 준비도 AC-5 행을 `충족`으로 바꾼다. 1.0 발행은 이 CR 밖이다 | FR-DX-006, WP-043 | 원장 v0.99(§5.2 판정, WP-043 행, CR-098 절), 릴리스 검증 계획 v0.34(1.0 준비도 AC-5 행), RTM v0.28(FR-DX-006 행) | closed |
| CR-099 | 2026-12-18 | implementation (발행 준비) | 사용자 지시 (2026-12-18): "발행 PR 초안 요청" — 1.0 발행 PR을 draft로, 병합·npm 발행 없음 | **인프라 운영 §6 8항의 1.0 발행 PR을 연다.** `.changeset/config.json`의 `linked`를 `fixed`로 옮기고, 세 패키지 major changeset **conductor-1-0-0**(초안 + 초안 뒤 변경인 Lightning CSS 안내 한 줄)을 더하고, **.changeset/README.md**를 `fixed`로 고친다 | FR-DX-006 AC-7, FR-DX-005 AC-3·AC-4, WP-043 | `.changeset/config.json`, `.changeset/conductor-1-0-0.md`, `.changeset/README.md`, 검증 계획 v0.35(AC-6·AC-7 행), 원장 v1.00(WP-043 행, CR-099 절), RTM v0.29 | closed |

유형: `scope`(범위 변경), `design`(설계 변경), `implementation`(구현 편차 DEV-### 처리), `correction`(문서 오류 수정)

## 4. 게이트 통과 기록

| 게이트 | 날짜 | 결과 | 근거 |
| --- | --- | --- | --- |
| Intake 게이트 | 2026-07-10 | pass | 제품명·slug·대상 사용자·목표·제외 범위·제약·OD-001~004·초기 용어집 확정. 사용자 인터뷰 4문항 응답으로 이름/산출물/테마/스타일 엔진 결정 |
| SRS 게이트 | 2026-07-10 | pass | FR 49개 전부 전체 블록(EARS·AC·검증 방법·관련 ID·예외 처리). `validate_srs_prd_env.py` vague-term 경고 0건, 중복 ID 0건. In/Conditional/Out of Scope 모두 비어 있지 않음. NFR-001~005 정량화 완료. 상태를 `review`로 승격 |
| 추적성 게이트 | 2026-07-10 | pass | 승인 FR 49개 전부가 매트릭스에 등장. UI 직접 노출이 없는 FR은 `SFC-PKG`/`SFC-CLI`/`SFC-CI`/`SFC-REL` 비-UI 표면 지정. 매트릭스의 화면 ID W-001~W-050이 IA에 선언됨 |
| 파생 UI 게이트 | 2026-07-10 | pass | IA가 화면 ID 12개를 선언한 뒤 wireframe/flow/state/component/tokens/QA가 이를 참조. 상태 매트릭스가 이 제품에 존재하지 않는 상태(no_permission, auth_expired)를 사유와 함께 `해당 없음`으로 처리. 토큰 문서가 시맨틱 값만 사용 |
| 아키텍처 게이트 | 2026-07-10 | pass | 고위험 FR(FR-THM-004, FR-A11Y-004, FR-DX-003)이 빌드 파이프라인·CI 잡·패키지 계약에 매핑. 스택 결정 ADR-001~010 기록. 안정화된 API(API-PKG-001~003, API-TOK-001~003)에 구체적 JSON/TS 예시 포함 |
| 딜리버리 게이트 | 2026-07-10 | pass | REL-001~004 전부가 WP로 분해됨. 각 WP가 FR을 참조하고 체크 가능한 DoD와 검증 명령을 보유. 의존 순환 0건 |
| 핸드오프 게이트 | 2026-07-10 | pass | 사용자가 `srs_final.md`의 `baseline` 승격을 승인했다(v1.0). OD-001·OD-002·OD-004가 CR-005로 종결되어 Must FR을 차단하는 open OD가 0건이다. `validate_srs_prd_env.py --root . --strict`가 오류·경고 0건으로 통과한다. 브리프와 작업 패키지 상태가 SRS baseline과 정합적이다. WP-001은 브리프와 그것이 지목하는 문서만으로 실행 가능하다 |
| REL-004 외부 릴리스 게이트 | 2026-07-17 | pass | version PR #2·main CI·OIDC Release run 29569125471 성공, npm 0.1.0 3종 SLSA provenance v1, npm 롤백 323.8초 후 정상 복구, Pages 실제 롤백 214초·복원 203초, 레지스트리 소비자 `tsc --noEmit` 통과. 태그/peer/docs 편차는 CR-025~027로 해소 |

### baseline 승격 기록

| 문서 | 이전 상태 | 승격 후 | 승인자 | 날짜 |
| --- | --- | --- | --- | --- |
| `docs/10_requirements/srs_final.md` | review (v0.2) | **baseline (v1.0)** | 사용자 | 2026-07-10 |

baseline 이후 `srs_final.md`를 변경하려면 이 문서에 CR을 먼저 등록해야 한다.

## 5. Cascade 기록

CR별로 실제 갱신한 문서 체크리스트를 남긴다.

### CR-001 cascade

- [x] 초기 생성이므로 해당 없음

### CR-002 cascade

- [x] `docs/10_requirements/feature.md` — 기능 후보 44개 + 제외 후보 9개 등록
- [x] `docs/10_requirements/prd.md` — 목표 G-1~G-5, 비목표 NG-1~NG-6, 성공 지표 M-1~M-7, 리스크 R-1~R-7, OD-001~004
- [x] `docs/10_requirements/glossary.md` — 토큰/테마/스타일·컴포넌트/배포·문서 4개 도메인 용어 + 네이밍 규칙 8조
- [x] `docs/10_requirements/srs_final.md` — FR 48개(CR-005의 FR-THM-005 추가로 최종 49개), NFR-001~005, 시나리오 SCN-001~004
- [x] `docs/10_requirements/requirements_screen_traceability_matrix.md` — 정/역 매트릭스
- [x] validator: 구조·추적성 오류 0건, vague-term 경고 0건

### CR-003 cascade

- [x] `docs/20_derived_ui_specs/conductor_product_ia.md`
- [x] `docs/20_derived_ui_specs/conductor_wireframe_spec.md`
- [x] `docs/20_derived_ui_specs/conductor_screen_flow_spec.md`
- [x] `docs/20_derived_ui_specs/conductor_screen_state_matrix.md`
- [x] `docs/20_derived_ui_specs/conductor_ui_component_spec.md`
- [x] `docs/20_derived_ui_specs/conductor_design_system_tokens.md`
- [x] `docs/20_derived_ui_specs/conductor_screen_qa_checklist.md`

### CR-004 cascade

- [x] `docs/30_technical_architecture/conductor_system_architecture.md`
- [x] `docs/30_technical_architecture/conductor_frontend_architecture.md`
- [x] `docs/30_technical_architecture/conductor_backend_architecture.md` (빌드 파이프라인으로 재해석)
- [x] `docs/30_technical_architecture/conductor_api_contracts.md` (패키지 공개 API로 재해석)
- [x] `docs/30_technical_architecture/conductor_data_model.md` (토큰 스키마로 재해석)
- [x] `docs/30_technical_architecture/conductor_async_events_jobs.md` (CI 잡으로 재해석)
- [x] `docs/30_technical_architecture/conductor_security_privacy_architecture.md` (공급망 보안으로 재해석)
- [x] `docs/30_technical_architecture/conductor_infrastructure_operations.md`
- [x] `docs/30_technical_architecture/conductor_observability_reliability.md`
- [x] `docs/30_technical_architecture/conductor_architecture_decision_records.md` (ADR-001~010)
- [x] `docs/40_delivery/*` — REL-001~004, WP 분해, 릴리스 검증 계획, 추적 원장

### CR-005 cascade

- [x] `docs/10_requirements/srs_final.md` — §4.1 In Scope(FR-THM-005 포함), §4.2 Conditional Scope 축소, §9.2 FR-THM-005 신규 블록 + FR-THM-004 예외 처리 갱신, §9.4 FR-CMP-009 상태, §9.8 FR-QA-004 `deferred`, §12.1 대비 검사 정책과 교정 표 신설, §13 우선순위, §14 OD 대장 종결 + §14.1/§14.2
- [x] `docs/10_requirements/prd.md` — §12 OD 대장 종결, §12.1 OD-001이 드러낸 사실
- [x] `docs/10_requirements/requirements_screen_traceability_matrix.md` — FR-THM-005 행 추가, §5.1 NFR → 표면 매트릭스 신설
- [x] `docs/20_derived_ui_specs/conductor_design_system_tokens.md` — `focusRing` 교정, `border.control` 신규, `usage` 분류 확정, 대비 검사 쌍 명세 갱신
- [x] `docs/40_delivery/conductor_implementation_roadmap.md` — REL-001 exit criteria, 의존성 지도, 알려진 제약
- [x] `docs/40_delivery/conductor_work_packages.md` — WP-007 차단 해제 + DoD 확장, WP-023 차단 해제, WP-026 이월 확정
- [x] validator: 구조·추적성 오류 0건

### CR-006 cascade

`srs_final.md`가 `baseline`인 상태에서 수행한 최초의 변경이다. CR을 먼저 등록한 뒤 편집했다.

- [x] `docs/10_requirements/srs_final.md` — §9.2 FR-THM-005 AC-5 분리(`status.queued` = `nonText`, `status.neutralEnd` = `decorative`), §12.1 용도 분류 표 갱신. 버전 v1.0 → v1.1, 상태는 `baseline` 유지
- [x] `docs/20_derived_ui_specs/conductor_design_system_tokens.md` — §8.2 CP-025 제거, §8.4 제외 목록에 `status.neutralEnd` 추가, §8.5 해소 기록, §8.6 요약 갱신
- [x] `docs/40_delivery/conductor_work_packages.md` — WP-007 DoD의 `usage` 분류 항목 갱신
- [x] `docs/40_delivery/conductor_release_validation_plan.md` — REL-001 게이트 항목 갱신
- [x] `docs/40_delivery/conductor_implementation_traceability.md` — 알려진 제약에 다크 종료 상태 점의 시인성 항목 추가
- [x] validator: 구조·추적성 오류 0건, `--strict` 통과

### CR-008 cascade

`baseline` SRS에 대한 두 번째 변경이며, **구현 착수 시점에 발견된 최초의 편차(DEV-001)** 처리다.

- [x] `docs/10_requirements/srs_final.md` — §9.1 FR-TOK-002의 요구사항 문장과 AC-2·AC-3 정정, AC-6 신설, 예외 처리에 동일 계층 별칭 근거 추가. 버전 v1.1 → v1.2, 상태는 `baseline` 유지
- [x] `docs/20_derived_ui_specs/conductor_design_system_tokens.md` — §2.1 계층 표와 규칙 문장 정정 + CR-008 주석, §2.3 참조 목록을 4개 → 5개로 확장하고 각 참조의 방향을 명시
- [x] `docs/30_technical_architecture/conductor_data_model.md` — ENT-TOK-001 불변식 2·3 정정, 불변식 4를 단일 문장으로 통합. 이전 판의 "semantic → semantic 별칭을 component로 재분류한다" 규칙이 `elevation.overlay` / `overlay.shadow`에서 자기모순을 일으킨다는 사실을 기록
- [x] `docs/40_delivery/conductor_work_packages.md` — WP-002 DoD에 동일 계층 별칭 4개의 통과 확인 항목 추가
- [x] `docs/40_delivery/conductor_implementation_traceability.md` — DEV-001 등록 및 종결
- [x] validator: 구조·추적성 오류 0건, `--strict` 통과

**발견 경위.** WP-002 구현 착수 시 코딩 에이전트가 계층 검사기를 작성하며 FR-TOK-002 AC-2를 문자 그대로 구현하려다 FR-THM-001 AC-2가 요구하는 별칭 2개를 만들 수 없음을 발견했다. `conductor_data_model.md`의 재분류 회피안이 `elevation.overlay` / `overlay.shadow` 쌍에서 무너진다는 사실도 같은 과정에서 드러났다. 문서만으로는 잡히지 않고 구현이 시작되어야 드러나는 종류의 결함이다.

### CR-009 cascade

`baseline` 이후 두 번째 편차 처리이자, 요구사항이 아니라 **빌드 인프라**를 고친 최초의 CR이다.

- [x] `.github/workflows/ci.yml` — 단계 순서를 `install → lint → lint:deps → build → typecheck → test`로 변경. 생성된 타입 표면은 생성 전에 검사할 수 없다는 사실을 주석으로 기록. 토큰 빌드가 gitignore되지 않은 파일을 남기지 않는지 확인하는 단계 추가
- [x] `.gitignore` — `packages/tokens/src/tokens.ts`, `packages/tokens/src/breakpoints.ts` 추가. 커밋된 생성물은 두 번째 진실 공급원이 되어 FR-TOK-001을 무력화한다
- [x] `AGENTS.md`, `CLAUDE.md` — 명령 표에 "`typecheck`는 `build` 이후에 실행한다" 명시. 생성 파일을 직접 편집하지 말라는 경고 추가
- [x] `docs/40_delivery/conductor_implementation_traceability.md` — DEV-002 등록 및 종결, FR-DX-001 행 갱신
- [x] 재현 검증: 생성 파일과 전체 `dist/`를 삭제한 상태에서 새 순서의 5개 단계가 전부 exit 0 (빌드 6.5초, 테스트 200/200)
- [x] validator: 구조·추적성 오류 0건, `--strict` 통과

**버려진 첫 번째 해소안.** 처음에는 "생성물 최신성" CI 검사로 `git diff --exit-code -- packages/tokens/dist`를 넣었다. `dist/`가 `.gitignore`에 있으므로 이 검사는 **어떤 경우에도 실패할 수 없다.** 통과가 보장된 검사는 없는 것보다 나쁘다 — 안전하다는 신호를 거짓으로 준다. 실제로 확인할 수 있는 것(재빌드가 gitignore되지 않은 파일을 남기지 않는다)으로 교체했다.

### CR-010 cascade

`baseline` 이후 세 번째 편차 처리다. 요구사항이 아니라 **작업 패키지의 검증 명령**을 고쳤다. `srs_final.md`는 손대지 않았다.

- [x] `docs/40_delivery/conductor_work_packages.md` — WP-008 검증 방법에서 `pnpm size`를 제거하고 `pnpm --filter @conductor/css build && pnpm --filter @conductor/css test`로 정정. gzip 20KB 게이트의 수행 주체를 DoD 항목에 명시. WP-025는 손대지 않았다(`pnpm size`의 구현 범위는 계속 WP-025가 소유한다)
- [x] `packages/css/package.json` — `"test": "vitest run --project css"` 추가. 이 스크립트가 없어서 `pnpm --filter @conductor/css test`가 아무것도 실행하지 않고 exit 0을 반환했다
- [x] `packages/css/test/bundle.test.ts` — `zlib.gzipSync(level 9)`로 `dist/index.css`를 실제 압축해 20,480바이트 이하를 단언. 예산을 넘기면 실패한다
- [x] `docs/40_delivery/conductor_implementation_traceability.md` — DEV-003 등록 및 종결, WP-008 행과 FR-CSS-001·FR-CSS-002·FR-CSS-005·FR-DX-003·FR-DX-001 행 갱신
- [x] validator: 구조·추적성 오류 0건, `--strict` 통과

**왜 `pnpm size`를 지금 만들지 않았는가.** `pnpm size`의 구현 범위(Button 단독 import gzip 측정, 초과 모듈 목록 출력)는 WP-025가 명시적으로 소유하고, WP-025의 선행 WP는 WP-017이다. WP-008에서 css 전용 축소판을 만들면 브리프 7절 3항("구현 범위 안에서만 작성한다")을 어기고 WP-025를 반쯤 구현한 상태로 남긴다. 대신 같은 예산(NFR-001, 20KB)을 패키지 테스트가 강제한다. WP-025는 이 예산을 CI 게이트(JOB-CI-004)로 승격시키면 된다.

**DEV-003 (2)가 중요한 이유.** `pnpm --filter @conductor/css test`는 스크립트가 없어도 **실패하지 않는다.** pnpm은 없는 lifecycle 스크립트를 조용히 no-op 처리하고 종료 코드 0을 준다. WP-008을 그대로 실행했다면 "테스트 통과"라는 거짓 신호를 얻었을 것이다. CR-009에서 지운 `git diff --exit-code -- packages/tokens/dist`와 정확히 같은 결함이다: **통과가 보장된 검사는 없는 것보다 나쁘다.**

### CR-011 cascade

WP-008을 검증하던 중 발견한, WP-008과 무관한 CI 결함이다. 요구사항은 손대지 않았다.

- [x] `.github/workflows/ci.yml` — 재현성 검사를 `git -c core.fileMode=false status --porcelain --untracked-files=all`로 정정하고, 이유를 주석으로 남겼다
- [x] `docs/40_delivery/conductor_implementation_traceability.md` — DEV-004 등록 및 종결
- [x] 재현 검증: `chmod 644 packages/tokens/bin/*.mjs` 후 트리가 깨끗함을 확인 → `pnpm install --frozen-lockfile` 실행 → `git status --porcelain packages/tokens/bin/`이 ` M` 3줄 출력(재현). `-c core.fileMode=false`를 붙이면 0줄
- [x] validator: 구조·추적성 오류 0건, `--strict` 통과

**왜 모드 비트를 커밋하지 않았는가.** `bin` 파일을 0755로 커밋하면 이번 증상은 사라지지만, `pnpm install`이 앞으로 추가될 모든 `bin` 항목에 같은 일을 한다. 검사가 파일 모드에 의존하지 않게 만드는 편이 근본적이다. CR-009의 원래 의도("재빌드가 gitignore되지 않은 파일을 남기지 않는다")는 모드 비트와 아무 상관이 없다.

**CR-009의 교훈이 다시 확인됐다.** CR-009는 *절대 실패할 수 없는 검사*를 지웠다. 그 자리에 들어온 검사는 반대 방향으로 고장나 있었다 — **절대 통과할 수 없는 검사**였다. 두 결함의 뿌리는 같다: 검사를 작성한 뒤 그것이 통과하는 것도 실패하는 것도 관찰하지 않았다.

### CR-012 cascade

WP-009 완료 검증에서 발견한 작업 패키지 검증 명령의 문서 오류다. 요구사항과 구현 범위는 손대지 않았다.

- [x] `docs/40_delivery/conductor_work_packages.md` — WP-009 검증 방법을 `pnpm --filter @conductor/css build && pnpm --filter @conductor/css test`로 정정하고 DoD를 실제 검증 결과로 닫음
- [x] `docs/40_delivery/conductor_implementation_traceability.md` — DEV-005 등록 및 종결, WP-009·FR-CSS-003·FR-TOK-009 매핑 갱신
- [x] validator: 구조·추적성 오류 0건, `--strict` 통과

**왜 빌드가 필요한가.** `packages/css/test/bundle.test.ts`는 `dist/index.css`와 `dist/component.css`를 읽는다. 테스트 명령 자체는 이 산출물을 만들지 않으므로, 빌드 없는 검증은 변경 전 산출물을 검사할 수 있다. CR-010이 테스트 스크립트의 no-op을 제거했다면 CR-012는 테스트 입력의 stale 가능성을 제거한다.

### CR-013 cascade

- [x] `docs/20_derived_ui_specs/conductor_ui_component_spec.md` — C-062 component CSS variable을 `feedbackMeter.*` 산출 이름으로 정정
- [x] `docs/20_derived_ui_specs/conductor_design_system_tokens.md` — `feedbackMeter.*`와 semantic `surface.track`의 역할·값을 기록
- [x] `docs/20_derived_ui_specs/conductor_screen_qa_checklist.md` — C-060~064 공통 계약 QA를 완료 처리
- [x] `docs/40_delivery/conductor_work_packages.md` / `conductor_implementation_traceability.md` — WP-017, FR-CMP-008, DEV-006을 완료 처리
- [x] `packages/tokens/src/palette.dark.ts` / `palette.light.ts` / `components.ts` — `surface.track`과 `feedbackMeter.*` 구현
- [x] `packages/css/src/base.css` / `components.css`, `packages/react/src/feedback.tsx` — feedback primitives 및 reduced-motion 규칙 구현
- [x] 검증: build/typecheck/test 467개/CSS 72개/lint:tokens/check:contrast 통과

### CR-014 cascade

- [x] `packages/css/src/base.css` — 감소 모드 토큰 재정의가 생성된 테마 selector보다 높은 명시도를 갖도록 수정
- [x] `packages/css/src/components.css` — component transition 리터럴 alias 대신 live `--cdt-motion-*`를 소비
- [x] `packages/css/test/bundle.test.ts`, `apps/docs/visual/visual.spec.ts` — 산출물 연결과 standalone Chromium 계산값 검증
- [x] `docs/40_delivery/conductor_work_packages.md`, `conductor_implementation_traceability.md` — WP-026, FR-CSS-005, DEV-007 근거 갱신
- [x] SRS/PRD/화면/API/토큰 값/공개 API 영향 없음
- [x] 검증: CSS 78/78, 시각 회귀 3회 각 25/25, 음성 픽스처 36% diff·exit 1

### CR-015 cascade

- [x] `docs/30_technical_architecture/conductor_infrastructure_operations.md` §6 — 수동 승인 정의, 태그 생성 주체, 배포 명령 정정 (v0.3)
- [x] `.github/workflows/release.yml` — 자격증명 없는 version PR 잡과 OIDC publish 잡 분리, `changeset publish` + provenance
- [x] `docs/40_delivery/conductor_work_packages.md`, `conductor_implementation_traceability.md` — WP-027, FR-DX-005, FR-DX-002, DEV-008 갱신
- [x] SRS/PRD/화면/토큰 값/공개 API 영향 없음
- [x] 검증: check:api·check:changesets·check:secrets 음성 픽스처 각 exit 1, `changeset version` 실험(react만 0.1.0), 3패키지 dry-run 배포 성공, audit high 0건

### CR-016 cascade

- [x] `docs/30_technical_architecture/conductor_infrastructure_operations.md` §8 — 배포 단위를 원자적 스냅샷 교체로, 롤백을 커밋 ref 재배포로 정정 (v0.4)
- [x] `.github/workflows/deploy-docs.yml` — `ref` 입력으로 임의 커밋 배포·롤백, Pages 원자적 스냅샷 교체
- [x] `docs/40_delivery/conductor_work_packages.md`, `conductor_implementation_traceability.md` — WP-028, FR-DOC-001, DEV-009 갱신
- [x] SRS/PRD/화면/토큰/공개 API 영향 없음

### CR-017 cascade

- [x] `scripts/check-lighthouse.mjs` — DevTools Fast 3G 스로틀 실측, 5회 p75, 예산 초과 시 exit 1
- [x] `docs/40_delivery/conductor_implementation_traceability.md` — NFR-001 측정 방법과 두 측정값(1,793ms 관측 / 3,002ms 시뮬레이션) 기록
- [x] 목표치(2.5초)와 요구사항 문구는 변경하지 않음
- [x] 검증: 프리렌더 격리 A/B 6회 교차 실행 — 프리렌더 1,793ms vs 클라이언트 전용 3,580ms(동일 번들, 마크업만 제거), 1바이트 예산 음성 픽스처 exit 1

### CR-018 cascade

- [x] `docs/20_derived_ui_specs/conductor_ui_component_spec.md` — 차분한 깊이·정보 위계 원칙, Button variant×tone, Card 재질, Menu/Select 하이라이트, Banner 표현 계약 갱신(v0.3)
- [x] `docs/20_derived_ui_specs/conductor_design_system_tokens.md` — `radius.pill` 복구 근거와 Banner component 토큰 참조 갱신(v0.5)
- [x] `packages/tokens/src/scales.ts`, `components.ts` — additive `radius.pill`, 중립 Banner 표면/본문 토큰 구현
- [x] `packages/css/src/components.css` — Button·Card·Table·Timeline·Overlay·Form·Banner·Feedback 시각 정제, Radix 상태 셀렉터 유지
- [x] `packages/react/src/form.tsx` — `Select.Content` 자식을 `RadixSelect.Viewport`에 전달(DEV-011)
- [x] `apps/docs/src/catalog.tsx`, `docs.css` — 실제 정보 위계가 드러나는 30개 라이브 예시와 접근 가능한 Dialog/폼 맥락 갱신
- [x] 단위/CSS/API — Vitest 488/488, CSS 78/78, typecheck·lint·lint:tokens·check:api·check:changesets 통과
- [x] 접근성/브라우저 — axe/keyboard 134 passed + 1 skipped, 문서 E2E 16/16, 시각 회귀 25/25(diff 0), 기준 이미지 24장 갱신
- [x] 대비/예산 — 다크·라이트 80/80, Button 527B/4KB, CSS 8.11KiB/20KiB
- [x] `docs/40_delivery/conductor_implementation_traceability.md` — DEV-011 종결과 교차 WP 검증 근거 기록(v0.5)
- [x] validator: 구조·추적성 오류 0건, `--report`·`--strict` 통과

### CR-019 cascade

- [x] `docs/20_derived_ui_specs/conductor_ui_component_spec.md` — 강조 희소성·즉시 포커스·가시 라벨·카탈로그 합성 규칙 추가(v0.4)
- [x] `docs/20_derived_ui_specs/conductor_design_system_tokens.md` — `button.fontSize`를 14px로, `input.label.text`를 `text.secondary`로 정제(v0.6)
- [x] `packages/tokens/src/components.ts`, `packages/css/src/components.css` — 라벨 위계, Card pressed 상태, shadow-bearing control의 즉시 `focusRing` 복원 구현
- [x] `apps/docs/src/catalog.tsx`, `docs.css` — 정적 Panel + 명시적 제목 링크, compact Button, 가시 Field 라벨·설명, 행동 문구 예제 구현
- [x] CSS/React/브라우저 — CSS 78/78, React 142/142, 전체 Vitest 488/488, axe/keyboard 134 passed + 1 skipped, 문서 E2E 16/16
- [x] 시각/대비/예산 — 고정 Chromium 25/25(diff 0), 다크·라이트 80/80, Button 527B/4KB, CSS 8.15KiB/20KiB
- [x] 정적 게이트 — build·typecheck·lint·lint:deps·lint:tokens(42파일, 위반 0)·check:api(3리포트, `any` 0)·check:changesets·check:secrets 통과
- [x] `docs/40_delivery/conductor_implementation_traceability.md` — DEV-012 종결과 교차 WP 검증 근거 기록(v0.6)
- [x] validator: 구조·추적성 오류 0건, `--report`·`--strict` 통과

### CR-020 cascade

- [x] `docs/10_requirements/srs_final.md` — FR-DOC-002의 승인 범위와 예외를 재확인했으며 변경 없음
- [x] `docs/20_derived_ui_specs/conductor_screen_state_matrix.md` — SRS에 없는 `토큰 빌드 산출물 누락` 화면 상태 제거(v0.3)
- [x] `docs/20_derived_ui_specs/conductor_screen_qa_checklist.md` — QA-193 ID를 보존한 채 `deprecated` 처리(v0.3)
- [x] `docs/40_delivery/conductor_implementation_traceability.md` — DEV-013 문서 편차 종결 기록(v0.7)
- [x] validator: 최종 문서 동기화 후 `--report`·`--strict` 실행

### CR-021 cascade

- [x] `packages/react/src/stylesheet-warning.ts`, `cx.ts` — 개발 빌드에서 `@conductor/css` 누락을 1회 경고하고 단위 테스트로 고정
- [x] `apps/docs/src/App.tsx`, `foundation-page.tsx`, `catalog.tsx`, `guides.tsx`, `docs.css` — Getting Started·Foundation 실물 예시·framework-agnostic CSS·대비 리포트 예외 화면 완성
- [x] `apps/docs/src/main.tsx` — 루트 프리렌더 hydration과 딥링크 client mount 경계를 분리하고 경로 전환 시 스크롤을 복원
- [x] `apps/docs/e2e/*`, `apps/docs/visual/visual.spec.ts` — 화면 12개×테마 2×폭 3, 화면별 Tab/focus, hydration, 이상 흐름, 그레이스케일 전수 검증 추가
- [x] `docs/20_derived_ui_specs/conductor_screen_qa_checklist.md` — QA-001~QA-200을 실제 브라우저·단위·계약 증거와 동기화(v0.4)
- [x] `docs/40_delivery/conductor_work_packages.md`, `conductor_release_validation_plan.md` — WP-001~028의 완료 상태를 원장과 일치시키고 실게시·OIDC·롤백 3항목만 미완료로 보존
- [x] `docs/40_delivery/conductor_implementation_traceability.md` — DEV-014 및 최종 게이트 결과 기록(v0.8)
- [x] 전체 로컬 게이트와 validator `--report`·`--strict` 통과 — Vitest 489/489, E2E 37/37, axe/hydration 164 passed + 1 skipped, 시각 회귀 27/27, LCP p75 1,917ms

### CR-022 cascade

- [x] `docs/10_requirements/srs_final.md` — NFR-002의 OIDC·장기 토큰 금지와 FR-DX-005의 정식 릴리스 요구사항을 재확인했으며 변경 없음
- [x] `.github/workflows/release.yml` — publish job을 Node 22.14.0/npm 11.18.0으로 고정하고 private source repository의 provenance 누락을 preflight로 차단
- [x] `scripts/scan-secrets.mjs` — 추적·미추적 작업 트리 247개 파일과 전체 Git 이력을 검사하고 합성 PAT 음성 픽스처 exit 1 확인
- [x] `docs/30_technical_architecture/conductor_infrastructure_operations.md`, `conductor_security_privacy_architecture.md`, `conductor_architecture_decision_records.md` — 최초 namespace bootstrap과 현재 npm OIDC/provenance 제약 기록
- [x] `docs/40_delivery/conductor_release_validation_plan.md`, `conductor_implementation_traceability.md` — 사용자 권한 경계·DEV-015·외부 잔여 게이트 기록(v0.9)
- [x] 세 패키지 `bootstrap` publish dry-run, workspace 의존성 `0.0.0` 치환, release YAML parse/Prettier, lint·secret positive/negative·validator `--report`·`--strict` 통과

### CR-023 cascade

- [x] `docs/10_requirements/srs_final.md` — 공개 패키지 3종을 `@conductor-by-89soone/*`로 전환(v1.3), 사용자 승인에 따라 `baseline` 상태 유지
- [x] PRD·feature·glossary·요구사항 추적성 → 파생 UI → 기술 아키텍처 → delivery → AI agent brief 순서로 설치/import/패키지/릴리스 태그 계약을 cascade
- [x] workspace manifests·lockfile·TypeScript 경로·Vitest·소스 import·테스트·Changesets·CI/release workflow·API reports·롤백 스크립트를 새 namespace로 전환
- [x] 루트와 세 패키지에 동일한 MIT `LICENSE`를 포함하고, 패키지별 설치·사용·요구 런타임 README와 npm description/homepage/license 메타데이터 추가
- [x] 활성 저장소에서 과거 변경 기록과 handoff/session archive를 제외한 기존 `@conductor/` 참조 0건. 제품명 Conductor와 `--cdt-*`·`cdt-*` 계약은 보존
- [x] 세 실제 tarball에 README/LICENSE가 포함되고 CSS/React의 `workspace:*`가 `0.0.0`으로 치환됨을 검사. tokens → css → react `bootstrap` publish dry-run 통과
- [x] build·typecheck·lint·lint:tokens(45파일)·test(490개)·contrast(80쌍)·API(3리포트, `any` 0)·changesets·secrets(254파일+Git 이력)·size·E2E(37개)·visual(27개)·Lighthouse(LCP p75 1,952ms, CLS 0) 통과
- [x] validator `--report`·`--strict`: 구조·추적성 오류 0건, FR 49개·매트릭스/아키텍처/WP 매핑 각 100%

### CR-024 cascade

- [x] `packages/react/src/overlay.tsx` — 원시 Dialog/Drawer Close에 marker + secondary compact Button 클래스를 적용하고 `asChild` variant/size를 보존
- [x] `packages/react/src/testing/overlay.test.tsx` — 기본 Close 클래스, `asChild` Primary 보존, Drawer marker 계약을 단위 테스트로 고정(React 144/144)
- [x] `docs/20_derived_ui_specs/conductor_ui_component_spec.md` — C-040/C-041 Close 기본 스타일과 `asChild` 예외를 명시
- [x] `docs/40_delivery/conductor_implementation_traceability.md` — DEV-017 원인·해소·검증 증거 기록
- [x] Chromium 전체 접근성 게이트 164 passed + 음성 fixture 1 skipped, 두 테마 Dialog 개별 시각 기준선과 전체 visual 27/27 통과
- [x] Radix 원본 `DialogCloseProps`를 직접 사용해 공개 API 리포트 드리프트 0건 유지

### CR-025 cascade

- [x] `.github/workflows/release.yml` — publish 전 bot Git identity 설정, publish 후 로컬 annotated tag 검증, push 후 원격 object 일치 검증 추가
- [x] `scripts/check-release-tags.mjs`, root `check:release-tags` — manifest 현재 버전 3종의 tag type·HEAD ancestry·remote object를 실패 가능한 게이트로 고정
- [x] 누락된 0.1.0 annotated tag 3개를 release SHA `1c6f628`에 복구하고 GitHub refs API와 로컬/원격 checker로 확인
- [x] 인프라·async 아키텍처, 릴리스 계획, work package, delivery ledger에 DEV-018과 검증 불변식 반영

### CR-026 cascade

- [x] `packages/react/package.json`, `src/index.test.ts` — `lucide-react` peer 범위를 `>=0.400.0 <2`로 정정
- [x] `packages/react/README.md`, `conductor_api_contracts.md`, WP-011, delivery ledger — 소비자 요구 버전과 DEV-019 근거 동기화
- [x] `@conductor-by-89soone/react` patch changeset에 Refs를 포함하고 격리 소비자에서 0.1.0 + lucide 0.400.0 설치·`tsc --noEmit` 통과

### CR-027 cascade

- [x] 인프라·보안 아키텍처 — npm org와 typosquatting 완화를 `conductor-by-89soone`으로 정정
- [x] async 아키텍처·릴리스 계획 — version PR/CHANGELOG → OIDC publish/provenance/tag 검증 → registry smoke의 실제 순서로 정정
- [x] `scripts/release-rollback.mjs`와 문서 — deprecate 후 `react → css → tokens` 순서의 dist-tag 롤백으로 통일
- [x] release plan·work packages·delivery ledger — npm 323.8초와 Pages 214초/203초 실 롤백, provenance, 레지스트리 소비자 증거로 외부 잔여 게이트 종결

### CR-028 cascade

- [x] 실패 run 29582993773의 `axe-report.json` — 라이트 Dialog title·description·close의 계산 foreground가 각각 `#dadee4`·`#dee3ea`·`#dadee4`였고, light 정지 상태 토큰과 배경을 합성하면 약 4.6% opacity 프레임과 일치함을 확인
- [x] `packages/react/src/testing/a11y.browser.test.tsx` — 렌더 후 한 animation frame을 지난 다음 유한 Web Animation만 완료까지 기다리고 axe를 실행. 무한 Spinner는 iterations가 무한이므로 제외
- [x] frontend/async 아키텍처, WP-024, delivery ledger — JOB-CI-002가 전환 중간 프레임이 아니라 안정 상태를 감사한다는 계약과 DEV-021 근거 반영
- [x] 로컬 Chromium 전체 접근성 게이트 4회 연속 각 164 passed + 음성 fixture 1 skipped. 제품 CSS·토큰·API·allowlist·Changeset 변경 없음

### CR-029 cascade

- [x] Git blob의 **warm-icons-agree.md**는 LF, `core.autocrlf=true` 작업 트리는 CRLF임을 byte 단위로 확인. 변경 내용이 같은데 로컬만 `CHANGESET-CONVENTION`으로 실패함을 재현
- [x] `scripts/check-changesets.mjs` — frontmatter 파싱 전에 CRLF와 단독 CR을 LF로 정규화. 저장소에 정의된 Changeset 계약과 오류 메시지는 보존
- [x] 현재 CRLF patch Changeset 양성 실행은 1개·위반 0건, 임시 Refs 누락 Changeset 음성 실행은 기존 오류와 exit 1을 유지
- [x] async 아키텍처, WP-027, delivery ledger에 DEV-022와 교차 플랫폼 줄바꿈 불변식 반영. 요구사항·공개 API·배포 버전 변경 없음

### CR-030 cascade

- [x] Release run 29585593807 — version PR #4가 Changeset을 정상 소비한 merge SHA `15024d2`에서 publish 전 version 잡만 실패했고 npm publish job은 skip됐음을 확인
- [x] `scripts/is-version-packages-commit.mjs` — bot 작성자·제목·Changeset 삭제·manifest/CHANGELOG 쌍·허용 파일 외 변경 0건을 모두 검사. version commit 2개(`1c6f628`, `15024d2`)는 통과하고 일반 source commit `a6f8502`는 exit 1
- [x] `.github/workflows/release.yml` — 검증된 version commit에서는 이미 소비된 Changeset을 다시 요구하지 않고 version action을 skip해 수동 OIDC publish를 기다림. 일반 커밋은 기존 `status --since` 게이트 유지
- [x] 수동 Release run 29586062062로 React 0.1.1 OIDC publish·SLSA v1 provenance·annotated tag 원격 일치 완료. 격리 레지스트리 소비자 typecheck·React 19 SSR 통과

### CR-031 cascade

- [x] `conductor_screen_flow_spec.md`, `conductor_ui_component_spec.md`, `conductor_design_system_tokens.md` — hash URL 정규화, AppShell ambient surface, `surface.tint.1`/`.2` 계약을 기록
- [x] token/CSS/docs source와 문서 E2E/visual route fixtures — 두 theme tint, AppShell gradient/glass, HashRouter 경로 및 404 artifact 생성 구현
- [x] Chromium visual/a11y 및 GitHub Pages 실제 URL 확인 — CI의 visual regression·a11y 게이트가 이후 main에서 계속 통과했고, 사용자가 배포된 Pages URL을 확인해 2026-10-15 종료를 승인

### CR-032 cascade

- [x] `.github/workflows/deploy-docs.yml` — `main` push trigger, triggering SHA checkout, 수동 `ref` 롤백 경로 유지
- [x] `conductor_infrastructure_operations.md`, `conductor_implementation_traceability.md` — 자동 배포/수동 롤백 계약 기록
- [x] main push의 실제 Pages deploy run과 URL 확인 — `deploy-docs.yml` main push run `d8752ab`·`d1eacec`·`7f2e1b5`(2026-10-15) 모두 success, 사용자가 Pages URL 확인 후 2026-10-15 종료를 승인

### CR-037 cascade

**승인.** 결정자가 이 정정을 지시하며 세 가지를 명시적으로 승인했다 — (1) `motion.spin` 공개 API의 CR 누락 지적 수용, (2) `DEV-032`·`DEV-033`의 미지정 공개 동작을 거버넌스 감사 대상으로 인정, (3) `CR-037` 번호 사용. cascade 범위에 대해서는 "기존 FR이 충분히 승인하고 있다면 SRS의 의미를 새로 확장하지 않고, 실제 계약 확장이 맞다면 정상 cascade를 수행한다"고 지시했다. `srs_final.md`가 `baseline`이므로 그 변경은 사용자 승인 사항이며(`AGENTS.md`), **이 승인이 그 근거다.** 상태는 `baseline`을 유지한다 — 승격이 아니라 승인된 계약 확장이다.

- [x] `srs_final.md` v1.6 — FR-CMP-004에 AC-6(제거 버튼 스타일 훅, 조작 대상 크기를 줄이지 않는다)과 예외 처리의 F-CMP-010 경계, FR-CMP-005에 AC-6(`aria-sort` 시각 표시기, 표현하지 않는 값에는 내지 않는다)과 예외 처리의 소유 경계
- [x] `conductor_ui_component_spec.md` v0.9 — 제거 가능한 배지 절의 "칩" 표현을 배지 범위로 좁히고 두 AC-6을 인용. 상태 헤더가 갱신되지 않은 채 `DEV-033` 내용이 들어가 있던 것도 함께 정정
- [x] `conductor_implementation_traceability.md` v0.26 — `DEV-028`~`DEV-034`의 처리 CR을 `CR-037 (사후)`로 연결하고 4장 머리말에 사후 정정임을 기록. 원래 발견일·내용·상태는 보존
- [x] **validator** `validate_srs_prd_env.py --root .` → `OK: no structural or traceability issues found.` (종료 0) · `--report` 종료 0 · `--strict` 종료 0. **이 CR 이전(`2549675`)에는 ERROR 1건이었다** — `DEV-034`가 소비처의 접근성 NFR ID를 자기 추적 칸에 심어 `unknown requirement ID`로 잡히던 것이며, `DEV-039`로 정정해 함께 해소했다. 순증감 -1
- [x] 검사가 코드 펜스·인용을 가리지 않는다는 것을 이 CR에서도 확인했다 — `--strict`의 미결 표식 게이트가 "정렬되지 않음"을 뜻하던 한 낱말 안의 부분 문자열을 세어 ERROR 2건을 냈다 — 그 낱말을 여기 그대로 적으면 이 문장까지 세어 오류가 재현되므로 적지 않는다. 뜻을 잃지 않는 표현("정렬되지 않은 상태의 글리프")으로 바꿔 해소했다. **문서를 지워 게이트를 통과시키지 않는다** — 이 경우는 서술을 더 명확히 한 것이지 이력을 지운 것이 아니다
- [x] `pnpm test` 580/580 · `check:api` 3 report 정상 · `check:changesets` 위반 0
- [x] AC-6이 드러낸 구현 결함 둘을 `DEV-036`(조작 대상 18×18)·`DEV-038`(`aria-sort="other"`)로 등록해 PR #21에서 고쳤다 — `main` `ca29e40`. 같은 PR이 `DEV-035`·`DEV-037`(RTL 방향)도 함께 닫았고, 0.3.1이 그 결과를 담는다

### CR-038 cascade

**요구사항 변경이 없다.** 이 CR은 구현 결함 넷의 추적을 규율대로 세우고, 릴리스 게이트의 판정 근거를 고친다. SRS·PRD·파생 문서는 바뀌지 않는다.

| DEV | 성격 | 이 CR에서의 분류 |
| --- | --- | --- |
| `DEV-035` · `DEV-037` | 구현 편차 (RTL) | 논리 배치와 물리 변형이 어긋난 것. 승인된 계약(FR-CMP-006·008)이 이미 요구하는 동작을 되찾았고 공개 API를 넓히지 않았다 |
| `DEV-039` | 문서 결함 | 소비처 ID를 자기 추적 칸에 심어 validator가 미상 ID로 잡았다. 표기 정정이며 사실은 보존된다 |
| `DEV-040` | 구현 결함 | 릴리스 게이트가 버전이 오르지 않은 패키지에도 release HEAD를 요구해 정상 patch 릴리스를 막았다 |
| `DEV-041` | 구현 결함 | 그 정정이 남긴 구멍 — manifest 동일성은 "이번 실행이 발행했는가"를 답하지 못한다 |

- [x] `conductor_implementation_traceability.md` — 넷의 처리 CR을 `CR-038`로 연결하고 `DEV-041`을 등록
- [x] `scripts/check-release-tags.mjs` — `--snapshot`(발행 전 레지스트리 상태 기록)과 `--published-before`(그 기록으로 판정) 추가. 스냅숏이 없으면 manifest 동일성으로 물러서고 **그 사실을 출력에 적는다**
- [x] `.github/workflows/release.yml` — `changeset publish` **앞에** 스냅숏 단계를 넣고, 두 검증 단계가 그 파일을 읽는다. 발행 뒤에는 건너뛴 패키지와 발행된 패키지를 구분할 수 없다 — 그때는 양쪽 다 레지스트리에 있다
- [x] `scripts/check-release-tags.test.mjs` — 시험 일곱. 변이 둘 킬(발행 판정 무시 · 건너뛴 패키지에도 HEAD 요구)
- [x] `pnpm test` 587/587 · `lint` 0 · `typecheck` 통과 · validator `--root .`·`--report`·`--strict` 종료 0

### CR-039 cascade

**요구사항 변경이 없다.** 게이트의 위치와 실패 처리를 고친다.

- [x] `scripts/check-release-tags.mjs` — `--snapshot`이 이번 실행이 발행할 패키지의 낡은 태그를 그 자리에서 거부한다. `registryHasVersion`은 404만 `false`로 답하고 다른 실패에는 종료 1로 중단한다
- [x] `.github/workflows/release.yml` — 단계 이름을 `reject stale release tags and snapshot the registry`로 바꾸고, 이 단계가 발행 앞에 있어야 하는 이유를 주석에 적었다
- [x] `conductor_implementation_traceability.md` — `DEV-042` 등록
- [x] `scripts/check-release-tags.test.mjs` — 시험 열(일곱 → 열). `npm` 대역으로 발행 전 거부·정상 스냅숏·404 아닌 오류 셋을 건다. 변이 둘 킬
- [x] `pnpm test` 590/590 · `lint` 0 · `typecheck` 통과 · validator `--strict` 종료 0

### CR-040 cascade

**요구사항 변경이 없다.** 게시 전 게이트에 종류 검사를 더하고, `CR-039`가 남긴 문서 공백을 메운다.

- [x] `scripts/check-release-tags.mjs` — 게시 전 판정이 `cat-file -t`로 종류를 먼저 본다. annotated가 아니면 그 자리에서 실패하고 위치 검사로 넘어가지 않는다
- [x] `conductor_infrastructure_operations.md` v0.8 — 6절 4·5단계를 실제 순서로 다시 썼다. 게시 **앞**의 스냅숏·거부, 게시 **뒤**의 소유 판정, `npm view` 오류 처리, "검사의 위치가 실패의 대가를 정한다"
- [x] `conductor_release_validation_plan.md` v0.7 — 4절 2·3단계에 게시 전 태그 게이트와 `--published-before` 판정 범위
- [x] `conductor_implementation_traceability.md` — `DEV-043` 등록
- [x] `scripts/check-release-tags.test.mjs` — 시험 열하나. 가벼운 태그가 HEAD에 있어도 게시 전에 막히는 것을 건다
- [x] `pnpm test` 591/591 · `lint` 0 · `typecheck` 통과 · validator `--root .`·`--report`·`--strict` 종료 0
- [x] **정정 (DEV-044)**: 위 두 문서가 처음에는 "게시하지 않은 패키지의 태그는 판정 대상이 아니다"라고 적었는데 코드보다 넓은 말이었다. **게시 뒤 모드**(`--published-before`)는 건너뛴 패키지에도 존재·annotated 여부·HEAD 도달성·원격 일치를 적용하며 면제되는 것은 "태그 대상 == 릴리스 HEAD" 하나뿐이다. **게시 전 모드**(`--snapshot`)는 레지스트리에 이미 있는 버전의 태그를 아예 보지 않는다 — 두 모드를 구분해 적었다

## 6. 미해소 오픈 결정

| 결정 ID | 차단 대상 | baseline 차단 여부 | 담당 | 기한 |
| --- | --- | --- | --- | --- |
| OD-003 | CR-041로 범위 조건 해소 (FR-CMP-010) | 새 baseline 승인 별도 | Product | 2026-09-13 |

OD-001·OD-002·OD-004는 2026-07-10 CR-005로 종결되었다. **Must 우선순위 FR을 차단하는 open OD가 0건이다.** `srs_final.md`의 `baseline` 승격은 사용자만 승인할 수 있다.

## CR-041 업무 탐색 조합 확장 (2026-09-13)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope + implementation / baseline (사용자 승인 2026-09-14) |
| 변경 근거 | 사용자의 2026-09-13 실행 지시: 검색·선택·복귀, 관계 방향·근거, 수집·처리·색인의 세 흐름을 코드·토큰·문서·합성 화면·패키지 소비로 검증 |
| 사용자 명시 범위 | F-CMP-010 조건부 해소, 읽기 전용 관계 시각화 예외 포함, 공통 상호작용과 운영 상태 표현. 서버·인증·추론·운영 쓰기는 제외 |
| 추가 요구 | FR-CMP-010, FR-CMP-011, FR-CMP-012, FR-CMP-013 |
| 구현 단위 | WP-029, WP-030, WP-031, WP-032 (REL-004 확장 검증) |
| 승인 구분 | 사용자가 2026-09-14에 SRS v1.7 baseline을 명시 승인했다. 기존 v1.6 승인 이력은 보존 |
| Agent 추가 결정 | ADR-011의 ADEC 로그에 별도 기록. 사용자 명시 기능을 Agent 발명으로 분류하지 않는다 |
| 검증 | 종료 validator --report exit 0, FR 53/53·화면 15/15. 코드·접근성·브라우저·tarball·격리 소비자 증거는 구현 원장 CR-041 종료 기록에 추가. baseline 승인 뒤 strict validator를 재실행 |
| cascade | SRS → PRD → 용어 → 매트릭스 → IA/와이어/흐름/상태/컴포넌트/토큰/QA → 아키텍처 → 전달 문서 → 실행 브리프 순서로 반영 |

OD-003의 필터/칩 범위 조건은 이번 사용자 요청으로 해소한다. 별도 baseline 승인 대기는 구현 중단 사유가 아니다. CR-031·CR-032의 기존 미실행 외부 배포 증거는 이번 로컬 작업에서 닫지 않는다.

CR-041 구현 cascade와 로컬 검증은 2026-09-14에 종료했다. 사용자가 같은 날 SRS v1.7 baseline을 승인했다. 이 기록은 실제 소비자 운영 연동 완료를 뜻하지 않는다.

## CR-042 문서 사이트 디자인 고도화 (2026-10-08)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | design / closed — 2026-10-09 PR CI green으로 종료했다 |
| 변경 근거 | 사용자의 2026-10-08 지시: 열거한 레퍼런스(히어로 모음, 다크 UI, 맥앱 랜딩, AI/SaaS, 모바일 웹, 채팅·모션·전환 컴포넌트, shadcn/ui, 컬러 도구 5종, 디자인 시스템·브랜드 3종)를 참고해 문서 사이트를 친숙하고 고도화된 형태로 개선 |
| 범위 판정 | 화면만 바뀌는 변경이다. 모든 화면이 이미 FR-DOC-001~007과 W-001~W-050으로 정당화되므로 `docs/README.md` 6절의 규칙대로 cascade 6번(파생 UI 문서)부터 수행한다. SRS·PRD·용어집·매트릭스는 바뀌지 않는다 |
| 패키지 영향 | `@conductor-by-89soone/tokens` minor: `page.displaySize`·`page.displayLineHeight`·`page.leadSize`·`page.leadLineHeight` 추가(토큰 명세 §7.7). `css`·`react` 변경 없음 — 문서 사이트는 공개 컴포넌트와 공개 `cdt-*` 클래스만 합성한다(FR-DOC-001 AC-1, FR-CSS-004 AC-3) |
| 지키는 불변식 | 토큰 외 리터럴 0건(`lint:tokens`), `!important` 0건, 모션은 `prefers-reduced-motion: no-preference` 안에서 토큰 지속시간만 사용(FR-CSS-005), 랜딩 프리렌더와 hydration 일치(FR-DX-004), 런타임 외부 요청 0건(FR-DOC-001 AC-4 — 외부 링크는 클릭 전 요청이 없다), 두 테마 동일 마크업(FR-THM-003), 키보드 경로·포커스 링(FR-A11Y-001·002), 색 단독 신호 금지(FR-A11Y-003), LCP p75 2.5초(NFR-001) |
| 레퍼런스 접근 | 작업 샌드박스의 네트워크 egress 정책이 열거된 도메인을 모두 차단했다(403). 각 사이트의 알려진 패턴을 재구성해 적용했으며, 실제 사이트와의 대조는 사용자 검토 항목으로 남긴다 |
| cascade | IA(내비 그룹 7 Workspaces·아이콘·외부 링크) → 와이어프레임(W-001·W-002·W-020·W-021 레이아웃) → 토큰 명세 §7.7 → 프론트엔드 아키텍처 §12(`site-stats.json`) → 구현 원장(교차 WP 유지보수 기록) → Changeset·API 리포트 |
| 검증 (2026-10-09, 로컬) | build·typecheck·lint·lint:deps·lint:tokens(77파일, 위반 0)·check:contrast 232/232·check:api(`any` 0)·check:changesets·check:secrets 통과. Vitest 667/667, 브라우저 접근성 238 passed + 기존 1 skipped, size Button 1.33 KiB·CSS 11.14 KiB, Lighthouse LCP p75 2,345ms(예산 2,500ms), 문서 E2E 50/56(남은 6건은 DEV-046, main 동일), 시각 회귀 27/27(23장 갱신, DEV-045). validator `--strict` 오류 0 |
| 등록한 편차 | DEV-045(시각 기준 이미지를 고정 컨테이너 밖에서 재생성), DEV-046(W-020 프리뷰의 기존 화면 QA 실패 — 별도 CR로 수정) |
| 종료 조건 | PR CI(verify node 20/22, visual regression)가 green이 되면 종료한다 |
| CI (2026-10-09) | PR #32 head `aeed606`에서 verify(node 20)·verify(node 22)·visual regression(Playwright 1.61.1 고정 컨테이너) 모두 success. 고정 컨테이너 밖에서 재생성한 기준 이미지가 1% 임계 안에서 통과해 DEV-045를 닫았다. CI에서 두 번 5초 기본 타임아웃을 넘긴 `relation.test.tsx`의 300노드 측정 테스트(시간 예산 단언 없음)에 명시적 타임아웃 20초를 줬다 |
| 종료 | 2026-10-09 종료. DEV-046은 별도 CR로 수정할 기존 결함으로 `open`을 유지한다. 레퍼런스 실제 사이트 대조는 사용자 검토 항목으로 남는다 |

## CR-043 화면 QA 검사 판정 정정 (2026-10-09)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed — 2026-10-09 로컬 docs E2E 56/56과 validator `--strict`로 종료했다 |
| 변경 근거 | CR-042가 등록한 DEV-046(W-020의 QA-001·002·003·004 실패)을 고치라는 사용자의 2026-10-09 지시. `main`을 다시 빌드해 6건을 재현하고 실패 지점을 측정했다 |
| 범위 판정 | **요구사항 변경이 없다.** SRS·PRD·용어집·매트릭스·화면 명세·아키텍처 문서와 세 패키지는 바뀌지 않으며 Changeset도 없다. 바뀌는 것은 검사가 판정하는 방법이므로 그 방법을 적은 `conductor_screen_qa_checklist.md` 실행 근거부터 cascade한다 |
| 원인 | DEV-046의 가설 (a) "`RelationGraph` 표가 자체 가로 스크롤을 갖지 않는다"는 틀렸다. 관계 목록은 `Table`이고 `Table`은 `.cdt-table__scroll`(`overflow-x: auto`, `tabindex=0`)을 이미 소유한다(FR-CMP-005 AC-1). 560px에서 "근거 보기"는 그 스크롤러 안(내용 800px / 보이는 폭 466px)에 있고 Tab이 닿으면 스크롤러가 따라 움직인다. 검사가 스크롤 컨테이너를 보지 않고 뷰포트 밖이면 잘림으로 셌다. 가설 (b)(Tabs 트리거의 `tabindex=-1`)는 현상은 맞았으나, 원인은 Radix 롤링 포커스 그룹(ADR-004, ADR-011, FR-CMP-013)을 검사가 정지점 여러 개로 센 데 있다 — 루트는 진입 시 항목에 포커스를 넘기려 `tabindex=0`을 갖고, 항목은 진입 전 모두 `-1`이다. 루프가 첫 불일치에서 멈춰 그 뒤의 결함 둘(`details > summary` 누락, 닫힌 `details` 내용 포함)이 가려져 있었다 |
| 판정 근거 | QA-005가 "표·코드 블록은 화면 전체가 아니라 자체 컨테이너 안에서 가로 스크롤된다"를 요구하므로 그 안에서 스크롤로 닿는 컨트롤은 QA-001·002의 잘림이 아니다. QA-004의 "도달"은 FR-A11Y-002 AC-4가 "Tab 또는 방향키"로 정의하며, 모든 탭이 각자 Tab 정지점이어야 한다는 문서는 없다 |
| 수정 | `380c15f` 판정 오류 넷 → `9a232e5` 1차 강화 → `c2b85d9` 2차 강화 → `10dcd95` 3차 정정. (1) 잘림 면제는 행동 기반이다 — 패키지 스크롤러만 스크롤해 컨트롤을 가운데로 옮긴 뒤 뷰포트와 인라인 축을 자르는 모든 조상 안에 들어와야 면제하고 스크롤 위치를 복원한다. (2) 롤링 루트는 `tabindex`와 무관하게 나열해 Tab으로 못 들어가는 그룹이 실패하고, 제외는 Radix 등록 항목(`[data-radix-collection-item]`)만이다. 그룹 진입 뒤 방향키로 모든 활성 항목을 돌며 포커스·링을 확인하고 진입 항목으로 돌아온다. (3) 마지막 정지점 뒤 `#content` 안에 정지점이 없는지 확인한다. (4) FR-QA-003 axe는 한 프레임 뒤 다시 조회하며 문서 타임라인의 실행 중 애니메이션이 없어질 때까지 2초 안에서 기다리고, 남으면 이름으로 실패한다(회전 전용 `cdt-spin`만 허용). 2차: `contain`(paint·content·strict)도 클립으로 세고(3차: `clip-path` 영역은 상자로 잴 수 없어, 컨트롤이나 조상에 `clip-path`가 있으면 면제하지 않는다), 패키지 스크롤러 자체가 잘리면 실패한다. 롤링 순회 뒤 정지점을 다시 나열하고, Shift+Tab으로 그룹을 뒤로 빠져나가는지(FR-A11Y-002 AC-2)와 그룹의 Tab 정지점이 하나뿐인지 확인한다. axe는 프레임마다 다시 조회해 100ms 동안 조용할 때 끝내고 멈춘 애니메이션도 이름으로 실패시킨다 |
| 적대적 검증 | `380c15f`를 결함 주입 4관점(잘림·탭 순서·axe 대기·요구사항)으로 검증해 면제가 숨긴 결함 계열을 찾았다 — 시작 쪽 넘침·스크롤러를 벗어난 absolute 내용·중간 클립(잘림), 루트에 Tab 정지점이 없는 그룹·그룹 안 비항목 컨트롤·방향키 미검증·꼬리 정지점(탭 순서), 무한 페이드·늦게 시작한 애니메이션·멈춘 애니메이션(axe). `9a232e5`가 모두 막는다. 2차(같은 변형 묶음 + 새 변형)에서 1차 허점이 모두 닫혔음을 확인하고, 새로 찾은 것 중 현실적이고 수정이 작은 것(paint containment·clip-path 클립, 잘린 스크롤러, Shift+Tab 갇힘, 그룹 안 추가 정지점, 재마운트 뒤 표식 유실, 늦게·연쇄로 시작한 애니메이션, 멈춘 애니메이션)을 `c2b85d9`로 막았다. 3차(2차 수정 대상만)에서 탭 순서·axe 관점은 문제없음(Shift+Tab 갇힘, 추가 정지점, 자동 활성화 무정지, 늦게·연쇄로 시작한 애니메이션, 멈춘 페이드, rAF 미발화, 프레임마다 재시작하는 전환), 잘림 관점은 `clip-path` 창 계산 허점 하나를 찾아 `10dcd95`로 바로잡았다 |
| 알려진 한계 | 지금 화면에 없는 구성이라 코드를 더하지 않았다 — 중첩 패키지 스크롤러(바깥만 스크롤해야 닿는 컨트롤), 스크롤러보다 넓은 컨트롤, sticky 열에 덮인 컨트롤, scroll 리스너가 위치를 되돌리는 경우, `loop={false}`·RTL·3개 이상 항목의 롤링 그룹(순회가 LTR·loop를 전제), 역방향 키(ArrowLeft·Home·End). QA-004의 "시각적 순서"는 이 검사가 DOM 순서로 대신 판정한다(기존 한계) |
| DEV 분류 | DEV-046 → 검증 결함(검사의 판정 오류, 원인 가설 정정) · DEV-047 → 구현 편차(CR-042 페이드와 axe의 타이밍 경합) · DEV-048 → 문서와 실제의 불일치(검증 계획은 docs E2E를 PR·main에서 실행한다고 적지만 CI에 단계가 없다 — 별도 CR) |
| 종료 조건 | PR CI는 docs E2E를 실행하지 않는다(DEV-048). 그래서 로컬 전체 `pnpm --filter docs test:e2e` 실행 결과와 validator `--strict`를 기록하고 종료한다 |
| 검증 (2026-10-09, 로컬) | docs E2E 전체 56/56(`10dcd95`, CR-042 종료 시 50/56). screens·workspaces `--repeat-each 2` 44/44. `.docs-preview { clip-path: inset(0 50% 0 0) }` 변형이 `clipped ["근거 보기"]`로 실패. lint 통과. PR #34 CI(verify node 20/22, visual regression)는 `b4e7da5`에서 success — CI는 docs E2E를 돌리지 않으므로(DEV-048) E2E 근거는 로컬 실행이다. validator `--strict` 오류 0 |
| 종료 | 2026-10-09 종료. DEV-046·DEV-047 closed, DEV-048은 별도 CR 대기로 open |

## CR-044 릴리스 audit 게이트 권고 해소와 braces 기한부 예외 (2026-10-09)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed — 예외는 DEV-049(open)로 계속 추적한다 |
| 변경 근거 | PR #33(Version packages) 병합 뒤 `workflow_dispatch`로 실행한 Release run 37941395618의 publish 잡이 `pnpm audit --audit-level high`에서 실패했다. 지난 릴리스(2026-09-15) 이후 올라온 권고가 devDependency 전이 의존성에서 critical 2·high 8건으로 잡혔다. 게이트가 게시 앞에 있어 npm에는 아무것도 게시되지 않았다 |
| 범위 판정 | **요구사항 변경이 없다.** NFR-002("의존성 취약점 high 이상 0건, 릴리스 전제 조건")는 그대로이고, 측정 결과에서 패치가 존재하지 않는 권고 1건을 명시적으로 제외한 것을 편차(DEV-049)로 남긴다. 패키지 코드·공개 API·Changeset 변경 없음 |
| 해소 | eb986a3과 같이 `pnpm.overrides`로 패치 버전에 고정 — brace-expansion 1.1.20 / 2.1.6 / 5.0.11(GHSA-qhr7-859c-m2p7, GHSA-6j4f-fj2g-mc7p), source-map-js 1.2.2(GHSA-68fv-2mgg-jv7q), tinypool 2.1.2(GHSA-5gmw-xhrv-c9v3, GHSA-85c8-ppgw-ccpr). vitest 3.2.7은 tinypool `^1.1.1`을 요구하지만 1.x에 패치가 없어 2.1.2로 고정했고, 단위·브라우저 테스트가 그대로 통과했다 |
| 예외 | `braces` 3.0.3(GHSA-vfj7-8cjw-p6xm, 깊게 중첩된 패턴의 스택 소진 DoS). 3.0.3이 최신판이고 패치 버전이 없으며 최신 micromatch 4.0.8도 `braces ^3.0.3`을 쓴다. 경로는 changesets·eslint·vite·tsup 등 개발 도구 34개이고, 입력은 저장소에 고정된 glob 패턴뿐이라 공격자가 패턴을 넣을 경로가 없다. tokens·css·react의 런타임 트리에는 없다(`pnpm why braces --prod` 0건, `pnpm audit --prod` high 0). 이 GHSA 1건만 `pnpm.auditConfig.ignoreGhsas`로 제외한다 — 다른 권고는 계속 게이트를 막는다 |
| 해제 조건 | `braces`에 패치 버전이 나오거나 micromatch가 다른 구현으로 옮기면 overrides로 바꾸고 예외를 지운 뒤 DEV-049를 닫는다. 매 릴리스 전에 `npm view braces version`과 권고의 patched 범위를 다시 확인한다 |
| 검증 (2026-10-09, 로컬) | `pnpm audit --audit-level high`: 해소 전 high 8·critical 2 → overrides 뒤 high 1(braces) → 예외 뒤 exit 0(예외 없이 exit 1). `pnpm install --frozen-lockfile` 통과. build·typecheck·lint·lint:deps·lint:tokens·check:contrast·check:api·check:changesets·check:secrets·size 통과, Vitest 667/667, 접근성 238 passed + 1 skipped |
| 승인 | 사용자 2026-10-09 — "기한부 예외 후 0.5.0 릴리스" |

## CR-045 눌린 버튼의 흰 테두리 정정 (2026-10-12)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 변경 근거 | 사용자 보고: 버튼을 클릭한 상황에서 테두리가 흰색으로 보인다. Chromium으로 docs W-021 Button 프리뷰의 8개 변형 × 2테마를 누름 유지·해제·이탈 상태로 측정해 재현했다 — 누르는 동안에만, 다크 테마에서만 윗변을 따라 흰빛 선이 생긴다. 클릭 뒤 `:focus-visible`은 거짓이라 포커스 링 문제는 아니다 |
| 범위 판정 | **요구사항 변경이 없다.** SRS·컴포넌트 명세에 눌림 상태의 시각 규정이 없고(구현 세부), 공개 클래스·API는 그대로다. `@conductor-by-89soone/css`의 보이는 동작이 바뀌므로 patch Changeset을 붙인다 |
| 원인 | `.cdt-btn:not(:disabled):active`가 `box-shadow: inset 0 1px 0 var(--cdt-border-strong)`을 모든 변형에 칠했다. 다크 팔레트에서 그 값은 `rgba(148,163,184,0.3)`이라 어두운 표면 위에서 흰 선이 되고, 둥근 모서리를 따라 휘어 테두리처럼 보였다. 라이트 팔레트에서는 `#5b6879`라 드러나지 않았다 |
| 수정 | 이동(`translateY(1px)`)은 모든 변형에 남기고, 그림자는 `.cdt-btn--primary`·`.cdt-btn--secondary`의 `:active`에만 `inset 0 1px 2px rgb(0 0 0 / 0.24)`로 둔다(두 테마에서 어두운 시맨틱 토큰이 없어 `cdt-allow-literal` 사유를 같은 줄에 적었다). ghost는 표면이 없어 그림자를 두지 않는다. 각 셀렉터의 명시성은 0,3,0으로 기본 버튼과 같아, 뒤에 오는 포커스 링 규칙이 키보드 누름(`:active` + `:focus-visible`) 중에도 이긴다(DEV-034의 불변식) |
| 검증 (2026-10-12, 로컬) | 새 테스트 `DEV-050` 4건이 수정 전 코드에서 실패하고 수정 뒤 통과. 기존 "hover·press 그림자가 포커스 링을 이기지 않는다" 테스트 통과. Vitest 671/671, lint:tokens 위반 0. 브라우저 재측정: 눌림 그림자 primary·secondary `rgba(0,0,0,0.24) inset`, ghost `none`(두 테마), 키보드 Space 누름 중 포커스 링 유지(6/6) |

## CR-046 눌린 클릭형 카드의 흰 윗선 정정 (2026-10-12)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 변경 근거 | CR-045 릴리스(0.5.1) 확인 중 같은 패턴이 `.cdt-card--interactive:active`에 남은 것을 찾았고, 사용자가 같은 방식의 수정을 지시했다. 클릭형 카드 마크업(`<button class="cdt-card cdt-card--interactive">`)을 docs 페이지에 넣어 Chromium으로 측정해 재현했다 — 다크 테마에서 누르는 동안 `rgba(148,163,184,0.3)` 안쪽 윗선 |
| 범위 판정 | **요구사항 변경이 없다.** 눌림 그림자는 명세에 규정이 없는 구현 세부다. 누르는 동안 테두리 색이 밝은 것은 hover 강조 경계(FR-CMP-003 AC-2)를 이어받은 의도된 동작이라 유지한다 |
| 수정 | `inset 0 1px 0 var(--cdt-border-strong)`을 `inset 0 1px 2px rgb(0 0 0 / 0.24)`(CR-045와 같은 값, `cdt-allow-literal` 사유 기록)로 바꾸고 `var(--cdt-card-shadow)`는 유지한다. 셀렉터(0,2,0)는 그대로라 뒤에 오는 `.cdt-card--interactive:focus-visible`이 키보드 누름 중에도 이긴다 |
| 검증 (2026-10-12, 로컬) | 새 테스트 `DEV-051` 2건이 수정 전 실패·수정 뒤 통과. Vitest 673/673, lint:tokens 위반 0. 브라우저 재측정: 두 테마 눌림 그림자 `rgba(0,0,0,0.24) inset` + 카드 그림자, 키보드 Space 누름 중 포커스 링 유지(2/2) |

## CR-047 모션 체계 확장 (2026-10-12)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | design / closed |
| 변경 근거 | 사용자 요청(2026-10-12): 레퍼런스 18곳(Supahero, dark.design, Mac App Supply, Layers, Loadmore, Beautiful UI, BeUI, Rare UI, Transitions, shadcn/ui, Realtime Colors, Coolors, Paletton, Khroma, Color Hunt, Stanley, oh-my-design, Lazyweb)을 참고해 디자인 모션을 대폭 업데이트한다. 레퍼런스 사이트는 작업 샌드박스의 egress 정책으로 열 수 없어, 각 사이트가 보여 주는 알려진 모션 패턴(스프링 안착, 방향 인지 팝오버, 단계 진입, 스크롤 진행 상승, 포인터 스포트라이트, 원형 테마 리빌)을 재구성했다 |
| 범위 판정 | **요구사항 변경이 없다.** 모션 토큰은 SRS가 아니라 토큰 명세 §9.1이 정의하며, 추가는 additive다(CR-042의 `page.*` 토큰과 같은 경로). FR-CSS-005(감소 모드 0, `!important` 없음, `cdt.base` 스코프), FR-CMP-008(레이아웃 속성 전환 금지), NFR-001(LCP 2.5초)은 그대로 지킨다. 패널 높이 애니메이션은 레이아웃 속성 전환 금지에 걸려 하지 않는다 |
| 토큰 | primitive `ease.exit` `cubic-bezier(0.4, 0, 1, 1)`, `ease.emphasized` `cubic-bezier(0.05, 0.7, 0.1, 1)`, `ease.spring` `linear(…)`(감쇠비 0.72 스프링 표본). semantic `motion.instant` 90ms, `motion.exit` 160ms, `motion.slow` 420ms, `motion.spring` 520ms(진입 전용), `motion.stagger` 45ms(이징 없음). `overlay.exit` → `{motion.exit}` |
| 컴포넌트 CSS | 진입·퇴장 분리(스프링·강조 감속 / 가속), 팝오버 `data-side` 방향 이동, Popover 진입·퇴장, Tabs·Collapsible 내용 진입, 체크 표시 스프링, 스위치 `motion.bounce`, 버튼 누름 `motion.instant`, `linear()` 대체 `@supports` 블록, 감소 모드 목록 확장 |
| 문서 사이트 | 원형 테마 리빌(View Transitions, `--cdt-motion-slow`), 랜딩 스크롤 연동 상승(transform 전용·하이드레이션 뒤), 포인터 스포트라이트, 스태거 리터럴 제거, W-014 Playground(DEV-052) |
| Cascade | `conductor_design_system_tokens.md` v0.12(§4.5, §9.1, §9.2, `overlay.exit`), `conductor_wireframe_spec.md` v0.5(W-001 모션 노트, W-014 섹션 정의), `conductor_implementation_traceability.md` v0.40(CR-047 절, DEV-052), `packages/tokens/etc/tokens.api.md`, Changeset(tokens minor, css minor). SRS·PRD·IA는 바뀌지 않는다 |
| 검증 (2026-10-12, 로컬) | build·typecheck·lint·lint:deps·lint:tokens(위반 0)·check:contrast·check:api·check:changesets·check:secrets·test·size(css gzip 11.59 KiB)·test:a11y 통과, docs E2E 56/56, Lighthouse LCP p75 2338ms(main 2357ms)·CLS 0. 브라우저 측정: Dialog 진입 `linear(…)` 0.52s → 퇴장 0.16s 후 언마운트, 체크 해제 시 표시 즉시 언마운트, 테마 리빌 `circle(0 at 스위치)` → 화면 모서리, 스크롤 상승 `translateY(40px) scale(0.98)` → none. 문서 검증기(`validate_srs_prd_env.py`)는 이 환경에 설치되어 있지 않아 실행하지 못했다 |
| CI · 종료 | PR #40 head `7ccaacc`에서 verify(node 20/22)·visual regression 모두 success. DEV-052 closed, CR-047 closed(2026-10-12) |

## CR-048 에이전트 판독용 문서와 컴포넌트 지침 (2026-10-13)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope + design / closed |
| 변경 근거 | 사용자가 2026-10-13에 우선순위 리포트(**artifacts/2026-10-13-design-upgrade-priorities.md**)의 추천대로 1·2순위 진행을 지시했다. 1순위는 Vercel Geist(페이지별 Markdown, **design.md**)와 Google Labs가 공개한 DESIGN.md 형식, llmstxt.org를 근거로 한다. 2순위는 디자인 시스템 문서 우수 사례(목적·Do/Don't·키보드·접근성)를 근거로 한다 |
| 범위 판정 | 1순위는 SRS가 허용하지 않던 산출물이라 새 FR-DOC-008(Should)을 SRS §18에 더했다. 사용자 지시를 확장의 승인으로 기록한다. 2순위는 FR-DOC-003 요구사항 문장("사용 규칙")에 이미 있었으나 AC가 없어 구현되지 않았다(DEV-054). AC-6으로 검증 가능하게 만들었다. 4.3 Out of Scope의 "런타임 토큰 편집기" 때문에 리포트 3순위(테마 패널)는 이 CR에 포함하지 않는다 |
| 구현 | `apps/docs/src/content/component-guidance.json`(ENT-DOC-002, 47종), `build-component-catalog.mjs`의 `DOC-GUIDANCE` 검사와 `ComponentMeta.guidance` 병합, `catalog.tsx` W-021 Usage 섹션과 "View as Markdown" 링크, `scripts/agent-docs.mjs`(렌더러)·`build-agent-docs.mjs`(JOB-BUILD-004 ⑤)·`agent-docs.d.mts`, `src/agent-docs.test.ts` 8건 |
| 지침 검수 | 초안은 컴포넌트군을 둘로 나눠 작성했고, 키보드 행 가운데 불확실하다고 표시된 항목은 설치된 Radix 소스와 대조했다. Tooltip은 Provider가 필수이고 트리거 클릭으로 닫힌다. Switch는 Enter를 막지 않으므로 Enter와 Space 모두 토글한다. Checkbox는 Enter를 `preventDefault`한다. `blockedReason` 버튼은 네이티브 `disabled`다. 키 이름 표기는 통일했다(Escape, Arrow Down, Shift + Tab) |
| 검증 (2026-10-13, 로컬) | build·typecheck·lint·lint:deps·lint:tokens(위반 0)·check:contrast·check:api·check:changesets·check:secrets·test·size·test:a11y 통과, docs E2E 56/56, Lighthouse 외부 요청 0건·CLS 0·LCP p75 2475ms(같은 시각 main 기준선 2456ms, 측정 편차 범위. 랜딩 번들 JS gzip +72B, CSS +16B). 결함 주입: 지침 삭제·대체 컴포넌트 오기·빈 키보드 목록이 각각 `DOC-GUIDANCE`로 빌드 실패. 브라우저: W-021 두 테마·390px 가로 넘침 0, 대체 컴포넌트 링크 이동, Markdown 파일이 `text/markdown`으로 제공됨. 산출물 크기 DESIGN.md 17KB(상한 64KB), llms.txt 7KB. 문서 검증기(`validate_srs_prd_env.py`)는 이 환경에 설치되어 있지 않아 실행하지 못했다 |
| CI · 종료 | PR #44 head `d89a8b6`에서 verify(node 20/22)·visual regression 모두 success. DEV-054 closed, CR-048 closed(2026-10-13) |

## CR-049 랜딩 코드 히어로와 원칙 bento (2026-10-13)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | design / closed |
| 변경 근거 | 사용자 지시(2026-10-13)로 우선순위 리포트 4순위를 진행 |
| 범위 판정 | 요구사항 변경 없음. W-001의 히어로 설치 한 줄을 코드 창으로, 원칙 4타일을 6타일 bento로 바꾼 문서 사이트 작업이다 |
| 검증 | 게이트 12종, docs E2E 56/56, Lighthouse LCP p75 2452ms(main 2456ms)·CLS 0, 두 테마·1280·1024·390px 가로 넘침 0 |
| CI · 종료 | PR #45 head `ce3ede0`에서 verify(node 20/22)·visual regression success, 병합 `509ad50`. CR-049 closed(2026-10-13) |

## CR-050 톤 틴트의 빌드 시점 OKLab 파생 (2026-10-13)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | design / closed |
| 변경 근거 | 사용자 지시(2026-10-13)로 우선순위 리포트 5순위(OKLCH로 상태색 파생)와 0.6.1 릴리스를 진행 |
| 범위 판정 | 요구사항 변경 없음. 새 시맨틱 토큰 추가와 CSS 소비 교체는 API 계약 6절의 비파괴 변경이라 patch다 |
| 설계 | 렌더 시점 `color-mix(in oklch)` 대신 빌드 시점 혼합을 택했다. 산출물이 hex라 브라우저 지원 확인이 필요 없고, 대비 검사가 결과를 측정할 수 있다. 섞는 공간은 OKLab이다. 바탕이 거의 무채색이라 극좌표 OKLCH로 섞으면 색상이 끌려가기 때문이다(토큰 명세 5.11.1) |
| 구현 | `packages/tokens/src/oklab.ts`(sRGB↔OKLab, `mixOklab`, `toneValues`), 다크·라이트 팔레트의 `tone.*` 8종, 대비 쌍 CP-118~CP-121, `components.css` secondary tone 규칙 4개 교체, 시험(`oklab.test.ts` 5건, CSS 회귀 2건, 쌍 수·키 집합 갱신) |
| 검증 (2026-10-13, 로컬) | check:contrast 240/240 통과(새 쌍 13.67:1 이상), 게이트 12종, docs E2E 56/56. 이전 sRGB 혼합과의 색 차이는 기본 상태 채널당 최대 4.9/255 |
| CI · 종료 | PR #46 head `cce0505`에서 verify(node 20/22)·visual regression success. CR-050 closed(2026-10-13), 0.6.1 patch 릴리스로 배포 |

## CR-051 블록 예제 화면 (2026-10-13)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope + design / closed |
| 변경 근거 | 사용자가 2026-10-13에 남은 우선순위 3·6번 중 6번(블록 단위 패턴)부터, 예시 화면 W-063~W-065 신설 방식으로 진행하라고 선택했다. 같은 답변에서 SRS 확장을 승인으로 기록하는 데 동의했다 |
| 범위 판정 | SRS v1.8에는 블록 예제를 허용하는 FR이 없었다(W-060~W-062는 FR-CMP-010~012의 조합 예제). 새 FR-DOC-009(Should)를 SRS §19에 더하고 v1.9로 올린다. 패키지 공개 계약은 바뀌지 않으므로 changeset이 필요 없다 |
| 설계 | 필터·정렬·검증·변경 추적은 `blocks.ts` 순수 함수로 두고 화면은 그 결과만 렌더한다. W-064는 기본 `Table`로 조합해, 큰 결과 집합용 `DataTable`(W-060)과 역할을 나눈다. `Button`의 `blockedReason`은 `title`로만 노출되므로, W-063은 보이는 사유 문장을 두고 버튼이 `aria-describedby`로 가리키게 했다 |
| 구현 | `apps/docs/src/blocks.ts`, `blocks.test.ts`(6건), `block-examples.tsx`(W-063~W-065), `App.tsx` 라우트 3개, `shell.tsx` `Blocks` 내비 구역, `styles/base.css` 블록 레이아웃, `e2e/blocks.spec.ts`(4건), `e2e/workspaces.spec.ts` 폭·테마·axe 행렬에 세 경로 추가 |
| 로컬 검증 중 수정 | axe `link-in-text-block`(W-064 안내 문단 안 링크에 밑줄 없음)을 E2E 행렬이 잡아 밑줄을 추가했다. 위험 구역 버튼이 패널 폭으로 늘어나던 배치를 고쳤다 |
| 검증 (2026-10-13, 로컬) | 게이트 12종 통과(단위 시험 710/710), docs E2E 60/60(블록 4건, 폭·테마·axe 행렬 8건 포함). Lighthouse 외부 요청 0건·CLS 0. 로컬 LCP p75는 2534ms로 예산 2500ms를 넘었지만 같은 시각 main도 2566ms라 이 샌드박스의 측정 변동이다(셸 증가분은 내비 항목 3개). 배포 게이트는 Deploy Docs CI에서 판정한다 |
| CI · 종료 | PR #48 head `8d37794`에서 verify(node 20/22)·visual regression success. CR-051 closed(2026-10-13). 패키지 변경이 없어 릴리스 대상이 아니다 |

## CR-052 테마 플레이그라운드와 색 연산 공개 (2026-10-13)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope + design / closed |
| 변경 근거 | 사용자가 2026-10-13에 3순위(테마 패널)의 범위로 "패키지에 대비 함수 공개"를 골랐고, SRS 확장 승인에 동의했다 |
| 범위 판정 | 문서 사이트 화면과 패키지 공개 API 추가가 함께 들어간다. 새 FR-DOC-010(Should)을 SRS §20에 더하고 v1.10으로 올린다. API-TOK-004는 추가만 있는 변경이라 API 계약 6절에 따라 minor다(0.7.0). linked 그룹이라 css·react도 같은 버전으로 오른다 |
| 설계 | 런타임 측정이 빌드 보고서와 어긋나면 화면을 믿을 수 없으므로, 대비 계산은 새로 짜지 않고 `conductor-check-contrast`의 파싱·합성 함수를 그대로 공개했다. 컴포넌트 토큰은 해석된 값으로 내보내지므로(`--cdt-button-radius: 12px`) 시맨틱 변수만 바꾸면 버튼에 닿지 않는다. 화면은 `tokens.json`의 `alias` 사슬을 따라 영향받는 모든 변수를 재정의한다. `accent.strong`은 원본 쌍의 OKLab 차이를 유지해 파생하므로 기본 입력에서 원본 값이 그대로 나온다. 재정의는 미리보기 루트에만 두고 포털 컴포넌트는 미리보기에 넣지 않았다 |
| 구현 | `packages/tokens/src/measure.ts`, `index.ts` export, `oklab.ts`(`OklabColor` 공개, `ToneName` 문서화), `measure.test.ts`(6건, 선언된 240개 검사 전부와 일치 확인), `etc/tokens.api.md`, `.changeset/runtime-contrast-oklab.md`; `apps/docs/src/theme-overrides.ts`, `theme-overrides.test.ts`(7건), `theme-playground.tsx`, `App.tsx`, `shell.tsx`, `styles/base.css`, `e2e/playground.spec.ts`(5건), `e2e/workspaces.spec.ts` 행렬에 경로 추가 |
| 로컬 검증 중 수정 | 순수 모듈 이름이 화면과 같아(`theme-playground.ts`/`.tsx`) 동적 import가 순수 모듈로 해석됐다. `theme-overrides.ts`로 바꿨다. 안내 배너의 굵은 글자가 줄을 나누던 배치를 고쳤다. 게이트가 잡은 세 건도 고쳤다: lint:tokens(docs 시험 고정값·프리셋 색·rem 폭 → 파일·줄 허용 주석과 간격 토큰), 공개 export 목록 시험(새 함수 4개 추가, 원시 토큰 미노출 단언은 유지), `.d.ts`의 `any` 단어(주석 표현 수정) |
| 검증 (2026-10-13, 로컬) | 게이트 12종 통과(단위 시험 723/723, check:api는 추가만), docs E2E 65/65(플레이그라운드 5건, 폭·테마·axe 행렬 8건 포함). Lighthouse 외부 요청 0건·CLS 0, 로컬 LCP p75 2549ms(샌드박스 변동. CR-051 병합 뒤 main의 Deploy Docs CI는 같은 예산으로 통과했다) |
| CI · 종료 | PR #49 head `ca6f161`에서 verify(node 20/22)·visual regression success. CR-052 closed(2026-10-13). tokens minor changeset이 다음 버전 PR에서 0.7.0을 만든다 |

## CR-053 문서 언어 영어 통일과 패키지 문구 prop화 (2026-10-13)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope + design / closed |
| 변경 근거 | 사용자가 2026-10-13에 경쟁력 평가 리포트의 1·2·4번 진행을 지시하고, 1번의 방식으로 "영어 + 패키지 문구 prop화"를 골랐다 |
| 범위 판정 | 사이트 언어와 컴포넌트 문구 재정의를 정한 FR이 없었다. 새 FR 대신 FR-DOC-001 AC-5와 FR-CMP-013 AC-5를 더한다(SRS §21, v1.11). `labels` prop 추가는 비파괴지만 기본 문구가 바뀌므로 react는 minor, 토큰 설명만 바뀌는 tokens는 patch다 |
| 설계 | 문구 기본값과 타입은 `labels.ts` 한곳에 둔다. 컴포넌트는 `{ ...DEFAULT, ...labels }`로 병합하므로 일부만 넘겨도 된다. 개수·이름을 끼워 넣는 문구는 함수로 받아 어순이 다른 언어도 표현할 수 있다. 기본값 상수는 공개하지 않고 타입만 공개해 API 면을 좁혔다 |
| 구현 | `packages/react/src/labels.ts`(타입·영어 기본값), `workbench.tsx`·`relation.tsx`의 문구 전부를 `labels`로 교체, `tsup.config.ts` 진입점에 `labels.ts` 추가, `index.ts` 타입 export, `testing/labels.test.tsx`(4건), 기존 시험의 문구 단언을 영어 기본값으로 갱신, `etc/react.api.md`; `packages/tokens/src/scales.ts` 설명 3건; 문서 사이트 W-030·W-040·W-060~W-065와 내비·카탈로그 표본 문구 영어화, e2e 단언 갱신 |
| 남긴 한국어 | CJK 줄바꿈·IME 검사용 표본만 남겼다: W-060~W-062의 `long` 상태 문구, W-060 첫 표본 제목의 "검색 조건"(e2e가 실제 한국어로 IME 조합 검색을 검사한다). 각 위치에 목적을 적은 주석이 있다 |
| 로컬 검증 중 수정 | `labels.ts`가 tsup 진입점에 없어 `dist/labels.js`가 생기지 않았고 docs 빌드가 실패했다(진입점 추가). 실제 브라우저에서는 클립보드가 동작해 a11y 시나리오의 기대 문구가 달라졌다. 세 결과 문구가 모두 `Cop`으로 시작하도록 "Copy unavailable …"로 다듬고 단언을 맞췄다 |
| 검증 (2026-10-13, 로컬) | 게이트 12종 통과(단위 시험 727/727, a11y 238/238, check:api는 추가만), docs E2E 65/65 |
| CI · 종료 | PR #51 head `9a3a91a`에서 verify(node 20/22)·visual regression success. CR-053 closed(2026-10-13) |

## CR-054 알림·날짜·명령·페이지 컴포넌트 (2026-10-13)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope + design / closed |
| 변경 근거 | 사용자가 2026-10-13에 경쟁력 평가 리포트 1·2·4번 진행을 지시했고, DatePicker 방식으로 react-day-picker 의존을 골랐다 |
| 범위 판정 | 네 컴포넌트를 허용하는 FR이 없었고, FR-CMP-008은 토스트를 명시적으로 제외했다. 새 FR-CMP-014를 SRS §22(v1.12)에 더하고 두 예외 문구를 고친다. 새 export만 있는 비파괴 변경이라 react·css는 minor다 |
| 설계 | ADR-004대로 상호작용은 직접 짜지 않는다. Toast는 Radix Toast, DatePicker는 react-day-picker와 Radix Popover, CommandPalette는 Radix Dialog와 이미 쓰던 downshift combobox, Pagination은 기본 버튼에 맡긴다. react-day-picker 자체 CSS는 쓰지 않고, 모든 부분 클래스를 `cdt-date-picker__*`로 바꿔 `controls.css`가 칠한다. 의존성 버전은 공개 2주가 넘은 것을 골랐다(react-toast 1.3.x는 공개 하루째라 1.2.23) |
| 구현 | `packages/react/src/toast.tsx`, `date-picker.tsx`, `command.tsx`, `pagination.tsx`, `labels.ts`(타입 4종), `form.tsx`(`FieldContext`·`useFieldControl` 모듈 내부 공유), `tsup.config.ts` 진입점, `index.ts` export, `testing/controls.test.tsx`(10건), 레지스트리·a11y 시나리오(열린 상태 axe 2건 포함); `packages/css/src/controls.css`, `build.mjs`; 카탈로그 FAMILIES·ROOT_CLASSES·미리보기 4종, 지침 4종(Banner의 "토스트 없음" 지침을 Toast로 연결), `e2e/controls.spec.ts`(4건) |
| 로컬 검증 중 수정 | ① CSS 계약 시험이 세 가지를 잡았다: 규칙 없는 `cdt-pagination`, 스타일 없는 `cdt-btn--tone-neutral`, 런타임에 만든 `cdt-date-picker__*` 클래스를 정적 스캔이 못 읽는 문제(`cx` 템플릿으로 접두사를 드러냄). ② 하이드레이션 시험: 닫힌 팔레트에서도 downshift가 입력 ref를 검사해 경고했다(콤보박스를 열린 동안만 마운트). ③ 키보드 시험: `Dialog.Trigger` 없이 연 팔레트가 닫힌 뒤 포커스를 body로 보냈다. 입력이 Radix `onOpenAutoFocus`보다 먼저 포커스를 가져가 그 이벤트가 오지 않았으므로, 여는 렌더에서 포커스 요소를 기억해 닫을 때 돌려준다(단위 시험 추가). ④ 문서 미리보기 안에서 고정 위치 Toast 뷰포트가 변형된 조상에 갇혀 잘렸다(미리보기에서는 body로 portal). 닫기 버튼을 모서리에 고정했다 |
| 검증 (2026-10-13, 로컬) | 게이트 12종 통과(단위 시험 744/744, a11y 258/258, size: Button 1.33KiB·css 12.63KiB, check:api는 추가만), docs E2E 69/69 |
| CI 1차 | PR #53 head `254c471`에서 visual regression 실패. 카탈로그 타일 수 고정값(47)과 전체 화면 기준 이미지 한 장 때문이다(DEV-056). 타일 수를 생성 메타데이터에서 읽게 고치고 그 이미지만 갱신했다. 카탈로그 군 설명을 새 구성원에 맞췄고, 좁은 타일에서는 Pagination 형제 수를 0으로 줄였다. 로컬 시각 회귀 27/27 |
| CI · 종료 | PR #53 head `684370d`에서 verify(node 20·22)와 visual regression이 모두 통과했다. DEV-056을 닫고 CR-054를 종료한다 |

## CR-055 agent-ai-platform 파일럿 적용 (2026-10-13)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope wording + 소비자 검증 / closed |
| 변경 근거 | 사용자가 2026-10-13에 경쟁력 평가 리포트 4번을 "파일럿: 토큰·CSS·셸 교체"로 골랐고, 그 저장소에 PR을 만드는 것까지 지시했다 |
| 범위 판정 | 파일럿은 agent-ai-platform의 작업이고 Conductor의 산출물(패키지·문서 사이트)은 바뀌지 않는다. 그래서 새 FR은 없다. 다만 SRS 4.3 Out of Scope와 PRD NG-4가 "저장소 마이그레이션"을 제외한다고만 적어 이번 작업과 어긋나 보였으므로, 그 경계(소비 저장소의 결정)를 문구로 밝혔다 |
| 소비 저장소 작업 | ① `styles/tokens.css`의 기존 변수를 모두 `var(--cdt-…)` 별칭으로 바꿨다. ② `main.tsx`가 `component.css`를 먼저 불러온다. ③ `index.html`에 `data-cdt-theme="dark"`를 둔다. ④ 셸을 Conductor 컴포넌트로 다시 만들었다. ⑤ 그 저장소의 ADR-021, 프런트엔드 아키텍처, 토큰 문서 §7-8, 원장, 릴리스 노트 DS-PILOT-01을 갱신했다. 그 저장소의 규칙상 신규 shall이 없어 CR 없이 ADR로 기록한다 |
| 적용 중 드러난 것 | ① 레이어 밖 전역 `a` 색 규칙이 NavList 항목을 칠했다(소비자 쪽에서 `cdt-*`를 제외). ② `component.css`에 reset이 없어 NavList 링을 패키지가 그리지 않는다(DEV-057). ③ 라우트 리다이렉트만으로 main이 포커스를 받아 화면 전체에 링이 그려졌다(소비자 쪽에서 main 링을 끔). ④ 메뉴로 이동하면 포커스가 body로 빠졌다(DEV-058, 소비자 쪽에서 우회) |
| 검증 (2026-10-13, 소비 저장소 로컬) | `pnpm lint`, `pnpm dep:check`, web typecheck, web 시험 124/124(신규 3건, 포커스 시험은 수정 없이 실패함을 확인), web build 통과. `pnpm sca`는 변경 전과 같다(high 9건, `packages/api`). Chromium 1440px·390px 화면 확인 |
| 소비 저장소 PR | [89sooner/agent-ai-platform#3](https://github.com/89sooner/agent-ai-platform/pull/3). 첫 push(`9c9471d`)에서 이 파일럿과 무관한 두 게이트가 실패했다. `sca`는 api의 fastify·fast-uri 권고, `test`는 testcontainers 정리 경합(57P01)이었고, main도 2026-08-07에 같은 경합으로 실패한 적이 있다. 사용자 결정(2026-10-13, "둘 다")으로 같은 PR에서 고쳤다(`86f4ff4`, `e43bf3f`). 그 저장소 릴리스 노트 DS-PILOT-01 §4에 기록했다 |
| CI · 종료 | design-system PR #54 head `bd0637d`: verify(node 20·22)·visual regression 통과. agent-ai-platform#3 head `e43bf3f`: lint·typecheck·build·test·sca·eval·migration-dry-run·terraform-validate 8종 통과. CR-055를 종료한다. 소비 저장소 PR의 병합은 그 저장소 소유자가 결정한다. DEV-057·DEV-058은 open으로 남으며, 패키지 쪽 해법은 후속 CR 후보다 |

## CR-056 포커스 결함 수정 (2026-10-14)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | defect fix / closed |
| 변경 근거 | CR-055 파일럿이 DEV-057·DEV-058을 열었고, 사용자가 2026-10-14에 두 건을 순서대로 고치라고 지시했다 |
| 범위 판정 | 새 shall이 없다. FR-A11Y-001 AC-1(포커스 링)과 FR-A11Y-002(포커스 이동·복귀)가 이미 요구하는 동작을 `component.css` 진입점(FR-CSS-002 예외)과 오버레이 안 라우트 변경에서도 지키게 하는 결함 수정이다. 공개 API 변화가 없어 react·css patch다 |
| DEV-057 조사 | `component.css`만 불러오는 브라우저 시험을 새로 만들었다(`component-css.browser.test.tsx`). 이 시험은 a11y 시나리오 전체를 Tab으로 따라가며, cdt 요소이거나 그 안에 있는 포커스 지점마다 토큰 링을 확인한다. 수정 전 16곳이 브라우저 기본 외곽선으로 떨어졌다. NavList 항목, skip link, Table·DataTable 스크롤 영역, CodeBlock, 상호작용 Timeline 단계, 패키지가 렌더하는 PathList·RelationGraph의 `summary`·`a`, Breadcrumb 안의 링크다. 스크롤 영역 두 곳은 전체 번들에서도 링이 없었다. 자기 inset 하이라이트가 reset의 링을 덮고 있었다 |
| DEV-057 수정 | 컴포넌트 레이어 맨 앞에 `:where([class*="cdt-"], [class*="cdt-"] *):focus-visible` 링을 둔다. 명시성 0이라 reset과 같은 관계를 유지한다. 뒤따르는 컴포넌트 규칙이 box-shadow를 정하면 그것이 이기고, 그림자를 가진 컨트롤은 아래 목록에서 링을 다시 선언한다. `.cdt-table__scroll:focus-visible`을 그 목록에 더했다 |
| DEV-058 수정 | `AppShell`이 라우트가 바뀔 때마다 "main에 갚을 포커스"를 기록한다. Dialog·Drawer·DropdownMenu·Popover Content는 닫힐 때 그것을 소비하고 트리거 대신 main으로 포커스를 보낸다. 성공 여부로 판단하지 않는 이유가 있다. 메뉴는 열린 동안 포커스 범위가 이동을 되돌리고, 같은 렌더에서 닫히는 Dialog는 Radix가 한 태스크 뒤에 트리거로 복귀시켜서 그 시점에는 확인할 수 없다(실측). 다음 키·포인터 입력에서 기록을 버리므로 나중의 무관한 닫힘에는 영향이 없다. 소비자가 `onCloseAutoFocus`에서 `preventDefault()`를 부르면 소비자 처리가 우선한다. 모듈 내부 context(`route-focus.ts`)이며 공개 export는 없다 |
| 시험 | `component-css.browser.test.tsx`(1건, a11y 설정에 등록). `a11y.browser.test.tsx` DEV-058 3건: 메뉴 항목 이동, 라우트 변경 없는 Escape 복귀, Dialog 안 이동. 수정 없이 돌리면 메뉴·Dialog 2건이 실패한다 |
| 검증 (2026-10-14, 로컬) | 게이트 12종 통과. 단위 744/744, a11y 262/262(skip 1), size(Button 1.33KiB, css 12.66KiB), check:api 변화 없음 |
| CI · 종료 | PR #55 head `51d33ea`에서 verify(node 20·22)·visual regression 통과. DEV-057·DEV-058을 닫고 CR-056을 종료한다. agent-ai-platform의 임시 처리(main 링 끄기, 메뉴 닫힘 포커스)는 이 수정이 담긴 릴리스로 올릴 때 걷어낸다 |

## CR-057 커서 규칙 (2026-10-15)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | defect fix + design rule / closed |
| 변경 근거 | 사용자가 2026-10-15에 "컴포넌트 내부에 텍스트가 있으면 커서가 입력 가능한 것처럼 바뀐다"고 보고하고 확인·조사를 지시했다. 조사 결과를 본 뒤 제안대로 구현하고 0.8.2까지 릴리스하라고 지시했다 |
| 측정 방법 | 브라우저에는 커서 모양을 읽는 API가 없다. 그래서 Xvfb 위에 Chromium을 화면 모드로 띄웠다. `XWarpPointer`로 실제 X 포인터를 각 컴포넌트 텍스트 위로 옮기고, `ffmpeg -f x11grab -draw_mouse 1`로 커서까지 함께 캡처했다. 문서 사이트 카탈로그의 텍스트 노드 전체에 대해 계산된 `cursor`·`user-select`도 조사했다 |
| 발견 | ① 전체 번들에서도 인터페이스 레이블(Badge, FilterChip, Kbd, NavList 섹션 레이블, Meter 값 등)은 `cursor: auto`였고, 실제로 I자 커서가 보였다. 컨트롤(버튼, 탭, 메뉴 항목, 옵션)은 `pointer`였다. ② `component.css`만 불러온 페이지에서는 `.cdt-btn`이 화살표였다. `button { cursor: pointer }`가 `cdt.reset`에만 있었기 때문이다. agent-ai-platform은 자체 전역 규칙이 있어 이 결함이 가려져 있었다 |
| 범위 판정 | 새 shall이 없다. FR-CSS-002 예외(`component.css`)가 reset 없이도 같은 컴포넌트 시각을 주어야 한다는 기존 요구와, FR-CMP-002 AC-4(비활성 `not-allowed`)의 연장선이다. 공개 API 변화가 없어 css patch다. 규칙은 파생 명세(컴포넌트 명세 §1.5)에 적는다 |
| 수정 | 컴포넌트 레이어에 명시성 0(`:where`) 규칙 셋을 둔다. ① `button[class*="cdt-"]`와 cdt 요소 안의 `button`은 `pointer`다(reset과 같은 관계라 비활성·진행 규칙이 이긴다). ② 인터페이스 레이블은 `default`다. ③ 링크·컨트롤 안에서는 그 커서를 상속한다. Spinner 레이블은 규칙이 `cdt.base`에 있어야 하므로(DEV-029) 그곳에 둔다. StatusBadge는 식별용 클래스라 `.cdt-badge`로 덮인다. `user-select`는 바꾸지 않는다 |
| 시험 | `cursor-contract.ts`는 a11y 시나리오 전체(열린 상태 포함)를 렌더해 두 가지를 검사한다. 활성 컨트롤의 텍스트 위 커서가 `pointer`인지, 인터페이스 레이블이 `default`인지다. `component-css.browser.test.tsx`(component.css 단독)와 `a11y.browser.test.tsx`(전체 번들)에서 각각 돌린다. 수정 전에는 두 시험이 위반 69건으로 실패했다(component.css의 `.cdt-btn` 33건, Select 트리거, Dialog·Drawer 닫기, Badge 10건, FilterChip, Timeline 단계 등). 수정 후 0건이다. 기존 계약 시험 두 건(Spinner 레이블의 레이어, IDENTITY_CLASSES)이 첫 구현을 잡아 위 형태로 바로잡았다 |
| 검증 (2026-10-15, 로컬) | 게이트 12종 통과. 단위 744/744, a11y 264/264(skip 1), size(Button 1.33KiB, css 12.82KiB). 실제 커서 재캡처: 레이블은 I자에서 화살표로, component.css 버튼은 화살표에서 손가락으로 바뀌었다. 표 셀은 I자를 유지한다 |
| CI · 종료 | PR #57 head `02d2bbe`에서 verify(node 20·22)·visual regression 통과. CR-057을 종료한다. 릴리스는 css 0.8.2 |

## CR-058 Drawer 쌓임 순서와 Radix 버전 정렬 (2026-10-15)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | defect fix + dependency hygiene / closed |
| 변경 근거 | agent-ai-platform이 DS-PILOT-05에서 Step 드로어를 Conductor `Drawer`로 바꾸면서 두 결함을 찾았다. 하나는 패널이 가림막 아래에 깔려 보이지도 누를 수도 없는 것이고, 다른 하나는 Radix 내부 모듈이 번들에 여러 벌 들어가 JS가 33KB 늘어난 것이다. 사용자가 2026-10-15에 수정과 0.8.3 릴리스를 지시했다 |
| 원인 | ① `overlay.drawerZ` → `{z.drawer}`(30). 같은 Content가 함께 그리는 `cdt-overlay`는 `overlay.scrimZ` → `{z.overlay}`(40)다. Dialog는 `overlay.contentZ`(`{z.popover}`, 50)라 문제가 없었다. 토큰 명세 표가 처음부터 이렇게 적혀 있었고, 열린 Drawer의 쌓임 순서를 보는 시험이 없었다(시각 회귀는 OD-002로 v1 게이트가 아니다). ② Radix 고정 버전 10개가 2026년 여러 배포 묶음에 흩어져 있었다(예: dialog 1.1.19, select 2.2.5). 그래서 `react-focus-scope`·`react-presence`·`react-dismissable-layer`가 각각 2~3벌씩 설치됐다 |
| 범위 판정 | 새 shall이 없다. FR-CMP-006 AC-4는 오버레이가 `z.overlay`·`z.popover` 토큰을 쓰라고 요구한다. 가림막 위 패널이 `z.popover`를 쓰는 것은 그 요구 안이다. `z.drawer`는 가림막 없는 사이드 내비(`page.navZ`)에 남는다. 의존성 정렬은 공급망 정책(정확한 버전 고정, R-3) 안의 버전 선택이다. 공개 API 변화가 없어 tokens·css·react patch다 |
| 수정 | ① `overlay.drawerZ` → `{z.popover}`. ② Radix 고정 버전을 2026-07-24 배포 묶음으로 맞췄다. 바뀐 것은 checkbox 1.3.2→1.3.11, dialog 1.1.19→1.1.23, dropdown-menu 2.1.20→2.1.24, select 2.2.5→2.3.7, switch 1.2.5→1.3.7, tooltip 1.2.12→1.2.16이다. 나머지 4개(collapsible·popover·tabs·toast)는 이미 그 묶음이었다. 2026-10-12 최신 묶음은 배포 3일째라 고르지 않았다(THR-003). 정렬 뒤 위 내부 모듈은 모두 한 벌이다 |
| 시험 | `stacking-contract.ts`는 a11y 시나리오 전체를 렌더한다. 유한 애니메이션을 끝낸 뒤, 열린 오버레이 표면(dialog·drawer·popover·menu·tooltip·select 내용)마다 중심점의 최상단 요소가 그 표면 안인지 본다. component.css 단독과 전체 번들에서 각각 돌린다. 수정 전에는 두 시험이 "Drawer open: .cdt-drawer is covered by div.cdt-overlay"로 실패했고, 수정 후 0건이다 |
| 검증 (2026-10-15, 로컬) | 게이트 12종 통과. 단위 744/744, a11y 266/266(skip 1), size(Button 1.33KiB, css 12.82KiB), check:api 변화 없음 |
| CI · 종료 | PR #59 head `7e986b7`에서 verify(node 20·22)·visual regression 통과. select 2.3.7 등 Radix 정렬 뒤에도 시각 회귀 차이가 없다. CR-058을 종료한다. 릴리스는 0.8.3(tokens·css·react). agent-ai-platform의 Drawer 임시 처리는 0.8.3으로 올릴 때 걷어낸다 |

## CR-059 Checkbox·Switch 시각 크기와 포커스 링 (2026-10-15)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | defect fix / closed |
| 변경 근거 | 사용자가 2026-10-15에 체크박스가 다른 컴포넌트에 비해 너무 크고, Switch의 겉 테두리가 이상하다고 보고했다 |
| 원인 | ① C-055는 "20×20 상자 + 40px 투명 히트 영역"으로 결정했는데, `.cdt-checkbox`가 `inline-size`와 `min-block-size`를 모두 `input.minHeight`(40px)로 받아 40×40 상자 자체를 그렸다(DEV-059). ② C-054는 24px 트랙을 40px 투명 히트 영역 안에 두었는데, 버튼 상자가 42×40이고 트랙은 `::before`였다. 그래서 `:focus-visible`의 `focusRing` 그림자가 트랙이 아니라 42×40 pill(거의 원)에 그려져 트랙 바깥에 큰 고리가 떴다. ③ `.cdt-switch--invalid`·`.cdt-checkbox--invalid` 경계 규칙이 기본 경계 선언보다 앞에 있어 오류 경계가 보이지 않았다 |
| 범위 판정 | 새 shall이 없다. FR-CMP-007 AC-5의 40px(좁은 화면 42px)는 C-054·C-055 결정대로 히트 영역 높이로 충족한다. 포커스 링은 여전히 포커스 받은 요소의 `box-shadow`라 FR-A11Y-002·QA-004 시험 계약이 그대로다. 공개 API·토큰 변화가 없어 css patch다 |
| 수정 | 버튼 상자 = 시각 크기: Checkbox 20×20(`radius.xs`, 체크 글리프 `font.size.xs`), Switch 42×24 트랙(`radius.pill`). 히트 영역은 `::after`(절대 위치, 세로 중앙, `min-block-size: var(--cdt-input-min-height)`, 좁은 화면 `-compact`). 트랙의 무거운 내부 그림자와 상자 위 하이라이트 선은 뺐다. 오류 경계 규칙을 기본 선언 뒤로 옮겼다 |
| 시험 | `bundle.test.ts`에 "FR-CMP-007 AC-5 / CR-059" 추가: 상자 20×20, 트랙 42×24, `::after` 히트 영역이 `input.minHeight`. 기존 AC-5 좁은 화면 시험은 `::after` 규칙으로 판정한다 |
| 검증 (2026-10-15, 로컬) | 게이트 12종 통과. 단위 745/745, a11y 266/266(skip 1) |
| CI · 종료 | PR #62 head `105eeb4`에서 verify(node 20·22)·visual regression 통과. 첫 head `da8e920`에서는 `AllComponents-grayscale-dark` 한 장이 기준을 넘어, DEV-045 방법으로 그 한 장만 갱신했다. CR-059를 종료한다. 릴리스는 0.8.4(css patch; linked 그룹 정렬) |

## CR-060 확인·선택·식별·숫자 입력 컴포넌트 (2026-10-18)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope + design / closed |
| 변경 근거 | 사용자가 2026-10-18에 최신 디자인 시스템과 비교해 미제공 컴포넌트를 점검하라고 했다. shadcn/ui(2026-10-16), Radix Themes, Vercel AI Elements(2026-10-14) 저장소를 직접 받아 비교했다. 사용자는 그중 1번 묶음(기본 공백 5종)의 진행을 지시했다. 파일럿 앱 agent-ai-platform이 radio 3곳, number 3곳, `aria-pressed` 토글 3곳, 이니셜 2곳을 직접 만들어 쓰고 있었고, 되돌릴 수 없는 작업 확인용 `alertdialog` 역할은 Conductor에 없었다 |
| 범위 판정 | 다섯 컴포넌트를 허용하는 FR이 없었다. 새 FR-CMP-015를 SRS §24(v1.14)에 더한다. F-X-009(도메인 컴포넌트 이식 금지)와 겹치지 않는다. 다섯 모두 도메인과 무관한 범용 컨트롤이다. 새 export만 있는 비파괴 변경이라 react·css minor다 |
| 설계 | ADR-004대로 상호작용을 직접 짜지 않는다. AlertDialog·RadioGroup·ToggleGroup·Avatar는 Radix 프리미티브, NumberInput은 기본 `<input type="number">`(spinbutton 역할·화살표 증감·검증)다. 증감 버튼은 `stepUp`/`stepDown` 후 `input` 이벤트를 보내 React `onChange`가 타이핑과 같게 발생한다. Radix 버전은 CR-058 규칙대로 2026-07-24 묶음(alert-dialog 1.1.23, radio-group 1.4.7, toggle-group 1.1.19, avatar 1.2.6)을 골랐다. 10-12 최신 묶음(1.2.x 등)은 공개 2주가 안 됐다. 설치 뒤 `react-focus-scope`·`react-presence`·`react-dismissable-layer`·`react-roving-focus`가 각각 한 벌이다. RadioGroup이 `Field` 라벨로 이름을 받도록 Field 라벨에 `id`를 더했다 |
| 구현 | `packages/react/src/alert-dialog.tsx`, `selection.tsx`, `avatar.tsx`, `number-input.tsx`, `labels.ts`(`NumberInputLabels`), `form.tsx`(라벨 id, `useMissingLabelWarning` 모듈 내부 공유), `index.ts`·`tsup.config.ts` 진입점, `testing/selection.test.tsx`, 레지스트리·a11y 시나리오(`alertdialog` 오버레이 역할 추가); `packages/css/src/controls.css`; 카탈로그 FAMILIES·ROOT_CLASSES·미리보기 5종·지침 5종 |
| 로컬 검증 중 수정 | ① NumberInput 시험이 최대값에서 두 번째 증가 클릭에도 `onChange`를 기대했다. 값이 바뀌지 않으면 React는 이벤트를 내지 않는 게 맞아 기대값을 고쳤다. ② NumberInput 키보드 시나리오가 `[role=spinbutton]`으로 찾았는데, 기본 input의 역할은 암묵적이라 속성 선택자에 걸리지 않는다. `input[type=number]`로 바꿨다. ③ 카탈로그 Avatar 미리보기에 간격이 없어 문서 레이아웃 클래스 `docs-avatar-row`를 더했다. ④ CSS 클래스 계약 시험이 규칙 없는 클래스 5개(`cdt-alert-dialog`, `cdt-btn--tone-neutral`, 보간 접두사 `cdt-btn--tone-`, `cdt-number-input--locked`, `cdt-radio__label`)를 잡았다. 쓰지 않는 클래스는 지우고, 버튼 톤은 리터럴로 쓰고, `cdt-alert-dialog`에는 결과를 알리는 설명을 secondary 대비로 올리는 규칙을 줬다. ⑤ 축소 모션 시험이 고정값 `--cdt-input-transition`을 잡아 `--cdt-motion-fast`로 바꿨다. ⑥ 문서 E2E 포커스 순서 시험이 `tabindex=-1`인 NumberInput 증감 버튼을 Tab 정지점으로 셌고, `data-orientation`이 없는 ToggleGroup 루트를 roving 그룹으로 알아보지 못했다. 시험을 실제 Tab 순서(`tabindex=-1` 제외)와 Radix 항목을 가진 그룹 루트로 고쳤다 |
| 검증 (2026-10-18, 로컬) | 게이트 12종 통과(단위 768/768, a11y 294/294 skip 1, size: Button 1.33KiB·css 13.55KiB, check:api는 추가만), 문서 E2E 69/69, 시각 회귀 27/27(DEV-045 방법으로 전체 카탈로그 기준 이미지 1장만 갱신). Lighthouse LCP p75는 이 샌드박스에서 2571ms로 예산 2500ms를 넘었으나, 같은 조건의 main 빌드도 2583ms였다(첫 청크 증가 99바이트, 늘어난 25KB는 지연 로드되는 catalog 청크). 판정은 CI다 |
| CI · 종료 | PR #64 head `93cbd63`에서 verify(node 20·22, Lighthouse 포함)·visual regression 통과. 로컬 LCP 초과는 샌드박스 환경 때문이었다. CR-060을 종료한다. 릴리스는 react·css minor(0.9.0) |

## CR-061 에이전트 대화 컴포넌트 (2026-10-18)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope + design / closed |
| 변경 근거 | 사용자가 CR-060 점검 결과 뒤 2026-10-18에 "Vercel AI Elements도 도입해라"라고 지시했다. AI Elements(2026-10-14 저장소)는 npm 패키지가 아니라 shadcn 레지스트리로, Tailwind 클래스와 `ai`·shiki·katex·mermaid·xyflow·rive·streamdown 의존성을 소스째 복사하는 방식이다. 그대로 들이면 ADR-002(바닐라 CSS)와 공급망 정책(보안 아키텍처 3.1)에 어긋나 사용자에게 방식을 물었다. 사용자는 ① Conductor 방식 재구현(토큰·Radix, Tailwind·shadcn 없음), ② 핵심 에이전트 UI 1차분(Message/Conversation, PromptInput, Reasoning/Tool, Confirmation, Sources/InlineCitation, Suggestion, Shimmer; 코드 하이라이트·수식·다이어그램·캔버스·애니메이션 런타임 제외), ③ 특정 SDK에 묶이지 않는 props를 골랐다 |
| 범위 판정 | 에이전트 대화 UI를 허용하는 FR이 없었다. 새 FR-CMP-016을 SRS §25(v1.15)에 더한다. F-X-009는 원본 저장소의 도메인 컴포넌트(`.thread-page`, `.approval-card-*`, `.run-summary`, `.tool-grid`) 이식을 막는다. 이 CR은 원본 CSS를 옮기지 않고, AI Elements의 공개 구성 요소 단위를 기준으로 범용 props(`from`, `status`, `input`/`output`, `onApprove`/`onReject`)만 받는 컴포넌트를 새로 만든다. 승인 판단·실행은 소비자 서버의 몫이고 `Confirmation`은 결정만 모은다. 새 export만 있는 비파괴 변경이라 react·css minor다 |
| 설계 | ADR-004대로 상호작용을 직접 짜지 않는다. Reasoning·Tool·Sources는 Radix Collapsible, InlineCitation은 Radix Popover(기존 의존성)다. Conversation은 `role="log"` 영역이며, MutationObserver로 바닥에 붙어 있을 때만 새 내용을 따라 내려가고 위로 읽는 중에는 "Scroll to latest message" 버튼을 띄운다. PromptInput은 기본 `<form>`·`<textarea>`이며, Enter 전송·Shift+Enter 줄바꿈·IME 조합 중 Enter 무시(`isComposing`·keyCode 229)를 처리한다. 응답 중에는 전송 버튼이 Stop으로 바뀐다. 모든 문구는 `labels`로 바꿀 수 있다(CR-053). 새 런타임 의존성은 없다 |
| 구현 | `packages/react/src/agent.tsx`, `labels.ts`(9개 Labels 타입), `index.ts`·`tsup.config.ts` 진입점, `testing/agent.test.tsx`, 공개 레지스트리·a11y 시나리오; `packages/css/src/agent.css`(`build.mjs` 묶음 순서 `controls.css` 다음); 카탈로그 Agent family·ROOT_CLASSES·미리보기 11종·지침 11종 |
| 로컬 검증 중 수정 | ① 포커스 링 계약이 PromptInput 링을 래퍼(`:has`)에 그린 것을 잡았다. 계약은 포커스된 요소 자신에 링이 있어야 하므로 textarea가 테두리 필드가 되고 자기 `:focus-visible` 링을 갖도록 바꿨다. ② 레지스트리 시험이 Shimmer·Suggestion 시나리오 누락, Conversation·Message·Tool·Suggestion 키보드 경로 누락, PromptInput 키보드 시나리오 중복을 잡아 공개 컴포넌트마다 키보드 시나리오 하나로 맞췄다. ③ 없는 토큰 `--cdt-font-family-mono`를 `--cdt-font-mono`로 고쳤다. ④ Tool `labels.status` 부분 덮어쓰기 타입을 키별 병합에 맞췄다 |
| 로컬 검증 중 수정 (계속) | ⑤ CSS 클래스 계약 시험이 규칙 없는 루트 클래스 `cdt-reasoning`·`cdt-sources`를 잡아 폭 제한 규칙을 줬다. ⑥ 공개 선언 `any` 금지 시험이 Tool `output` 문서 주석의 영어 단어 "any"를 잡아 문구를 바꿨다. ⑦ 카탈로그 Agent family에 아이콘과 설명이 없어 기본 문구가 보였다. `FAMILY_INFO`에 더했다 |
| CI 실패와 수정 (2026-10-18) | PR #66 head `fed36d2`에서 verify(node 20·22)의 Lighthouse가 실패했다. LCP p75 2528ms로 예산 2500ms(NFR-001)를 넘었다. main은 2419ms였다. 원인: Lighthouse 정적 서버는 압축하지 않아 원본 바이트가 그대로 오가는데, agent.css가 `index.css`에 들어가 렌더 차단 CSS가 9.5KB 늘었다. 이 CSS는 동시에 받는 JS와 대역폭을 나눠 받아 약 100ms가 늦어졌다. CSS 압축으로는 2~3KB만 줄어 사용자에게 방식을 물었다. 사용자가 고른 대로 agent.css를 선택 진입점 `@conductor-by-89soone/css/agent.css`로 분리했다(FR-CMP-016 AC-10). `index.css`·`component.css`는 main과 같은 크기로 돌아왔고(문서 사이트 첫 화면 CSS 파일 해시까지 동일), 문서 사이트는 카탈로그 청크에서만 불러온다. CSS 클래스 계약·카탈로그 클래스 검사·a11y 브라우저 시험은 두 파일을 함께 읽고, `bundle.test.ts`에 분리 계약(층, 토큰 미선언, 4KB 예산, 본 묶음에 없음)을 더했다. 시작 안내와 DESIGN.md에 import 한 줄을 더했다 |
| 검증 (2026-10-18, 로컬, 수정 전) | 게이트 12종 통과(단위 798/798, a11y 344/344 skip 1, size: Button 1.33KiB·css 14.63KiB, check:api는 추가만), 문서 E2E 69/69, 시각 회귀 27/27(DEV-045 방법으로 전체 카탈로그 기준 이미지 1장만 갱신), 문서 검증기 `--strict` 통과. 판정은 CI다 |
| 검증 (2026-10-18, 로컬, 분리 후) | 게이트 12종 통과(단위 805/805, a11y 344/344 skip 1, css index.css 13.76KB gzip·agent.css 2.0KB gzip), 문서 E2E 69/69, 시각 회귀 27/27(기준 이미지 추가 변경 없음) |
| CI · 종료 | PR #66 head `448bb7d`에서 verify(node 20·22, Lighthouse LCP p75 2441ms/2500ms 포함)·visual regression 통과. CR-061을 종료한다. 릴리스는 react·css minor(0.10.0) |

## CR-062 닫힌 Tool 카드의 여백 (2026-10-19)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | defect fix / closed |
| 변경 근거 | 파일럿 앱 agent-ai-platform이 D-040 Step Timeline을 에이전트 대화 컴포넌트로 바꾸다가(DS-PILOT-11) 닫힌 `Tool` 카드 아래에 12px 빈 띠를 발견했고, 앱 `app.css`에 임시 규칙을 두었다. 사용자가 2026-10-19에 0.10.1로 고치고 릴리스하라고 지시했다 |
| 원인 | Radix Collapsible은 닫힌 내용을 언마운트하지 않고 `hidden` 속성을 붙여 남긴다(자식만 비운다). `.cdt-tool__content { display: grid; padding: 0 space-3 space-3 }`가 UA의 `[hidden] { display: none }`보다 우선해, 비어 있는 내용 상자가 아래 padding 12px만큼 남았다(DEV-060). `.cdt-reasoning__content`·`.cdt-sources__content`는 `display`를 지정하지 않아 증상이 없었다. 같은 패턴인 `.cdt-collapsible__content`·`.cdt-tabs__content`는 이미 닫힌 상태를 `display: none`으로 처리하고 있다 |
| 범위 판정 | 새 shall이 없다. FR-CMP-016 AC-5(Tool은 Radix Collapsible)의 닫힌 상태가 자리를 차지하지 않게 하는 결함 수정이다. 공개 API·토큰 변화가 없어 css patch다 |
| 수정 | `agent.css`에 `.cdt-reasoning__content[hidden], .cdt-tool__content[hidden], .cdt-sources__content[hidden] { display: none; }`. 특이도(0,2,0)가 기본 규칙(0,1,0)보다 높다 |
| 시험 | `testing/hidden-contract.ts`(렌더된 컴포넌트 안의 모든 `[hidden]` 요소가 `display: none`으로 계산되는지)를 a11y 브라우저 시험(전체 스타일시트)과 component-css 브라우저 시험(`component.css`+`agent.css`)에 더했다. 수정 전에는 두 시험 모두 `Tool default`·`Conversation default`의 `div.cdt-tool__content has hidden but display: grid`로 실패했고, 수정 뒤 통과한다 |
| 검증 (2026-10-19, 로컬) | 게이트 12종 통과(단위 805/805, a11y 346/346 skip 1, size: Button 1.33KiB·css 13.55KiB, check:api 변화 없음), 문서 E2E 69/69, 시각 회귀 27/27(기준 이미지 변경 없음), 문서 검증기 `--strict` 통과. 판정은 CI다 |
| CI · 종료 | PR #68 head `9861917`에서 verify(node 20·22, Lighthouse 포함)·visual regression 통과. CR-062를 종료한다. 릴리스는 css patch(0.10.1) |

## CR-063 NumberInput glass 변형 (2026-10-20)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope / closed |
| 변경 근거 | 파일럿 앱 agent-ai-platform이 D-100 트리거 폼의 숫자 칸 두 개를 `NumberInput`으로 바꾸면서(DS-PILOT-14), 같은 폼의 glass `TextField` 사이에서 두 칸만 어둡게 보였다. 앱은 `app.css`에 임시 규칙(`.number-input-glass`)을 두었다. 사용자가 2026-10-20에 NumberInput에 glass 변형을 더하고 릴리스하라고 지시했다 |
| 범위 판정 | FR-CMP-015 AC-5는 NumberInput의 동작만 정하고 표면 질감은 정하지 않았다. 새 prop은 공개 API 추가라 결함 수정이 아니다. FR-CMP-015에 AC-7을 더한다(SRS §26, v1.16). 새 컴포넌트·토큰은 없다. 비파괴 추가라 react·css minor다 |
| 설계 | C-051 TextField의 결정을 그대로 따른다. `.cdt-input--glass`는 배경만 `surface.tint.1`로 바꾸고, 포커스(`.cdt-input:focus-visible`)와 비활성 배경은 더 높은 특이도로 이긴다. NumberInput의 시각은 내부 `<input>`(`.cdt-number-input__field`)에 있으므로 변형 클래스는 래퍼(`cdt-number-input--glass`, `size`·`invalid`와 같은 자리)에 붙이고, `.cdt-number-input--glass .cdt-number-input__field`를 같은 특이도의 포커스·비활성 규칙보다 앞에 둔다. 그래서 포커스·비활성 배경은 solid와 같다. 새 토큰을 만들지 않는다(TextField glass도 `surface.tint.1`을 직접 쓴다) |
| 구현 | `packages/react/src/number-input.tsx`(`variant`, 기본 `solid`), `packages/css/src/controls.css`(glass 규칙 1줄), `testing/selection.test.tsx`(AC-7 1건), `testing/component-css.browser.test.tsx`(CR-063 1건), 지침 `use` 문장 보강, `etc/react.api.md` |
| 시험 | 브라우저 시험이 다크·라이트 두 테마에서 glass NumberInput의 쉬는 배경 = glass TextField 배경 ≠ solid NumberInput 배경, 포커스 배경 = solid 포커스 배경, 비활성 배경 = solid 비활성 배경을 확인한다. glass 규칙을 지운 빌드에서는 `dark: expected 'rgb(8, 11, 18)' to be 'rgba(109, 124, 255, 0.11)'`로 실패하는 것을 확인했다 |
| 로컬 검증 중 수정 | 지침 `use`에 문장을 하나 더해 4개가 되자 카탈로그 빌드가 `NumberInput: use must hold 1-3 items`(FR-DOC-003 AC-6)로 멈췄다. 새 문장을 Field 항목에 합쳐 3개로 맞췄다 |
| 검증 (2026-10-20, 로컬) | 게이트 11종 통과(build, typecheck, 단위 806/806, lint, lint:tokens, check:contrast, a11y 347/347 skip 1, size: Button 1.33KiB·css 13.57KiB, check:api는 `variant` 추가만, check:changesets, check:secrets), 문서 E2E 69/69, 문서 검증기 `--strict` 통과. 시각 회귀는 이 샌드박스에 Docker가 없어 CI가 판정한다(카탈로그 미리보기는 바꾸지 않았다) |
| CI · 종료 | PR #70 head `5c618ef`에서 verify(node 20·22, Lighthouse 포함)·visual regression 통과. CR-063을 종료한다. 릴리스는 react·css minor(0.11.0) |

## CR-064 PR 조사 화면 가독성 보정 (2026-10-21)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction + scope / closed |
| 변경 근거 | 사용자가 2026-10-21 "Conductor 디자인 시스템 개선 작업 요청서"로 PR 검색·검토·관계 조사 화면의 개선을 요청했다. 문서 사이트 예제(main `aa4310a`)에서 세 결함을 재현했다: ① 입력 placeholder가 입력이 실제로 칠하는 `surface.raised` 위 다크 3.22:1·라이트 4.36:1, ② 1363px·미리보기 40%에서 상태 배지 "merged"가 두 줄(높이 42px, 한 줄 24px), ③ 관계 화면 왕복 뒤 불러온 범위·선택·포커스 소실(③의 복원 계약은 소비자 몫이라 이 CR은 패키지 쪽 훅만 다룬다). 시제품(Conductor 패키지 그대로 + 덮어쓰기)에서 수정안을 검증한 뒤, 사용자가 권장안대로 "진행해라"라고 지시했다 |
| 범위 판정 | ①은 SRS §12.1이 `text.faint`를 "플레이스홀더 전용"으로 허용한 결정과 충돌하므로 baseline 변경이다. OD-001의 원칙(값 보존, 최소 교정)은 유지한다 — 새 역할 토큰은 `text.muted`와 같은 값이라 새 색이 없다. FR-TOK-002 AC-2가 semantic 사이 참조를 CR-008의 4건으로 묶으므로 별칭이 아니라 값으로 둔다. ②와 선택 행 대비는 결함 수정, `appearance`·`minInlineSize`·`stateAction`·`data-row-id`는 공개 API 추가다. 새 FR 없이 FR-THM-005 AC-8, FR-CMP-004 AC-7, FR-CMP-010 AC-6을 더한다(SRS §27, v1.17) |
| 설계 | placeholder: `text.placeholder`(body) → `input.placeholder`. `NumberInput` 내부 입력에도 placeholder 규칙을 걸고(브라우저 기본 회색이었다), `PromptInput`은 `opacity: 1`. 대비 쌍 CP-122(`surface.raised`)·CP-123(`input.background`). 배지: `.cdt-badge { white-space: nowrap }`, `.cdt-table__cell .cdt-btn { white-space: nowrap }` — 셀 본문은 계속 줄을 바꾼다. 상태 어휘: `StatusBadge appearance="plain"`은 채움·경계·표지 점 없이 상태색 아이콘 + `text.primary` 글자. DataTable: 선택 행의 눌린 버튼 `text.primary`(muted는 다크 4.34:1), 정렬 헤더 버튼이 헤더 글자 상속, `data-row-id`, `DataColumn.minInlineSize`, `stateAction`. WorkbenchLayout: 분할 레이아웃 패널 `position: sticky` + 자체 스크롤, `AppShell` 안에서는 `--cdt-top-bar-min-height` 아래, **breakpoint.md** 미만은 쌓기 유지 |
| 구현 | `packages/tokens/src/palette.dark.ts`·`palette.light.ts`(`text.placeholder`), `components.ts`(`input.placeholder`), `contrast-pairs.ts`(CP-122·CP-123), `packages/css/src/components.css`·`workbench.css`·`agent.css`, `packages/react/src/status.tsx`·`workbench.tsx`, 지침 3건, API 리포트(react·tokens), Changeset |
| 시험 | 토큰: AC-8(두 테마 값·usage·참조), 쌍 수 122, CP ID 연속성, FP-001 별칭 예시를 `topBar.eyebrowText`로 교체. React 단위: StatusBadge plain, DataTable 행 ID·열 최소 폭·배너 행동. 브라우저(component.css만, 두 테마): placeholder 4종 4.5:1, 좁은 셀의 배지·버튼 한 줄과 본문 줄바꿈, plain 모양, 선택 행 버튼 색·정렬 헤더 글자, 패널 고정·md 미만 쌓기. 수정 전 CSS·토큰으로 되돌린 빌드에서 브라우저 시험 5건이 모두 실패함을 확인했다(placeholder 3.217:1 — 감사 측정값과 같다). a11y 시나리오에 DataTable `interactive`(선택 행·정렬 헤더·plain StatusBadge)를 더했다. 이 시나리오는 P-9을 지운 빌드에서도 axe가 통과했다 — 시나리오 페이지에 앱 배경이 없어 axe가 다른 합성 배경으로 계산하기 때문이다. 그래서 선택 행 대비는 브라우저 시험의 계산 색 단언이 지킨다 |
| 검증 (2026-10-22, 로컬) | 게이트 12종 통과: build, typecheck, 단위 821/821, lint, lint:tokens, check:contrast(두 테마 244/244), size(Button 1.33KiB·css 13.72KiB), check:api(`appearance`·`minInlineSize`·`stateAction`·`tokens.text.placeholder` 추가만), check:changesets, check:secrets, a11y 354 통과·1 skip, 문서 E2E 69/69. 문서 검증기 `--strict` 통과. 시각 회귀는 이 샌드박스에 Docker가 없어 CI가 판정한다(TextField·Table·Badge 기준 이미지가 placeholder 색과 배지 줄바꿈 규칙의 영향을 받을 수 있다) |
| CI · 종료 | PR #73 head `3091a7d`에서 verify(node 20·22, Lighthouse 포함)·visual regression 통과. 시각 기준 이미지는 바뀌지 않았다(1% 허용 안). CR-064·DEV-061을 종료한다. 릴리스는 tokens·css·react minor |
| 범위 밖 (후속) | 문서 사이트 작업대·관계 예제의 URL 상태와 복귀 복원, e2e·소비자 검사의 CI 연결, Firefox·WebKit, 성능 상한, RelationGraph 유형 이름표·상호 간선 이름표 겹침 — 다음 CR |

## CR-065 Tabs 활성 표시와 라이트 테마 경계 무게 (2026-10-22)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction + design / closed |
| 변경 근거 | 사용자가 2026-10-22 Tabs에 "테두리가 비치는" 부분이 어색하고, 라이트 모드가 다크보다 심미적으로 크게 뒤처지며 테두리가 어정쩡하다고 지적했다. 0.12.0(main `b2bfcfa`) 문서 사이트를 두 테마·1440px로 캡처해 원인을 재현했다: ① 활성 탭은 `surface.2` 상자(모서리 `radius.sm`)에 `inset 0 -1px` `text.primary` 밑줄을 그렸는데, 안쪽 그림자가 둥근 아래 모서리를 따라 휘어 목록 구분선(`border.control`) 바로 위에 두 번째 선으로 떴다. ② 라이트 장식 경계가 불투명 중간 회색이라 `surface.raised` 위 `border.default` 4.36:1·`border.strong` 5.52:1 — 같은 키의 다크(1.37·1.75)보다 세 배 무겁고 컨트롤 경계(4.63)와 같은 무게여서, 카드·패널·코드 블록이 입력과 똑같은 굵은 윤곽으로 그려졌다. 반대로 `border.subtle` `#e2e8f0`은 `surface.base` 위 1.04:1이라 거의 사라졌다. ③ 배지 칩 배경이 `surface.raised`에 상태색 6%를 섞은 값이라, 라이트에서 거의 흰 카드·행 위에 놓이면 칩이 사라졌다. ④ 표 머리글이 `surface.raised`라 라이트에서 가장 밝은 띠가 되어 본문과 위계가 뒤집혀 보였다 |
| 범위 판정 | SRS 안에 충돌이 있었다. FR-THM-002 AC-3은 라이트 `border.subtle`·`default`·`strong`에 비텍스트 3:1을 요구하고, FR-THM-005 AC-4(OD-001 결정)는 같은 세 토큰을 `decorative`로 대비 검사에서 뺀다. 토큰 명세 6.3은 AC-3을 따르려다 장식 경계를 불투명 회색으로 정했고, 그마저 `border.subtle`(1.04~1.23)에서는 AC-3을 지키지 못했다 — 문서와 구현이 어긋난 편차로 `DEV-062`를 등록한다. OD-001이 정한 쪽(장식 경계는 검사 대상 아님, 3:1은 `border.control`만)이 우선이므로 FR-THM-002 AC-3을 그에 맞춰 정정한다(baseline 변경). Tabs·배지·표 머리글은 시각 결함 수정이다. 새 FR·새 토큰·공개 API 변경은 없다(SRS §28, v1.18) |
| 설계 | 라이트 경계: `border.subtle` `rgba(12,18,28,0.07)`, `border.default` 0.12, `border.strong` 0.20, `border.control` 0.50. 잉크는 라이트 그림자와 같은 `ink.880` RGB. `surface.raised` 위 1.15 / 1.29 / 1.55 / 3.51(다크 1.17 / 1.37 / 1.75 / 3.23), 세 표면 모두 subtle < default < strong < 3:1 ≤ control. Tabs: 목록 `padding-block-end: space.1` + `border.default` 구분선, 트리거 `::after`(높이 `border.width.emphasis`, `radius.pill`)가 `space.1 + hairline`만큼 내려가 구분선 위에 놓인다. 활성은 `accent` 선 + `text.primary` 글자, 배경·그림자 없음. 호버는 `state.hover` 면이 구분선에 닿지 않는다. 세로 방향은 같은 선을 inline-end에 둔다. `forced-colors`에서는 `Highlight`로 다시 그린다. 배지: `color-mix(tone 10%, transparent)`(중립 8%) — 부모 표면 위에 얹힌다. 표 머리글: `color-mix(text.primary 3%, surface.timeline)` — 다크에서는 예전 `surface.raised`와 RGB 3 이내, 라이트에서는 본문보다 어둡다 |
| 구현 | `packages/tokens/src/palette.light.ts`(경계 4건), `primitives.ts`(설명), `packages/css/src/interaction.css`(Tabs), `components.css`(배지·표 머리글), Changeset |
| 시험 | 토큰: 라이트 세 표면에서 경계 사다리 subtle < default < strong < 3:1 ≤ control, 장식 경계 세 키가 다크보다 무겁지 않음. 번들: 활성 탭에 배경·그림자 없음, `::after` `accent`, 구분선 `border.default`, 강조선 위치 계산, forced-colors, 표 머리글, 배지 칩. 브라우저(두 테마): 강조선 아래끝이 목록 아래끝과 0.5px 안, 강조선이 구분선보다 두껍고, 활성 탭 배경 투명·그림자 없음, 머리글이 다크에서 본문보다 밝고 라이트에서 어둡다. 수정 전 소스로 되돌린 빌드에서 토큰·번들 시험 11건과 브라우저 시험 2건이 모두 실패함을 확인했다 |
| 검증 (2026-10-22, 로컬) | 게이트 12종 통과: build, typecheck, 단위 831/831, lint, lint:tokens, check:contrast(두 테마 244/244), size, check:api(공개 API 변경 없음), check:changesets, check:secrets, a11y·브라우저 356 통과·1 skip, 문서 E2E 69/69(두 테마 axe 포함). 문서 검증기 `--strict` 통과. 시각 회귀: PR #76 head `b0cb2c1`의 CI 잡이 라이트 Card·Table·Timeline·Banner 4장에서 1% 임계를 넘었다(2~3%, 의도한 경계·머리글·배지 변화). CI 산출물 저장소는 이 샌드박스의 egress 정책으로 받을 수 없어, DEV-045·DEV-056·DEV-059와 같은 방법(Chromium headless shell 1228 + Inter를 뺀 fontconfig)으로 **이 4장만** 갱신했다. 같은 조건에서 갱신 전에는 CI와 같은 4장만 실패했고, 갱신 뒤 27장 모두 통과한다. 최종 판정은 PR CI다 |
| CI · 종료 | PR #76 head `fff3305`에서 verify(node 20·22, Lighthouse 포함)·visual regression 통과. CR-065·DEV-062를 종료한다. 릴리스는 tokens·css minor |
| 범위 밖 (후속) | 라이트 `surface.*` 명도 단계 조정(배경 `#e8ecf2`의 채도·명도), 라이트 그림자 이중 층 — 이번에는 경계·표시자만 고친다 |

## CR-066 라이트 표면 명도와 그림자 (2026-10-22)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | design / closed |
| 변경 근거 | 사용자가 2026-10-22 "라이트 배경색과 그림자도 개선해"라고 지시했다. CR-065가 범위 밖(후속)으로 남긴 두 항목이다. 0.13.0 문서 사이트 라이트 캡처에서 ① 바탕 `surface.base` `#e8ecf2`(상대 휘도 0.836, 채도 0.28)가 청회색 막처럼 읽혔고, ② 카드 그림자 `0 12px 30px rgba(12,18,28,0.08)`가 다크 기하를 alpha만 낮춘 것이라 밝은 바탕에서 카드 아래 회색 번짐으로 보였다 |
| 범위 판정 | SRS에는 라이트 표면·그림자 값이 없다(FR-THM-002는 키 대칭·`color-scheme`·경계 사다리·그림자 alpha가 다크와 다를 것만 요구한다). 토큰 명세 6.1·6.4의 파생 규칙과 값만 바뀌는 설계 변경이다. 새 FR·새 토큰·공개 API 변경 없음. primitive는 공개되지 않으므로(`index.ts`가 내보내지 않는다) 값을 그 자리에서 바꾼다 |
| 설계 | 표면(같은 220° 색상각, 같은 서열, 낮은 채도): `surface.base` `#eff1f5`(0.879), `canvas` `#f3f5f8`(0.911), `timeline` `#f6f7f9`(0.930), `subtle` `#f8f9fb`(0.947), `raised` `#fcfdfe`(0.981), `elevated` `#ffffff`. `surface.glass`는 `rgba(252, 253, 254, 0.86)`. 그림자(색은 `ink.880` RGB 유지): `elevation.raised` `0 1px 2px α0.05, 0 4px 12px α0.05`, `hover` `0 2px 4px α0.06, 0 12px 28px α0.10`, `overlay` `0 4px 12px α0.08, 0 20px 48px α0.16, 0 0 0 1px {border.strong}`. 다크는 바뀌지 않는다 |
| 구현 | `packages/tokens/src/palette.light.ts`, `primitives.ts`(라이트 표면 primitive 5건 값), Changeset |
| 시험 | 토큰 4건: 라이트 표면 6단계가 단조 증가·중복 없음·바탕 ≥ 0.87, 라이트 그림자 세 값이 두 층 이상이고 첫 층 블러 ≤ 12px. 수정 전 값으로 되돌리면 4건 모두 실패함을 확인했다. 대비 244/244(라이트 열 24행이 올라갔다 — 토큰 명세 8.2를 보고서에서 다시 채웠고, 다크 열은 보고서와 한 행도 어긋나지 않았다) |
| 검증 (2026-10-22, 로컬) | 게이트 12종 통과: build, typecheck, 단위 835/835, lint, lint:tokens, check:contrast 244/244, size, check:api(변경 없음), check:changesets, check:secrets, a11y·브라우저 356 통과·1 skip, 문서 E2E 69/69(두 테마 axe 포함). 시각 회귀는 DEV-045 조건(Chromium headless shell 1228 + Inter 제외)에서 기준 이미지를 바꾸지 않고 27장 모두 1% 안에서 통과했다. 최종 판정은 PR CI다 |
| CI · 종료 | PR #78 head `eda8322`에서 verify(node 20·22, Lighthouse 포함)·visual regression 통과(기준 이미지 변경 없음). CR-066을 종료한다. 릴리스는 tokens minor |

## CR-067 Tabs 세그먼트형 기본과 밑줄 변형 (2026-10-22)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction + scope / closed |
| 변경 근거 | CR-065가 활성 탭을 구분선 위의 곧은 표시선으로 고친 뒤에도, 사용자가 "탭 선택 시 아직도 아래쪽 테두리 지는 게 어색하다"며 다른 디자인 시스템을 참조해 개선하라고 지시했다(2026-10-22) |
| 참조 (공개 소스 직접 확인) | **shadcn/ui** `registry/new-york-v4/ui/tabs.tsx`(GitHub): 기본 `TabsList`는 `bg-muted rounded-lg p-[3px]` 트랙, 선택 트리거는 `bg-background shadow-sm`(다크는 `border-input bg-input/30`), 밑줄형은 `variant="line"`이며 이때만 `after:` 2px 표시선을 쓴다. **Radix Themes** 3.3.0(npm) `base-tab-list.css`: Tabs는 `inset 0 -1px` 구분선 + 선택 시 2px `::before` 표시선(우리 CR-065와 같은 구조), `segmented-control.css`: 별도의 SegmentedControl이 트랙 + 떠오른 표시기를 그린다. **Mantine** 9.7.3(npm) `Tabs.css`: `default`(2px 밑줄)·`outline`(폴더형)·`pills` 세 변형. **GitHub Primer**(문서 검색): 페이지 이동은 UnderlineNav, 같은 화면의 보기 전환은 SegmentedControl. 문서 사이트(ui.shadcn.com·radix-ui.com·primer.style)는 이 샌드박스의 egress 정책으로 열 수 없어 npm 패키지와 GitHub 저장소에서 소스를 읽었다 |
| 범위 판정 | FR-CMP-013 AC-6(CR-065)이 밑줄형을 규정했으므로 baseline 정정이다(SRS §29, v1.19). `Tabs.List`에 선택 prop `variant`를 더하는 공개 API 추가다. 동작(Radix 위임, 키보드, 접근성)은 바뀌지 않는다 |
| 설계 | 세그먼트형(기본): 목록 `inline-flex`, `surface.base` 트랙, **radius.md**, 안쪽 여백 `space.1 - hairline`(3px), 간격 hairline. 트리거 `radius.sm`, 굵기 500 고정, 높이 `button.minHeight - 2 × 여백`, 선택은 `surface.elevated` + `0 0 0 1px border.default` 고리 + `text.primary`, 호버는 선택되지 않은 탭에만 `state.hover`. 밑줄형(`cdt-tabs__list--line`): CR-065 규칙을 이 클래스 아래로 옮겼다. 포커스된 탭의 링은 명시도 (0,3,0) 규칙으로 두 선택 상태 규칙을 이긴다 — 처음에는 소스 순서에만 기댔는데, 압축된 `component.css`에서 FR-A11Y-001 브라우저 시험이 선택 탭의 알약 고리가 링을 덮는 것을 잡았다. 강제 색 모드: 세그먼트형은 `Highlight` 외곽선, 밑줄형은 `Highlight` 표시선. 세로 방향은 둘 다 지원한다 |
| 구현 | `packages/react/src/interaction.tsx`(`TabsListProps`, `variant`), `index.ts`(타입 export), `packages/css/src/interaction.css`, 카탈로그(두 변형 예시), 지침, API 리포트, Changeset |
| 시험 | React 단위 1건(기본 클래스·`line` 클래스·`variant` 속성 비전달). 번들 4건(세그먼트 트랙에 구분선 없음, 밑줄형 표시선 위치·색, 포커스 링 규칙의 명시도, 강제 색 두 형태). 브라우저 2건(두 테마: 세그먼트형 목록 아래 테두리 0·`::after` 없음·알약이 트랙보다 밝음·굵기 같음, 밑줄형 표시선이 구분선 위 0.5px 안). 수정 전 소스로 되돌린 빌드에서 새 시험 5건이 실패함을 확인했다 |
| 검증 (2026-10-22, 로컬) | 게이트 12종 통과: build, typecheck, 단위 837/837, lint, lint:tokens, check:contrast 244/244, size, check:api(`TabsListProps`·`variant` 추가만), check:changesets, check:secrets, a11y·브라우저 357 통과·1 skip, 문서 E2E 69/69. FR-A11Y-001 브라우저 시험이 두 결함을 잡아 고쳤다: ① 압축된 `component.css`에서 선택 탭의 알약 고리가 포커스 링을 덮었다 → 링 규칙 명시도를 (0,3,0)으로, ② 트리거 transition에 `box-shadow`를 더해 링이 서서히 나타났다 → transition에서 뺐다. 시각 회귀: 카탈로그 전체 회색조 1장이 Tabs 카드의 밑줄형 예시로 100px 길어져 DEV-045 조건에서 그 1장만 갱신했고, 같은 조건에서 27장 모두 통과한다. 최종 판정은 PR CI다 |
| CI · 종료 | PR #80 head `46856ed`에서 verify(node 20·22, Lighthouse 포함)·visual regression 통과(갱신한 회색조 카탈로그 1장 포함). CR-067을 종료한다. 릴리스는 react·css minor |

## CR-068 시각 회귀를 공개 컴포넌트 전부로 확대 (2026-10-23)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction + scope / closed |
| 변경 근거 | 사용자가 2026-10-23 디자인 시스템 품질 평가를 요청했고, 그 권고 두 가지를 CR로 진행하라고 지시했다. 평가의 첫 결론: 시각 회귀 기준 이미지 27장 중 컴포넌트별 다크·라이트 쌍은 12개 컴포넌트뿐이었다. Tabs·Popover·DropdownMenu·Toast·DatePicker 등은 다크 회색조 전체 카탈로그 한 장에만 들어 있어 색과 라이트 테마가 비교되지 않았다. CR-065·CR-067의 Tabs 문제가 사용자 눈으로 세 번 발견된 이유다 |
| 범위 판정 | FR-QA-004는 OD-002(2026-07-10)로 REL-004에 이월된 뒤 WP-026에서 구현돼 PR CI에서 실행되고 있었지만, SRS는 `deferred`로 남아 있었다. 상태를 실제에 맞추고(정정) 비교 대상을 넓힌다(범위). 새 FR·새 공개 API·패키지 변경 없음 |
| 설계 | 정지 상태: `component-meta.json`의 공개 컴포넌트 전부를 `/components/<이름>`의 `.docs-preview`로 두 테마에서 찍는다. 목록을 생성 파일에서 읽으므로 기준 이미지 없는 새 컴포넌트는 CI에서 실패한다. 열린 상태: 미리보기가 여는 층 11개(Dialog·AlertDialog·Drawer·Tooltip·DropdownMenu·Popover·Select·Combobox·DatePicker·CommandPalette·Toast)를 클릭·포커스·키로 연 뒤 층 자체를 찍는다. 기존 `Dialog-*.png`(열린 대화상자)는 `Dialog-open-*.png`로 이름을 바꿨고, `Dialog-*.png`는 이제 정지 상태다. 시계는 `2026-10-14T10:00:00Z`로 고정해 DatePicker 달력이 날짜에 따라 바뀌지 않는다. 회색조 3장과 1% 상한은 그대로다 |
| 구현 | `apps/docs/visual/visual.spec.ts`, 기준 이미지 132장 추가(정지 112 + 열린 상태 20) + 이름 변경 2 → 159장 |
| 시험 | 열린 상태 목록이 공개 컴포넌트 안에 있는지 확인하는 시험 1건 추가. 음성 확인 두 가지: 기존 Button 36% 차이 픽스처가 실패했고(ratio 0.11), `.cdt-tabs__list`에 1px 아래 테두리를 임시로 더한 빌드에서 Tabs 기준 이미지가 실패했다(높이 200 → 201, ratio 0.03) |
| 검증 (2026-10-23, 로컬) | DEV-045 조건(Chromium headless shell 1228 + Inter 제외 fontconfig, 이 샌드박스에 Docker 데몬이 없다)에서 기준 이미지를 만든 뒤, 갱신 없이 두 번 연속 160/160 통과(2.7분·2.6분). 기존 27장(이름만 바꾼 Dialog 2장 포함)은 다시 만들지 않고 그대로 통과했다. 최종 판정은 고정 컨테이너에서 도는 PR CI다 |
| 남은 위험 | 기준 이미지 용량이 2.0MB에서 2.8MB로 늘었다. CI 시각 회귀 잡 시간은 약 1분 늘어난다 |
| CI 1차 (PR #82, `5b41c1a`) | 고정 컨테이너에서 160개 중 157개 통과, 3개 실패. ① CopyButton 두 테마(643픽셀, 0.02): 미리보기의 맨 `<code>`가 UA 기본 `monospace`를 써서 글꼴과 13px 크기가 호스트 fontconfig를 따랐다. 같은 컨테이너에서 `--cdt-font-mono`를 쓰는 CodeBlock은 통과했다 → 문서 사이트 `.docs-preview code`에 토큰 mono 스택과 `font.size.sm`를 준다(`apps/docs/src/styles/base.css`). ② Tooltip 열린 상태 다크(38픽셀, 0.02): 유리 툴팁이 미리보기 라벨 막대의 글자 위에 열려 그 글자의 배경 흐림이 환경마다 다르게 래스터화됐다 → 캡처 전에 라벨 막대를 숨긴다. 처음 쓴 `toHaveScreenshot`의 `style` 옵션은 이 실행 환경에서 적용되지 않아 `page.addStyleTag`로 바꿨다. 기준 이미지 4장(CopyButton 2, Tooltip 열린 상태 2)만 다시 만들었고, 갱신 없이 160/160 두 번 연속 통과했다 |
| CI 2차 (`c122c51`) | 159/160. Tooltip과 CopyButton 다크는 통과했고, CopyButton 라이트만 553픽셀(0.02) 달랐다. 원인: 고정 컨테이너에는 DejaVu Sans Mono가 없어 `--cdt-font-mono` 스택의 끝 `monospace`가 WenQuanYi Zen Hei Mono로 풀린다. 이 샌드박스는 DejaVu Sans Mono로 풀린다. fontconfig에서 DejaVu Sans Mono를 함께 빼자 같은 시험이 551픽셀로 실패해 CI를 재현했고, CodeBlock·InlineCitation·Tool·Kbd는 CI처럼 통과했다. 그 조건에서 CopyButton 2장을 다시 만들었고, 같은 조건에서 160/160 두 번 연속 통과했다. DEV-045의 로컬 재현 조건에 "DejaVu Sans Mono 제외"를 더한다 |
| CI 3차 (`a8f80d7`) | 시각 회귀는 통과했다. verify(node 22)의 Lighthouse LCP p75가 2509ms로 예산 2500ms를 9ms 넘었다(node 20은 통과, 직전 `c122c51`은 두 노드 모두 통과, 첫 실행 `5b41c1a`는 node 22만 2505ms). 기준선 main(PR #80)도 p75 2482ms로 예산까지 18ms뿐이다. 이 PR이 랜딩 경로에 더한 것은 `base.css`의 `.docs-preview code` 규칙 하나(렌더 차단 CSS +121바이트)였다. 로컬에서 main과 번갈아 잰 LCP 중앙값은 이 브랜치가 20~30ms 높았지만 실행 간 편차 안이었다. 그래도 미리보기는 카탈로그 경로에만 있으므로 규칙을 지연 로드되는 `catalog.css`로 옮겨, 랜딩 CSS를 main과 바이트 단위로 같게 했다(`cmp` 일치). 옮긴 뒤 로컬 LCP 중앙값 2703ms(main 2701~2712ms). 시각 회귀 160/160 세 번 연속(그 전 한 번은 1건 실패했는데 실패 이름을 남기지 못했고 재현되지 않았다) |
| CI · 종료 | PR #82 head `f4fa1b5`에서 visual regression 160/160과 verify(node 22) 통과. verify(node 20)은 첫 실행에서 LCP p75 2507ms(예산 2500ms)로 실패했고, 랜딩이 main과 같다는 근거를 PR에 남긴 뒤 실패 job을 한 번 재실행해 통과했다. CR-068을 종료한다. LCP 예산 여유(main p75 2476ms, 24ms)는 이 CR의 범위 밖 남은 위험이다 |

## CR-069 component.css 소비자 레이어 안내 (2026-10-23)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope / closed |
| 변경 근거 | 같은 품질 평가의 두 번째 권고. `packages/css/README.md`는 "자체 reset이 있으면 `component.css`를 쓰라"고만 했다. 첫 소비자 agent-ai-platform의 `app.css`에 있던 레이어 밖 `button, input, textarea, select { font: inherit; }`가 모든 `cdt.*` 레이어를 이겨 Conductor 버튼·탭·입력 29개의 굵기·크기를 지웠고, 몇 주 동안 발견되지 않았다(그 저장소의 DS-PILOT-21에서 수정) |
| 범위 판정 | FR-CSS-001 AC-3(레이어 밖 소비자 규칙이 이긴다)은 의도된 성질이지만, 전역 요소 셀렉터에서는 함정이 된다. 그 위험과 해결 패턴을 안내하는 AC-5를 더한다. 패키지 동작은 바뀌지 않는다 |
| 설계 | 안내: `@layer app.reset, cdt;`만 담은 파일을 Conductor 스타일시트보다 먼저 불러오고, 전역 요소 규칙을 `@layer app.reset { … }`에 둔다. 처음 보는 선언이 레이어 순서를 정하므로 `app.reset`이 모든 `cdt.*` 아래에 놓인다. 레이어 밖 규칙은 소비자 자신의 클래스에만 쓴다. W-002 06단계(Cascade layers)에 설명·코드 두 개·경고 배너를 더했다. 단계 수와 `h2` 순서는 그대로다 |
| 구현 | `packages/css/README.md`("Keep your reset below Conductor"), `apps/docs/src/getting-started.tsx`, Changeset(css patch: npm 페이지의 README) |
| 시험 | 브라우저 2건(`consumer-layers.browser.test.tsx`): 실제 `component.css`를 iframe 문서에 넣어 ① `app.reset` 레이어의 reset은 Conductor 버튼·탭의 굵기·크기를 바꾸지 않고, ② 레이어 밖 reset은 그것을 상속값(400, 16px)으로 바꿈을 확인한다. 문서 E2E 1건 보강(06단계에 `@layer app.reset, cdt;` 코드와 경고 문구) |
| 검증 (2026-10-23, 로컬) | 게이트 12종 통과: build, typecheck, 단위 837/837, lint, lint:tokens, check:contrast 244/244, size, check:api(변경 없음), check:changesets, check:secrets, a11y·브라우저 359 통과·1 skip, 문서 E2E 69/69. 처음 돌린 `lint:tokens`가 새 시험의 `16px` 리터럴 3건을 잡아, 주석을 단 상수 하나로 모았다. 최종 판정은 PR CI다 |
| CI · 종료 | PR #82 head `f4fa1b5`에서 verify(node 20·22) 통과(a11y·브라우저에 `consumer-layers.browser.test.tsx` 2건 포함, 문서 E2E 포함). CR-069를 종료한다. 릴리스는 css patch |

## CR-070 LCP 측정을 배포와 같은 gzip 전송으로 (2026-10-23)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 변경 근거 | 사용자가 2026-10-23 "LCP 예산 측정 안정화 CR도 진행해"라고 지시했다. 같은 날 PR #82의 `verify`가 랜딩이 main과 바이트 단위로 같은데도 LCP p75 2503~2509ms로 네 번 실패해 두 번 재실행해야 했다. main(`cc95a3d`)도 p75 2476ms로 예산(2500ms)까지 24ms뿐이었다 |
| 원인 (측정) | Lighthouse 1회 실행의 네트워크 타임라인: HTML 47KB 0~828ms, 렌더를 막는 CSS 130KB 672~2441ms, LCP = FCP. JS 442KB는 렌더를 막지 않는다. 측정용 정적 서버가 압축하지 않아 Fast 3G(1.47Mbps)에서 비압축 바이트 전송이 LCP를 정했다. CR-017의 1,917ms 이후 문서 사이트 CSS가 늘며 같은 조건에서 값이 예산 끝까지 왔다. 배포 대상 GitHub Pages는 텍스트 자원을 gzip으로 보낸다. 이 샌드박스는 egress 정책으로 Pages에 닿지 못해 직접 확인하지 못했고, 공개 커뮤니티 보고(Pages가 .svgz를 한 번 더 압축한다)로만 확인했다. 그래서 배포 잡의 확인 단계를 함께 넣는다 |
| 범위 판정 | NFR-001의 측정 방법 정정이다. 예산 2.5초, DevTools Fast 3G 스로틀, 7회 p75, CLS 상한은 바꾸지 않는다. 공개 API·패키지 변경 없음 |
| 설계 | `scripts/static-server.mjs`: 텍스트 자원(HTML·JS·CSS·JSON·SVG·TXT·MD)은 `Accept-Encoding`이 gzip을 허용할 때 gzip으로 보내고(파일별로 한 번만 압축), `Vary: Accept-Encoding`을 붙인다. PNG·WOFF2는 다시 압축하지 않는다. 확장자 없는 경로와 없는 파일은 SPA 폴백. `check-lighthouse.mjs`는 이 서버를 쓰고, 마지막 실행의 자원별 전송 바이트를 출력·기록하며, p75가 예산의 90%(2,250ms)를 넘으면 통과여도 `::warning::`을 낸다. `CONDUCTOR_LH_COMPRESS=0`이면 압축 없이 잰다(비교용). `deploy-docs.yml`은 배포 뒤 배포된 스타일시트를 `Accept-Encoding: gzip`으로 받아 `content-encoding: gzip`이 아니면 실패한다 |
| 시험 | `scripts/static-server.test.mjs` 5건: gzip 수락 시 압축·왕복 일치·`Vary`, 미수락(`identity`·`gzip;q=0`·헤더 없음) 시 원본, PNG 비압축, SPA 폴백, `Accept-Encoding` 파서. 배포 확인 단계의 셸은 로컬 gzip 서버에서 0, 비압축 서버에서 1로 끝남을 확인했다. 음성 픽스처 `CONDUCTOR_LH_FIXTURE=1`은 그대로 exit 1 |
| 검증 (2026-10-23, 로컬) | 같은 빌드에서 gzip p75 1,805ms(전송 HTML 9.3KB·CSS 18.8KB·JS 137.4KB), 비압축 p75 2,663ms(46.6KB·127.0KB·432.4KB). 이 샌드박스는 CI보다 느리다(같은 비압축 조건에서 CI는 약 2,500ms). 최종 판정은 PR CI다 |
| 남은 위험 | 전송 압축이 LCP의 대부분을 덮으므로, 이제 게이트는 비압축 바이트 증가에 덜 민감하다. 랜딩 CSS 크기는 출력되는 전송 바이트와 90% 경고로 본다. Pages가 압축을 멈추면 배포 잡이 실패한다 |
| CI · 종료 | PR #84 head `bd4a08c`에서 verify(node 20·22)·visual regression 통과. 두 노드 모두 `[lighthouse] transfer (gzip): Document 9.3KB, Stylesheet 18.8KB, Script 137.4KB`. LCP 7회: node 20 1449~1464ms(p75 1,456ms, performance 100), node 22 1445~1615ms(p75 1,477ms, performance 99). 비압축으로 잰 main p75 2,476ms에서 예산까지 여유가 24ms에서 약 1,000ms로 늘었고, 90% 경고(2,250ms)는 나지 않았다. 배포 확인 단계는 병합 뒤 첫 배포에서 처음 실행된다. CR-070을 종료한다. 패키지 변경이 없어 릴리스는 없다 |

## CR-071 강제 색 모드에서 포커스와 상태 표시 (2026-10-23)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction + scope / closed |
| 변경 근거 | 사용자가 2026-10-23 품질 재평가를 요청했고, 그 권고 1(강제 색 모드)을 "1번 CR로 진행해"라고 지시했다 |
| 원인 (측정) | Chromium 강제 색 에뮬레이션으로 공개 컴포넌트 67개의 미리보기, 주요 컨트롤의 키보드 포커스, 오버레이 7개의 열린 상태를 찍어 평소 화면과 비교했다. 강제 색 모드는 배경과 `box-shadow`를 지우고 색을 시스템 팔레트로 바꾼다. ① 포커스: 모든 포커스 규칙이 `outline: none` + `box-shadow: var(--cdt-focus-ring)`라 Button·Switch·Checkbox·Radio·ToggleGroup·Pagination·Collapsible에서 포커스가 보이지 않았다. 입력 계열은 브라우저가 테두리를 `Highlight`로 바꿔 우연히 보였다. ② 상태: Switch 손잡이(켬·끔 구분 불가), Radio 선택 점, Meter 채움, ToggleGroup 켬, Pagination 현재 쪽, Timeline 현재 단계, Select·Combobox·DropdownMenu·CommandPalette의 강조 항목이 사라졌다. Checkbox는 체크 아이콘이 남아 읽혔고, ProgressRing·Spinner는 SVG 획이라 남았다. 강제 색 규칙은 Tabs 한 곳(CR-065·CR-067)뿐이었다 |
| 범위 판정 | SRS §4의 "고대비(High Contrast) 테마" 제외는 세 번째 팔레트를 두지 않는다는 결정이다. 운영체제 강제 색 모드는 사용자의 시스템 팔레트를 쓰므로 팔레트를 늘리지 않는다. 이 모드에서 포커스(WCAG 2.4.7)와 상태가 사라지는 것은 FR-A11Y-001·FR-A11Y-003의 결함으로 보고, 기존 FR에 AC를 더한다. 새 FR·공개 API·토큰 없음 |
| 설계 | 포커스: 모든 `:focus-visible` 규칙이 `outline: var(--cdt-border-width-emphasis) solid transparent`. 평소에는 그리지 않고, 강제 색이 그림자를 지우면 브라우저가 이 외곽선을 시스템 색으로 그린다(실측: `outline: none`은 0px, 투명 외곽선은 2px `Highlight`). 상태: `@media (forced-colors: active)`에서 켬·선택·강조 항목은 `Highlight` 채움 + `HighlightText` 글자 + `forced-color-adjust: none`, 자손은 `HighlightText`·투명 배경·`HighlightText` 테두리. 강제 색은 작성자가 지정한 시스템 색을 유지하지만 글자 뒤에 `Canvas` 배경판을 깔아, 이 opt-out 없이는 채움 위 글자가 검은 상자가 됐다(첫 수정에서 실측). opt-out한 항목은 투명 외곽선도 다시 그려지지 않으므로, 포커스 시 `CanvasText` 외곽선을 `border.width.emphasis`만큼 떨어뜨린다. Meter 채움은 `Highlight`, Timeline 현재 단계는 `Highlight` 인라인 시작 레일, NavList 현재 항목은 기존 `::before` 레일을 `Highlight`로, DataTable·관계 표 선택 행은 `Highlight` 안쪽 외곽선, 스트리밍 캐럿은 `CanvasText`. Tabs 세그먼트형 선택은 외곽선 대신 채움으로 바꿔 포커스 외곽선과 겹치지 않게 했다 |
| 시험 | `bundle.test.ts` CR-071 31건과 FR-CSS-002 AC-3·Tabs 시험 갱신. `forced-colors.spec.ts` 17건: 67개 미리보기의 포커스 가능한 요소 전수가 강제 색에서 1px 이상의 보이는 외곽선을 가짐, 정지 상태 8종·NavList 레일·강조 항목 4종·DatePicker 선택 날짜·DataTable 선택 행이 시스템 색 계산값을 가짐(채움은 `forced-color-adjust: none` 확인 포함), 강제 색이 없을 때 외곽선 색이 투명. 오버레이는 키보드로 열어 포인터가 강조를 옮기지 않게 했다(마우스로 열었을 때는 32회 반복 묶음 4개 중 2개에서 강조 항목 1건이 투명으로 읽혔다). `visual.spec.ts`에 상태 컴포넌트 9개의 강제 색 기준 이미지 |
| 검증 (2026-10-23, 로컬) | 단위 873/873, a11y·브라우저 359 통과·1 skip, 문서 E2E 86건 중 85건 통과·1건 시간 초과(아래), 강제 색 spec 17건 × 3회 51/51(그 전 16건 × 9회 144/144), 시각 회귀 170/170 두 번 연속(DEV-045 조건, 기존 159장 변화 없음), lint·typecheck·lint:tokens·check:contrast·size(css 14.35/20 KiB)·check:api·check:secrets·check:changesets·lighthouse(p75 1,750ms, 전송 CSS 19.1KB) 통과. 최종 판정은 PR CI다. 시간 초과 1건은 `screens.spec.ts`의 QA-003·QA-004 포커스 순서 시험(화면 전부를 Tab으로 걷는 시험)으로, 첫 전체 실행은 통과했고 두 번째 실행에서 기본 30초를 넘었다. 단독·직렬 재실행은 6/6 통과(23.6~26.4초)이고, CSS만 main으로 되돌린 빌드에서도 22.5~24.9초였다. 이 변경 전부터 시간 한도에 가까운 시험이라 이 CR에서는 손대지 않았다 |
| 남은 위험 | Chromium 에뮬레이션은 Windows의 실제 고대비 테마 4종과 팔레트가 다를 수 있다. 시스템 색 키워드만 쓰므로 팔레트가 달라도 관계(채움 대 글자)는 유지된다. 강제 색 기준 이미지 9장은 이 샌드박스에서 DEV-045 조건으로 만들었고, 고정 컨테이너와 다르면 PR CI에서 다시 만든다. 장식 표면(Avatar 원, Skeleton 면, 메시지 말풍선)은 강제 색에서 경계가 사라지지만 정보는 글자로 남아 범위에서 뺐다. 문서 E2E는 CI에서 실행되지 않으므로(DEV-063) `forced-colors.spec.ts`는 로컬 게이트다. CI에서는 `bundle.test.ts`와 강제 색 기준 이미지 9장이 이 CR을 막는다 |
| CI · 종료 | PR #85 head `add634b`에서 visual regression 170/170(강제 색 기준 이미지 9장 포함, 고정 컨테이너에서 갱신 없이 통과), verify(node 20·22) 통과(단위·a11y 359 통과·1 skip, contrast 244/244, LCP p75 node 20 1,534ms · node 22 1,487ms). 첫 실행에 통과했다. 문서 E2E가 CI에 없음을 이 로그에서 확인해 DEV-063으로 등록했다. CR-071을 종료한다. 릴리스는 css patch |

## CR-072 문서 E2E를 CI 잡으로 (2026-10-24)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 변경 근거 | CR-071의 PR #85 CI 로그에서 문서 E2E가 실행되지 않음을 확인해 DEV-063으로 기록했고, 사용자가 2026-10-24 "DEV-063은 CI에 문서 E2E 잡 추가로 진행해"라고 결정했다. 같은 불일치는 2026-10-09에 DEV-048로 이미 기록돼 "별도 CR 대기"로 열려 있었다. DEV-063은 그 중복이다 |
| 원인 | `conductor_release_validation_plan.md`의 e2e 행은 `pnpm test:e2e`를 PR·main에서 실행한다고 적었다. 그러나 `ci.yml`에는 그 단계가 없었고, 루트 `package.json`에도 `test:e2e`가 없었다(스크립트는 `apps/docs`에만 있었다). JOB-CI-001~004에도 문서 E2E 작업이 없었다. 그래서 CR-042는 E2E 6건 실패를 안은 채 CI green으로 종료할 수 있었고(DEV-046), CR-071의 강제 색 계산값 시험도 로컬 게이트였다 |
| 범위 판정 | 측정 방법의 정정이다. 새 FR·AC·공개 API·패키지 변경 없음. 검증 계획이 이미 요구한 게이트를 실제로 실행한다 |
| 설계 | `ci.yml`에 `docs e2e (playwright)` 잡을 둔다: 설치 → `pnpm build` → Chromium 설치 → `pnpm test:e2e` → 실패 시 `apps/docs/test-results/**` 업로드. 다른 잡과 병렬로 돈다. 루트 `test:e2e`는 `pnpm --filter docs test:e2e`다. `playwright.config.ts`는 CI에서 `test.only`를 거부하고(`forbidOnly`), 실패한 시험의 trace를 남긴다. 재시도는 두지 않는다. `screens.spec.ts`의 QA-003·QA-004 포커스 순서 시험은 화면 전부의 Tab 순서와 롤링 그룹을 한 시험에서 걷는다. 이 시험은 조용한 환경에서 23~26초가 걸려 기본 30초 한도에 붙어 있었고, 병렬 부하에서 넘었다(CR-071 로컬 실측, main CSS에서도 22.5~24.9초). 시험을 나누지 않고 한도만 90초로 늘린다. 한 화면에서라도 순서가 깨지면 실패하는 성질은 그대로다 |
| 검증 (2026-10-24, 로컬) | `CI=1 pnpm test:e2e`(웹 서버가 문서 사이트를 다시 빌드해 서빙) 86/86 두 번 연속. lint·typecheck 통과. 최종 판정은 PR CI의 새 잡이다 |
| DEV 처리 | DEV-048·DEV-063 → closed(CR-072) |
| CI · 종료 | PR #87 head `3b4ea34`에서 새 잡 `docs e2e (playwright)`가 처음 실행돼 86/86 통과(2 workers, 3.0분, 재시도 없음). verify(node 20·22)·visual regression도 통과. CR-072를 종료한다. 패키지 변경이 없어 릴리스는 없다 |

## CR-073 컴포넌트 페이지 미리보기의 좁은 폭 잘림 (2026-10-24)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 변경 근거 | 2026-10-24 품질 재평가에서 공개 컴포넌트 67개 미리보기를 320·560·800px로 쟀다. 사용자가 권고 순서대로 진행하라고 지시했다 |
| 원인 (측정) | `.docs-stage`는 grid이고 `overflow: hidden`이다. 그 자식 `.docs-preview`는 grid 항목의 기본값 `min-width: auto`라 내용 폭까지 넓어진다. Table 예제의 표는 `min-width: 800px`라 미리보기가 802px이 됐고, 스테이지(320px에서 286px, 560px에서 526px, 800px에서 750px)가 그 오른쪽을 잘랐다. 표의 자체 스크롤러(`.cdt-table__scroll`, FR-CMP-005 AC-1)는 부모가 좁아지지 않아 스크롤할 것이 없었다. 다른 66개는 세 폭 모두에서 스테이지 안에 들었다. 카탈로그 타일의 미리보기는 이미 `min-width: 0`이었다. 화면 시험(QA-001·002)은 잘린 대화형 요소만 세는데 이 예제에는 대화형 요소가 없어 놓쳤다 |
| 범위 판정 | 문서 사이트 CSS 정정. 패키지·FR·AC 변경 없음 |
| 설계 | `.docs-stage > .docs-preview`에 `min-width: 0`. 표의 자체 스크롤러가 넘침을 맡는다(560px에서 보이는 492px / 내용 800px, `tabindex=0`) |
| 시험 | `catalog.spec.ts`: 320px에서 67개 컴포넌트 페이지의 미리보기 폭이 스테이지 폭 이하이고, Table 예제의 스크롤러가 스크롤 가능하며 키보드로 닿는다. 수정 전 빌드에서 이 시험이 `Table (798px in 286px)`로 실패함을 확인했다 |
| CI · 종료 | PR #88 head `2cfcf0c`: verify(node 20·22)·docs e2e·visual regression 통과. DEV-064 → closed. 패키지 변경이 없어 릴리스는 없다 |

## CR-074 오른쪽→왼쪽(RTL) 문서 (2026-10-24)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope / closed |
| 변경 근거 | 2026-10-24 품질 재평가에서 공개 컴포넌트 67개를 `dir="rtl"` 문서로 쟀다. SRS에 RTL 요구가 없었고(DEV-035·DEV-037이 기존 FR 안에서 Meter·Drawer만 고쳤다), 사용자가 권고 순서대로 진행하라고 지시했다 |
| 원인 (측정) | ① Radix 프리미티브는 `DirectionProvider`가 없으면 루트에 `dir="ltr"`을 쓴다. 문서 `dir`을 읽지 않아, RTL 문서 안의 Tabs·RadioGroup·ToggleGroup·Select가 왼쪽→오른쪽으로 배치되고 ArrowRight가 다음 항목이었다. ② `cdt-code-block__pre`·`cdt-kbd`·`cdt-tool__name`이 문서 방향을 이어받아 문장부호가 재배열됐다(`⌘K` → `K⌘`). ③ Switch 손잡이(`translateX(±9px)`), 모바일 내비게이션 진입(`translateX(-105%)`), 토스트 퇴장(`translateX(space.4)`)이 물리 축이었다. ④ `.cdt-conversation__latest`는 `inset-inline-start: 50%`와 `translateX(-50%)`라 RTL에서 가운데가 아니었고, 건너뛰기 링크는 물리 `left`였다 |
| 범위 판정 | 새 FR(FR-CSS-006, Should). 공개 API에 export 둘이 더해진다(react minor). 다국어 문자열 시스템 제외(§4.3)는 바뀌지 않는다 |
| 설계 | 물리 이동은 방향 변수와 `:dir(rtl)`로 부호를 뒤집는다(기존 `--cdt-drawer-shift`와 같은 방식). 모바일 내비게이션은 portal이라 변수를 내비게이션 요소에 둔다. Radix 방향은 `@radix-ui/react-direction` 재수출 하나로 맡기고(ADR-004), DatePicker는 `useDirection()`을 react-day-picker의 `dir`로 넘긴다. 코드·키 조합·고정폭 값은 `direction: ltr; unicode-bidi: isolate`. `Toast.Provider`의 `swipeDirection`은 Radix가 방향을 읽지 않으므로 소비자 몫으로 문서화한다 |
| 제외 | 문서 사이트 RTL 번역·RTL 시각 기준 이미지, 아이콘 글리프 미러링, 양방향 입력 커서 동작 |
| 시험 | `direction.test.tsx` 4건, `component-css.browser.test.tsx` 2건, `guides.spec.ts` RTL 단계. 키보드·DatePicker 시험은 공급자를 빼면 실패함을 확인했다. 탭 시험은 세 탭으로 둔다 — 포커스가 순환해 두 탭이면 어느 방향이든 ArrowLeft가 두 번째 탭에 닿는다 |
| CI · 종료 | PR #88 head `2cfcf0c`: verify(node 20·22)·docs e2e·visual regression 통과. 릴리스는 사용자 지시 뒤 Version packages PR로(react minor, css patch) |

## CR-075 1.0 안정화 기준 (2026-10-24)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope / closed (CR-076이 OD를 닫고 이어받음) |
| 변경 근거 | 세 패키지는 0.x다(tokens 0.14.0, css·react 0.15.2). SRS·PRD에 1.0 기준이 없었다. 0.x에서 의도된 시각 재설계를 minor로 냈고(CR-064·066·067), API 계약 §6은 파괴 변경을 정의하지만 1.0이 무엇을 약속하는지와 언제 내는지는 정하지 않았다 |
| 범위 판정 | 새 FR(FR-DX-006, Should). 기준만 정하고 1.0을 발행하지 않는다. 1.0 발행은 REL-005, 사용자 지시로만 한다 |
| 사용자 결정 대기 | OD-005 실사용 검증의 소비자 수·기간, OD-006 1.0 이후 같은 이름의 값·시각 변경의 버전 등급, OD-007 1.0 컴포넌트 범위, OD-008 버전 정렬(lockstep 여부) |
| 측정 | 검증 계획 §1.0 준비도 표 12행: 충족 2, 부분 3, 미충족 4, OD 대기 3 |
| 편차 | DEV-065: NFR-005가 CI 매트릭스로 잰다고 적은 React 18과 Chromium 밖 브라우저가 CI에서 실행되지 않는다 |

## CR-076 OD-005 ~ OD-008 종결, 공개 표면 검출, 호환성 매트릭스 (2026-10-24)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope / closed |
| 결정 | OD-005: agent-ai-platform 한 곳, 1.0 후보 4주, 재정의 0건(또는 각 항목 앱 고유 판정). OD-006: 같은 이름의 값·시각 변경은 minor, changeset 첫 줄 `Visual change:`, 같은 PR의 기준 이미지. OD-007: Separator·Stack·Grid·Heading·Text·Accordion을 1.0 범위로(FR-CMP-017), 나머지 후보는 1.0 이후. OD-008: 1.0부터 `fixed` |
| 범위 판정 | 새 FR 하나(FR-CMP-017, Should). FR-DX-006 AC-1·AC-5·AC-6·AC-7 확정. 패키지 코드 변경 없음(검사·CI·스크립트만) |
| WP-041 설계 | API Extractor가 보지 않는 표면(entry point·CLI 이름·`cdt-*` 클래스·`data-*` 선택자·레이어 순서)을 빌드 산출물에서 뽑아 **public-surface.txt**로 고정하고 `check:api`가 대조한다. 차이는 스타일시트·패키지 구역별로 보고해, 한 스타일시트에서만 빠진 클래스도 잡는다 |
| WP-042 설계 | consumers 잡은 기존 `check-consumer.mjs`(tarball → React 18·19·Next 소비자)를 CI에 올린다. cross-browser 잡은 Firefox·WebKit에서 엔진 공통 동작만 보는 스모크 4건이다. 픽셀·강제 색 검사는 Chromium 잡이 계속 맡는다 |
| 편차 | DEV-065 closed, DEV-067 closed |
| CI · 종료 | PR #91 head `d2ce28a`: consumers(React 18·19·Next) 통과, cross-browser Firefox·WebKit 8/8 통과(첫 실행), verify(node 20·22)·docs e2e·visual regression 통과. 패키지 변경이 없어 릴리스는 없다. 1.0 준비도 표 12행: 충족 6(승인 예외 1 포함), 부분 1(CLI 플래그), 미충족 4(FR 상태·실사용 검증·컴포넌트 범위는 WP-043·WP-044, 폐기 절차는 첫 폐기 때), 1.0 발행 PR에서 1(버전 정렬) |

## CR-077 소비자 재정의 판정과 결함 수정, CLI 옵션 검출 (2026-10-25)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope / closed |
| 근거 | FR-DX-006 AC-5: 재정의가 컴포넌트 결함을 가리키면 1.0 전에 고친다. 목록은 agent-ai-platform DS-PILOT-23 기록(13규칙) |
| 판정 | 앱 고유 7(`.cdt-btn`를 둘러싼 컨테이너의 `flex`·`width`·여백). 결함 6 → 셋: ① Message 본문 폭(2) ② 다른 참여자(3) ③ main 포커스 링(1). 원장 §5.2 |
| 설계 | ① `assistant`·`system` 본문 `flex: 1 1 auto`. 앱이 쓰던 `width: 100%`와 같은 결과를 아바타와 함께 낸다. ② `from="participant"`: 사용자 말풍선과 같은 여백·모서리, 시작 쪽, `surface.raised` 채움 + `border.default` 테두리(채움만으로는 두 테마에서 바탕과 구별되지 않았다). 새 역할 값과 클래스는 additive. ③ `.cdt-app-shell__main:focus-visible { outline: none; box-shadow: none }`. main은 대화형 요소가 아니라 FR-A11Y-001 AC-2·AC-5의 대상이 아니다. 그 범위를 SRS에 적고, 번들 시험은 `outline: none` 규칙이 이 하나뿐인지 본다 |
| 검출 | CLI 옵션은 손 목록이 아니라 배포되는 bin이 모르는 인자에 출력하는 사용법 줄에서 읽는다. 사용법 줄이 없으면 검사가 실패한다 |
| 버전 | 같은 이름의 시각 변경과 additive 추가라 css·react minor(OD-006). changeset 첫 줄 `Visual change:` |
| 후보 운영 가정 | 이 CR을 담은 릴리스가 1.0 후보다. 4주 안에 공개 표면·시각을 바꾸는 minor가 나오면 새 후보로 4주를 다시 센다. 기준 이미지와 공개 표면을 바꾸지 않는 patch는 기간을 끊지 않는다(검증 계획 §1.0 준비도) |
| 검증 (로컬) | build, typecheck, test 923/923, lint, lint:tokens, check:contrast, size, check:api, test:a11y 389/389, 문서 E2E 87/87, 시각 회귀 182/182 |
| CI · 종료 | PR #94 head `0df9e55`·`3c64b0a`: verify(node 20·22), docs e2e, visual regression, consumers(React 18·19·Next), cross-browser(Firefox·WebKit) 모두 통과. 병합 `e100211`, Version packages #95 `f64d28c`, release run 148 성공 — npm css·react 0.18.0(2026-10-24). agent-ai-platform PR #27 `d4e8e04`(2026-10-25)이 적용하고 결함 6규칙을 지웠다. 여기서 닫는다. 4주 실사용(~2026-11-22)과 1.0 발행은 WP-043이 이어 간다 |

## CR-078 ContextMenu·Slider·Tree, 원장 제약 정리, 운영 안내 (2026-10-25)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope / closed |
| 근거 | 상용 서비스 준비도 평가(2026-10-25)의 위험 6(빠진 컴포넌트)·7(낡은 문서)과 권장 조건(버전 고정·업그레이드 화면 비교·`SECURITY.md`). 다양한 브라우저 검증은 사용자가 범위에서 뺐다 |
| 정정 | 평가는 필터/칩을 빠진 것으로 적었으나 FR-CMP-010(CR-041)에 `FilterChip`·`FilterToolbar`·`MultiSelect`가 있고 OD-003은 2026-09-13에 해소됐다. 원장 §5에 해소된 줄이 남아 있던 탓이다. 새 칩은 만들지 않았고, 그 줄은 이 CR에서 해소됨으로 고쳤다 |
| 설계 | ContextMenu·Slider는 기존 Radix 묶음(2026-07-24)의 같은 날 배포본으로 고정해 공통 모듈이 단일 버전으로 남는다. Tree는 Radix에 없어 `@headless-tree/core` 1.7.0에 역할·키보드를 맡기고, React 결합부는 서버 렌더가 비어 쓰지 않는다. Conductor는 Enter·Space를 행 동작에 잇는 단축키 설정만 더한다 |
| 1.0 일정 | 추가만 있는 minor는 실사용 기간(2026-10-25 ~ 11-22)을 끊지 않는다(사용자 결정). 새 3종은 소비자 실사용 없이 1.0 계약에 든다. 원장 §5에 제약으로 남겼다 |
| 검증 (로컬) | 원장 CR-078 절 |
| CI · 종료 | PR #97 head `4fba5a4`: verify(node 20·22), docs e2e, visual regression, consumers(React 18·19·Next), cross-browser(Firefox·WebKit) 모두 통과. 검증기 `--strict` OK. 다음 head `419e041`의 docs e2e에서 드러난 forced-colors Select 시험의 두 번 읽기 경합을 시험만 고쳐 해소했다(원장 CR-078 절). 여기서 닫는다. 사용자 지시(2026-10-25 "병합하고 릴리스까지 진행해")로 병합 `27787df`, Version packages #98 `640570c`, release run 152 성공 — npm css·react 0.19.0(provenance SLSA v1) |

## CR-079 PR 조사 공백: IME 확정, 명령 보조 줄, 표 맞춤, 고정 오프셋, 추론 관계와 초점 배치, 왕복 복원 (2026-10-29)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope / closed |
| 근거 | PR 검색·리뷰·관계 조사 시제품을 0.19.0(main `90a6382`)으로 다시 분석한 결과(2026-10-29). CR-064가 고친 placeholder 대비와 배지 줄바꿈은 해소를 확인했다. 남은 공백: ① CommandPalette가 IME 확정 Enter(`isComposing` + keyCode 13)에 명령을 실행한다 ② 비활성 명령이 이유를, 명령이 대상(어느 PR인지)을 보일 자리가 없다 ③ md 아래에서 `DataTable`이 열을 접어도 표 최소 폭(`table.scrollBreakpoint`)이 남아 옆으로 스크롤한다 ④ `AppShell` 밖의 고정 상단 바 아래로 고정 인스펙터가 숨는다(top 0) ⑤ 메타데이터에서 추론한 관계를 확정과 구별해 그릴 수 없다 ⑥ ID 격자 배치가 한 PR의 들어오는·나가는 관계를 나누지 않는다 ⑦ 문서 워크벤치 예제가 다른 페이지에 갔다 뒤로 오면 불러온 범위·선택·위치를 잃는다(CR-064가 소비자 책임으로 둔 일의 참조 구현이 없다) |
| 범위 결정 | 1.0 실사용 기간(2026-10-25 ~ 11-22)을 끊지 않는 것만 넣는다. 사용자 결정 "추가만이면 기간 유지"(CR-078)를 기존 컴포넌트의 선택적 prop·새 토큰·새 클래스에도 적용한다: `check:api` 차이는 `+`이고, 유일한 `-`/`+` 한 쌍은 `layoutRelationNodes`가 선택 인자를 얻은 시그니처 줄이다(기존 호출이 그대로 동작한다). 기존 기준 이미지는 바꾸지 않는다. IME 수정은 결함 수정이다. 미룬 것: 선택 행 레일(P4), 입력 배경 통일(P11), 그래프 라벨 겹침, 셀 `overflow-wrap`(P2b) — 모두 기존 시각을 바꾼다. 우선순위 열 접기(P3)는 소비자 책임으로 두고, 저장된 보기 예제·성능 한계·교차 브라우저 범위 확대는 이 CR에 넣지 않는다 |
| 설계 | ① 조합 중(`compositionstart`~`compositionend`)이거나 `isComposing`·keyCode 229인 Enter는 downshift 기본 동작과 기본 동작을 막는다 ② 두 번째 줄 `.cdt-command__description`은 옵션 이름의 일부이고 검색 대상이 아니다. `disabled`이면 `disabledReason`이 `description` 자리에 온다. 둘 다 없으면 마크업이 그대로다 ③ `fit="columns"`는 루트에 `data-fit="columns"`를 두고 md 아래 표 최소 폭을 0으로 한다. 어느 열을 접을지는 소비자가 정한다 ④ `workbench.stickyOffset`(기본 `0px`)이 인스펙터의 `inset-block-start`와 `max-block-size`를 정한다. `AppShell`은 이를 `topBar.minHeight`로 둔다(이전과 같은 값) ⑤ `inferred` 간선은 `Inferred` 라벨, `data-state="inferred"` 일점쇄선, 범례 문장을 갖고 확정이라 불리지 않는다 ⑥ `layout="focus"`: 초점 왼쪽에 초점을 가리키는 항목, 오른쪽에 초점이 가리키는 항목(양방향은 오른쪽 한 번), 관계 유형·ID 순 행, 나머지는 아래 격자. `focusId`가 없는 노드면 격자로 돌아간다 ⑦ 예제는 라우터의 기록 항목 키로 sessionStorage에 범위·선택·스크롤을 두고, 같은 검색일 때만 복원한다. 떠나는 순간의 스크롤 프레임이 다음 페이지 값을 쓰지 않도록 해시가 워크벤치일 때만 저장한다 |
| 버전 | tokens·css·react minor(추가만). `Visual change:` 없음 |
| 검증 (로컬) | 원장 CR-079 절 |
| CI · 종료 | PR #100 head `a150b63`: verify(node 20·22), docs e2e, visual regression(기준 이미지 변경 없음), consumers(React 18·19·Next), cross-browser(Firefox·WebKit) 모두 통과. 기존 기준 이미지가 그대로라 1.0 실사용 기간은 이어진다(검증 계획 §1.0 준비도). 검증기 `--strict` OK. 여기서 닫는다. 사용자 지시(2026-10-29 "PR은 바로 병합하고 0.20.0 발행해라")로 병합 `1350fc3`, Version packages #101 `10876da`, release run 156 성공 — npm tokens·css·react 0.20.0(provenance SLSA v1). tokens는 `linked` 묶음이라 0.14.0에서 0.20.0으로 함께 올랐다 |

## CR-080 보안 권고·의존성 갱신, Tree 타이프어헤드, 시각 보강 4건, FileUpload (2026-11-18)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | scope / closed |
| 근거 | 사용 후 개선점 점검(2026-11-18): design-system 개발 도구 권고 15건(low 3, moderate 12, 대부분 vitest·vite·esbuild·fast-uri), Radix 전 프리미티브·`@headless-tree/core`·`react-day-picker`의 새 배포, 원장 §5의 남은 제약(Tree 타이프어헤드, CR-079가 미룬 시각 개선 4건), OD-007 후보 중 남은 FileUpload. agent-ai-platform이 2026-10-25 이후 커밋이 없어 4주 실사용의 근거가 약하다는 점도 함께 보고했다 |
| 범위 결정 | 사용자가 넷을 모두 고르고 기존 화면·동작을 바꾸는 것도 지금 넣기로 했다("지금 하고 기간 재시작"). agent-ai-platform은 손대지 않는다. 그래서 이 릴리스가 새 1.0 후보이고, AC-5의 4주는 그 앱이 새 후보를 쓰기 시작할 때 시작한다. downshift 9.5.0은 배포 9일째라 올리지 않았고, Playwright(시각 기준 컨테이너)는 그대로 둔다 |
| 설계 | ① 보안: vitest 4.1.12(`@vitest/browser-playwright`), typescript-eslint 8.73.0, overrides(brace-expansion·fast-uri·postcss·vite 패치, tsup의 esbuild 0.28.2, api-extractor의 minimatch 11.0.9). 앞의 둘은 선언 범위 밖이지만 발행 dist가 바이트 단위로 같다 ② 의존성: Radix 18종을 2026-10-12 묶음으로 함께, 공통 모듈 단일 버전 ③ Tree 타이프어헤드: Headless Tree `LetterOrNumber` 단축키 + 순수 함수 `findTypeaheadMatch`(500ms 접두어, 같은 글자 반복은 순환, 조합 키 무시) ④ 필드 배경: `input.background`·`input.backgroundFocus` → 다크 `surface.raised`, `.cdt-input` 계열·FilterChip도 그 토큰 ⑤ 선택 행: 첫 셀 `inset` box-shadow 레일, `:dir(rtl)` 반전 ⑥ 표 셀: `overflow-wrap: anywhere`를 기본 셀로 올리고 DataTable·RelationGraph의 중복 규칙 제거 ⑦ 그래프 라벨: 표시 폭(와이드 2칸)으로 노드 24·간선 20칸 ⑧ FileUpload: 투명 네이티브 입력을 면 위에 겹침, 놓기 영역, 형식→크기→개수 판정, 거절 상태 줄, 제거 뒤 포커스 복귀 |
| 버전 | tokens·css·react minor. 기존 시각이 바뀌므로 changeset 첫 줄 `Visual change:`(OD-006). 공개 API 차이는 FileUpload 추가뿐 |
| 검증 (로컬) | 원장 CR-080 절 |
| CI · 종료 | PR #103 head `e7436b8`: verify(node 20·22), docs e2e, visual regression(고정 컨테이너, 기준 이미지 갱신 3장 그대로 통과), consumers(React 18·19·Next), cross-browser(Firefox·WebKit) 모두 통과. DEV-068도 이 결과로 닫는다. 검증기 `--strict` OK. 여기서 닫는다. 사용자 지시(2026-11-19 "병합하고 릴리스까지 진행해")로 병합 `dadf95a`, Version packages #104 `ad4d9c2`, release run 160 성공 — npm tokens·css·react 0.21.0(provenance SLSA v1). 이 버전이 새 1.0 후보다. agent-ai-platform이 2026-11-19 적용했다(DS-PILOT-25, PR #28 `c323530`). 새 4주는 2026-11-19 ~ 2026-12-17 |

## CR-081 시각 기준 이미지를 고정 컨테이너에서 갱신하는 수동 CI 잡 (2026-11-20)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 근거 | FR-QA-004 AC-3·AC-4는 기준 이미지 갱신을 `pnpm test:visual --update` 하나로, 렌더 환경을 `Dockerfile.visual` 이미지로 고정한다. 그런데 그 이미지를 돌릴 Docker가 없는 세션은 갱신할 길이 없어 미리 설치된 다른 판의 Chromium과 fontconfig로 기준 이미지를 만들었다(DEV-045, DEV-056, DEV-059, DEV-068). 판정은 늘 PR CI가 했지만, 갱신 자체는 고정 환경 밖에서 일어났다 |
| 설계 | JOB-CI-008 `visual-baselines.yml`: ① `workflow_dispatch`, 입력은 갱신할 브랜치 하나 ② 기본 브랜치와 `[A-Za-z0-9._/-]` 밖의 이름을 거부한다 ③ 그 브랜치에서 `pnpm test:visual --update`(고정 컨테이너)로 갱신하고, 바로 `pnpm test:visual`로 새 기준에 맞는지 본다 ④ 스냅샷 폴더의 PNG만 커밋한다. 다른 파일이 바뀌면 실패한다. 바뀐 것이 없으면 커밋하지 않는다 ⑤ GITHUB_TOKEN으로 한 push는 `pull_request` CI를 시작하지 않으므로 새 커밋에 `ci.yml`을 디스패치한다. check는 커밋에 붙으므로 PR에 보인다. 권한은 그 잡에만 `contents: write`·`actions: write`, 워크플로 기본값은 `{}` |
| 경계 | 사람이 고르는 브랜치에만 쓴다. 기본 브랜치에는 PR 병합으로만 들어간다. 시크릿을 쓰지 않는다 |
| 검증 (로컬) | actionlint 통과(두 워크플로), YAML 파싱 |
| 실행 검증 (병합 `fbf4b27` 뒤, 2026-11-21) | 실행 #1(44923072012): `main` 입력을 첫 단계에서 거부, 이후 단계 모두 건너뜀. 실행 #2(44923111446): 일부러 깨뜨린 `Badge-dark` 하나를 두고 돌렸더니 `--update-snapshots=all`이 기준 이미지 186장을 모두 다시 써 커밋했다(`bda432b`). 기존 PNG가 여러 환경에서 만들어져 비교는 통과해도 바이트가 달랐기 때문이다. `scripts/test-visual.mjs`를 `--update-snapshots=changed`(비교에 실패하거나 없는 것만 다시 씀)로 고쳤다. 실행 #3(44923953606): 같은 조건에서 `Badge-dark` 한 장만 커밋했다(`8383f24`). 두 봇 커밋에 디스패치된 CI(#321 44923846062, #322 44924591921)가 모두 통과했다. 시험용 커밋(깨뜨린 이미지와 그 복구)은 브랜치에서 지웠다 |
| CI · 종료 | PR #107 CI 6잡 통과 뒤 병합(`fbf4b27`). 위 실행 검증으로 QA-242를 확인했다. `--update-snapshots=changed` 수정 PR의 CI 통과로 닫는다 |

## CR-082 1.0 발행 준비: 폐기 경고 장치, 마이그레이션 노트 초안, `fixed` 전환 리허설 (2026-11-23)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | implementation / closed |
| 근거 | 1.0 준비도 표의 AC-3 행이 "미충족(해당 시), 첫 폐기 때 경고 장치"였다. AC-7의 `fixed` 전환과 마이그레이션 노트는 WP-043의 남은 일이다. 실사용 기간(2026-11-19 ~ 12-17)이 끝나면 바로 발행할 수 있게 미리 만든다. 발행 dist가 바뀌지 않으므로 기간은 이어진다 |
| 설계 | ① `packages/react/src/deprecation.ts`의 `warnDeprecated(api, replacement)`: API마다 한 번, `NODE_ENV=production`이 아니면 `[conductor] <api> is deprecated and will be removed in the next major version. <replacement>`를 경고한다. 공개 export가 아니고, 부르는 곳이 없는 지금은 번들에 들어가지 않는다 ② `deprecation.test.ts`: `@deprecated` JSDoc을 단 소스 파일이 `warnDeprecated`를 부르지 않으면 실패한다 ③ 1.0 major changeset 초안(인프라 운영 §6 8항): `Migration:` 절과 1.0의 약속(공개 계약·major·`Visual change:`·폐기 절차) ④ 발행 PR의 절차: `linked` → `fixed`, 초안 changeset, **.changeset/README.md** 갱신 |
| 발견 | 리허설(작업 트리, 되돌림): `fixed` + react만 minor인 changeset에서 tokens·css도 0.22.0으로 오르고 두 CHANGELOG에 빈 `## 0.22.0` 제목만 남았다. FR-DX-005 AC-3과 FR-DX-006 AC-7이 1.0.0부터 충돌한다. OD-008이 "이후에도 같은 버전으로 낸다"로 정했으므로 AC-3을 0.x(`linked`)로 한정한다 |
| 경계 | 토큰 JS 키의 개발 빌드 경고와 문서 사이트의 지원 종료 표식(API 계약 §6.4)은 이 장치의 범위가 아니다. 첫 토큰 키 폐기, 첫 폐기 때 정한다. `font.size.2xs` 제거와 StatusBadge·SeverityTag 아이콘 선택화는 사용자 결정 전이라 초안에 넣지 않았다 |
| 검증 (로컬) | 원장 CR-082 절 |
| 병합 뒤 발견 (2026-11-24) | DEV-069: changeset 없이 패키지 디렉터리를 바꿔 main Release run 165의 changeset 검사가 실패했다. react `patch` changeset을 더하고, 같은 검사를 PR CI verify에서 기준 브랜치에 대해 돌린다(봇의 version PR 제외) |
| CI · 종료 | 1차 PR #111 CI 통과 뒤 병합(`8c74e7d`). 수정 PR #112는 verify(node 22)의 a11y 시험 1건(이 PR과 무관, 메뉴 Escape 닫힘)이 실패한 채 사용자 지시로 병합(`0c77df2`). Release run 166 통과, Version packages PR #113(react 0.21.1) 열림. 사용자 결정(2026-11-24): #113은 1.0까지 열어 두고, WebKit 정지(PR #111 cross-browser)는 DEV-070으로 기록한다. closed |

## CR-083 교차 브라우저 잡 타임아웃 (2026-11-25)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 근거 | 작업 목록(비동기 작업 §1)은 JOB-CI-007에 10분 타임아웃을 적었지만 `ci.yml`의 cross-browser 잡에는 `timeout-minutes`가 없었다. 2026-11-24 main CI #329(`0c77df2`)에서 `playwright install --with-deps firefox webkit`이 18분 동안 끝나지 않았고, 취소 뒤 다시 돌리자 설치 1분 8초, 잡 전체 2분 40초에 통과했다 |
| 설계 | cross-browser 잡에 `timeout-minutes: 10`. 작업 목록 값 그대로이고, 최근 정상 실행(1분 30초 ~ 2분 40초)의 세 배가 넘는다 |
| 발견 | 작업 목록의 다른 타임아웃도 워크플로에 없다. 그중 JOB-CI-003(3분)과 JOB-CI-005(10분)는 최근 잡 시간(시각 회귀 3분 30초 ~ 4분, 문서 E2E 최대 8분 25초)과 가깝거나 넘는다. 목록 값이 잡 전체인지 시험 단계인지 정해지지 않아 이 CR에서 걸지 않았다(DEV-071) |
| 경계 | 패키지 변경 없음. 다른 잡은 바꾸지 않는다 |
| 검증 (로컬) | actionlint 통과 |
| CI · 종료 | PR #115 CI(run 45615536455) 6잡 통과, cross-browser 1분 45초. 사용자 지시로 CI가 끝나기 전에 병합(`9827f09`). 그 main CI는 #116 병합으로 concurrency 그룹이 취소했고, 같은 변경을 담은 `bb8e75b`의 main CI #338이 통과했다. closed |

## CR-084 모든 워크플로 잡의 타임아웃 (2026-11-25)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 근거 | DEV-071: 작업 목록의 타임아웃이 워크플로에 걸려 있지 않았고, JOB-CI-003(3분)은 최근 잡 시간보다 짧았다. 사용자가 권장안(넉넉한 잡 상한을 걸고 목록 값을 맞춘다)을 골랐다 |
| 설계 | 잡 상한은 최근 정상 실행의 두 배 이상이다. verify 20분(4분 30초 ~ 5분), docs e2e 15분(최대 8분 25초), consumers 15분(약 2분), cross-browser 10분(CR-083, 1분 38초 ~ 2분 40초), visual 10분(3분 26초 ~ 4분), visual-baselines 20분(약 7 ~ 8분), release version 10분(약 25초), publish 15분(약 1분 30초), deploy-docs 15분(약 3분). 목록은 JOB-CI-003을 10분, JOB-CI-005를 15분, JOB-REL-001을 15분으로 고치고, verify 안의 단계 값은 단계 예산이라고 적는다 |
| 경계 | 패키지 변경 없음. publish 잡이 게시 중간에 중단돼도 다시 실행하면 레지스트리에 없는 버전만 게시한다(인프라 운영 §6 4항) |
| 검증 (로컬) | actionlint 통과(워크플로 네 개), 검증기 `--strict` OK |
| CI · 종료 | PR #116 CI(run 45616166372) 6잡 통과: verify 4분 13초·4분 42초, docs e2e 3분 36초, visual 3분 37초, consumers 1분 48초, cross-browser 2분 31초. 사용자 지시로 CI가 끝나기 전에 병합(`bb8e75b`). main: CI #338, Release run 169(version 잡, 10분 상한), Deploy Docs run 117(약 3분, 15분 상한) 통과. publish와 visual-baselines 상한은 다음 실행에서 처음 쓰인다. closed |

## CR-085 DEV-070 정정: WebKit 첫 라우트 지연 (2026-11-25)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 근거 | DEV-070은 "WebKit에서 라우트가 Suspense 대체 화면에 멈춘다"는 결함 후보였다. 조사 결과 멈춘 것이 아니라 늦었다. PR #111 cross-browser trace: 라우트 청크 8개가 12.35초까지 200으로 왔고, 17.55초 화면 프레임은 아직 대체 화면, 18.02초 DOM 스냅숏에는 `docs-detail`과 `.docs-preview` 7개가 있다. 그 잡의 첫 시험 페이지였고 새 페이지를 여는 데만 1.9초가 걸렸다 |
| 조사 (로컬, WebKit 2311) | 교차 브라우저 시험 20회 반복 통과. 새 컨텍스트 첫 로드 300회, CPU 부하 4개와 동시 6개 프로브로 480회: 멈춤 0회. 단계 측정에서 미리보기까지 0.43 ~ 0.85초, 라우트 스타일시트 `load` 이벤트는 삽입 후 약 60ms. fontconfig 캐시를 비운 첫 로드도 약 0.6초. 5초가 넘게 걸린 원인은 재현하지 못했다(CI 첫 실행 비용으로 추정) |
| 설계 | `e2e-cross/engines.spec.ts`: 각 시험 페이지의 첫 컴포넌트 라우트만 `.docs-preview`를 15초 기다린다. 이후 라우트는 기본 5초. 이 스모크는 "오류 없이 그려지는가"를 보며, 속도는 Lighthouse(NFR-001)가 본다. 정말 그려지지 않으면 여전히 실패한다 |
| 경계 | 패키지·문서 사이트 코드 변경 없음 |
| 검증 (로컬) | 교차 브라우저 스위트 WebKit·Chromium 8/8, lint, docs typecheck |
| CI · 종료 | PR #118 CI(run 45631964958) 6잡 통과, cross-browser 1분 30초. 병합 `8fec26e`. main CI #344(cross-browser 포함), Release run 171, Deploy Docs run 119 통과. closed |

## CR-086 audit 제외 해제(DEV-049)와 메뉴 Escape 시험 경쟁 상태 (2026-11-25)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 근거 | ① CR-044가 패치 없는 `braces` 권고 GHSA-vfj7-8cjw-p6xm을 `pnpm.auditConfig.ignoreGhsas`로 제외했다(DEV-049). 2026-11-25 제외를 뺀 채 `pnpm audit --audit-level high`를 돌리니 0건이다. `braces`는 여전히 3.0.3이므로 권고 쪽이 바뀐 것으로 본다 ② PR #112 CI verify(node 22)에서 `DEV-058 … closing the menu without a route change still returns focus to its trigger`가 1회 실패했다(Escape 뒤 1초 넘게 메뉴가 남음). 로컬 30회(CPU 부하 15회 포함)는 모두 통과해 재현하지 못했다 |
| 설계 | ① `package.json`의 `auditConfig` 블록 삭제. 제외 목록이 비어 릴리스 audit 게이트가 모든 high 이상 권고에서 실패한다 ② 두 메뉴 시험이 `[role="menuitem"]` 등장 대신 포커스가 메뉴 안에 들어온 것을 기다린 뒤 키를 누른다. Radix는 DismissableLayer의 Escape 리스너 등록과 FocusScope의 포커스 이동을 모두 마운트 effect에서 하고, 포커스 이동이 나중이다. 메뉴가 그려지자마자 보낸 Escape는 리스너 등록 전에 도착할 수 있다 |
| 경계 | 발행 코드 변경 없음. 시험 파일이 `packages/react` 안에 있어 react `patch` changeset을 둔다(DEV-069 규칙). 그 patch는 1.0까지 열어 둔 Version packages PR #113에 합쳐진다 |
| 검증 (로컬) | audit 0건(제외 없음), DEV-058 시험 3/3, 원장 CR-086 절 |
| CI · 종료 | PR #120 CI(run 45638220680) 6잡 통과. 병합 `0249321`. main CI #351, Release run 173 통과. closed |

## CR-087 워크플로 액션 최신 메이저 (2026-11-25)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 근거 | 모든 워크플로 잡이 actions/checkout@v4·setup-node@v4·upload-artifact@v4·pnpm/action-setup@v4(Release·Deploy Docs는 configure-pages@v5·deploy-pages@v4도)에 대해 "Node.js 20 is deprecated" 경고를 냈다. Deploy Docs는 이번 주 deploy-pages@v4의 아티팩트 메타데이터 조회 실패를 두 번 겪었다(run 114·118, 재실행 통과) |
| 조사 | 각 액션의 공개 releases 페이지와 최신 태그의 action.yml을 읽었다. checkout v7.0.1, setup-node v7.1.0, upload-artifact v7.0.2, configure-pages v6.0.0, deploy-pages v5.0.1, pnpm/action-setup v6.1.1은 `runs.using: node24`다. upload-pages-artifact v5.0.0은 composite로 upload-artifact v7.0.0을 쓴다. 우리에게 닿는 변경: setup-node v7이 `registry-url` 사용 시 가짜 `NODE_AUTH_TOKEN`을 내보내지 않는다(README: "npm Trusted Publishing (OIDC) is not affected" — publish 잡은 OIDC). upload-pages-artifact v4부터 점 파일을 빼지만 문서 사이트 dist에 점 파일이 없다. checkout v7은 `pull_request_target`·`workflow_run`의 포크 체크아웃을 막지만 그 트리거를 쓰지 않는다. pnpm/action-setup v6은 `packageManager`(pnpm@10.4.1)를 읽고 pnpm v12 이하를 지원한다. deploy-pages v5.0.1은 배포 폴링에 backoff와 jitter를 더했다 |
| 설계 | 위 일곱 액션을 최신 메이저로 올린다. changesets/action은 v2.0.0에서 GitHub API 푸시 기본값, `commit-mode` 입력 교체, `GITHUB_TOKEN` 환경 변수 지원 제거 등이 있어 v1을 유지한다 |
| 경계 | 패키지 변경 없음. PR CI는 ci.yml만 돈다. release(version·publish), deploy-docs, visual-baselines는 병합 뒤 실행에서 확인한다. publish 잡은 다음 실제 발행 때 처음 쓰인다 |
| 검증 (로컬) | actionlint 통과(네 워크플로), 문서 사이트 dist 점 파일 0개 |
| CI · 종료 | PR #120 CI 6잡 통과(ci.yml). 병합 `0249321` 뒤 main CI #351, Release run 173(version), Deploy Docs run 121이 새 액션으로 통과했다. Deploy Docs는 upload-pages-artifact v5·deploy-pages v5 첫 실행이며 첫 시도에 통과했다(v4에서는 run 114·118·120이 아티팩트 조회에 실패). 한 번의 통과라 조회 실패가 해소됐다고 단정하지 않고 이후 배포에서 계속 본다. visual-baselines·publish는 다음 실행에서 처음 쓰인다. closed |

## CR-088 저장소 Node 22·24, 소비자 Node 20 (2026-11-26)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 근거 | 개발 도구 메이저 업그레이드(개선 점검 4순위)를 조사하니 vitest 5(`^22.12.0 \|\| ^24 \|\| >=26`), tsup 9(`^22.18.0 \|\| ^24.11.0 \|\| >=26`), @changesets/cli 3(`^22.11 \|\| ^24 \|\| >=26`), jsdom 31(`^22.22.2 \|\| ^24.15.0 \|\| >=26`), size-limit 14(`^22.19.0 \|\| ^24.5.0 \|\| >=26`)가 Node 20을 지원하지 않는다. CI verify 매트릭스가 Node 20을 포함해 이 도구들은 올릴 수 없다. Node 20은 2026-04-30에 지원이 끝났다. eslint 10, vite 8, TypeScript 7, Playwright 1.65는 Node 20도 지원한다 |
| 결정 | 사용자 결정(2026-11-26): "소비자는 Node 20 유지". SRS §5.1 가정 1과 NFR-005 목표 "Node 20 이상", 패키지 README의 "Node.js 20 or newer"는 바꾸지 않는다 |
| 설계 | ① `ci.yml` verify 매트릭스 `[20, 22]` → `[22, 24]` ② consumers 잡: Node 22로 설치·빌드한 뒤 Node 20으로 바꿔 토큰 CLI(`pnpm lint:tokens`, `pnpm check:contrast`)와 `pnpm check:consumer`(세 tarball 소비자의 설치·typecheck·빌드·브라우저 구동)를 실행한다 ③ Node 20을 쓰던 나머지 잡(visual 래퍼, release version, deploy-docs, visual-baselines)은 Node 22 ④ 루트 `engines.node` `>=20` → `>=22.12.0`(저장소 개발 환경), README에 개발 Node 22.12+와 패키지 Node 20+를 나눠 적는다 |
| 경계 | 패키지 변경 없음(패키지 `package.json`에는 `engines`가 없고 이번에도 넣지 않는다). 개발 도구 버전은 바꾸지 않는다. 도구별 메이저 업그레이드는 이 CR 뒤 도구마다 PR 하나로 한다. publish 잡의 Node 22.14.0 고정(CR-022)은 그대로다 |
| 검증 (로컬) | 원장 CR-088 절 |
| CI · 종료 | PR #122 CI(run 45739886656) 6잡 통과: verify node 22·24, consumers 잡이 Node v20.20.2에서 토큰 CLI(244쌍 실패 0)와 vite18·vite19·next19 소비자 통과. 병합 `0c87869` 뒤 main CI #357, Release #175, Deploy Docs #123 통과(Node 22). closed |

## CR-089 개발 도구 최신 메이저 (2026-11-27)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / open |
| 근거 | 개선 점검 4순위. 개발 도구 10여 개가 한 메이저 이상 뒤처져 있다(`pnpm outdated -r`, 2026-11-26). Node 22 이상만 지원하는 도구는 CR-088이 저장소 Node를 22·24로 옮겨 올릴 수 있게 됐다 |
| 설계 | 도구마다 PR 하나. 각 PR은 ① 그 도구의 변경 노트에서 우리에게 닿는 항목을 확인하고 ② 게이트를 돌리고 ③ 빌드·시험 도구라면 세 패키지 `dist`가 바이트 단위로 같음을 보인다. TypeScript 7은 typescript-eslint 8.74의 peer 범위(`>=4.8.4 <6.1.0`)와 api-extractor 호환을 먼저 확인한다. Playwright 1.65는 `Dockerfile.visual` 이미지와 기준 이미지 갱신(JOB-CI-008)을 같이 한다 |
| 경계 | 패키지 런타임 의존성(lucide-react 1.x 등)과 공개 API는 이 CR 밖이다. 발행 산출물이 바뀌는 도구 갱신은 그 PR에서 멈추고 따로 묻는다 |
| PR 2 · vite 8 | 문서 사이트 vite 8.4.0, @vitejs/plugin-react 6.3.0. 발행 `dist` 동일. Lightning CSS가 `:dir(rtl)`을 `:lang()` 목록으로 낮춰 RTL 미러링이 깨져(DEV-072) 문서 사이트 `vite.config.ts`에서 `Features.DirSelector`를 제외한다. 소비자 영향은 DEV-072에서 사용자 결정을 기다린다 |
| PR 3 · vitest 5 | vitest·@vitest/browser-playwright 5.1.2. Vitest 5가 상위 디렉터리 설정 탐색을 없애 react 패키지 시험 스크립트에 `--config ../../vitest.config.ts`를 붙인다. 발행 `dist` 동일, 내부 patch changeset |
| PR 1 · eslint 10 | eslint 9.39.4 → 10.15.0, @eslint/js 9.39.4 → 10.0.1, globals 15.15.0 → 17.14.0, typescript-eslint 8.73.0 → 8.74.0(eslint 10 peer 지원). 설정 파일 변경 없음. 검사 대상 229개 파일이 9와 같고 지적 0건. `pnpm audit --audit-level high` 0건. lockfile 변경은 eslint 계열 트리뿐이다 |
| PR 4 · 개발 도구 patch·minor (2026-12-16) | 개선 점검(2026-12-16) 2순위. eslint 10.17.0, typescript-eslint 8.76.0, globals 17.15.0, lighthouse 13.8.0, @microsoft/api-extractor 7.61.0(범위 `7` 그대로), 문서 사이트 vite 8.4.4·@vitejs/plugin-react 6.3.1, @testing-library/react 16.3.3(lockfile만, 패키지 `package.json` 변경 없음). 발행 `dist` 동일. axe-core·Playwright·css 빌드에 닿는 도구(lightningcss, browserslist, postcss)는 결과가 바뀔 수 있어 1.0 뒤로 둔다 |
| 보류 (2026-12-15) | 사용자 결정: tsup 9·jsdom 31·size-limit 14는 1.0 뒤로 미룬다(CR-092가 1.0 발행에서 확인된 뒤). 나머지 후보(TypeScript 7, Playwright 1.65, @changesets/cli 3, @types/node)는 이 결정에 들지 않아 그대로 남는다 |
| PR 5 · jsdom 31, size-limit 14 (2026-12-21) | 사용자 지시(2026-12-21): "CR-089 tsup 9·jsdom 31·size-limit 14 진행해". jsdom ^26.0.0 → ^31.3.0(react 패키지·문서 사이트 devDependency), size-limit·@size-limit/esbuild·@size-limit/file 11 → 14.3.0(루트). 세 도구의 Node 하한(jsdom `^22.22.2 \|\| ^24.15.0`, size-limit `^22.19.0 \|\| ^24.5.0`)은 CI Node 22·24, publish 22.24.0, `Dockerfile.visual` 이미지 Node v24.17.0(컨테이너에서 확인)이 넘는다. consumers 잡의 Node 20 단계는 이 도구를 쓰지 않는다. 발행 `dist` 동일(세 패키지 83개 파일). size-limit 14 측정값이 11과 같다(Button 1366 B, index.css 16506 B, 같은 dist에서 두 버전 비교). 변경 노트: size-limit 12 ~ 14는 Node 18·20 지원 제거, 의존성 정리, esbuild 갱신, preset-small-lib의 rolldown 기본값(우리는 file·esbuild 플러그인만 쓴다). jsdom 27 ~ 31 변경 노트는 이 세션에서 받지 못해(저장소 raw 경로 404) 시험 결과로 판단했다. react 패키지 internal patch changeset |
| tsup 9 (2026-12-21) | tsup ^8.3.6 → ^9.0.0(tokens·react). JS 파일은 바이트 단위로 같고, 발행 `.d.ts` 32개(tokens 3, react 29)의 export 문만 바뀐다: `export { X, type Y };` → `export { X }; export type { Y };`. 다른 줄은 같고 `pnpm check:api` 기준(공개 API 리포트·public-surface)도 그대로다. 위 경계에 따라 멈추고 물었고, 사용자가 넣기로 했다(2026-12-21: "Add tsup 9"). 같은 PR 5에 넣는다. tsup 9 Node 하한 `^22.18.0 \|\| ^24.11.0`은 CI·publish·`Dockerfile.visual`(v24.17.0)이 넘는다. 바뀐 `.d.ts`가 발행되므로 tokens·react patch changeset(**tsup-9-declarations**)을 둔다 |
| PR 5 CI · 1.0.1 발행 (2026-12-21) | PR #140 CI 6잡 통과(head `3576f6b`), 병합 `6088336`(사용자 지시 "140 병합"). main CI #413, Release #195(version 잡이 Version packages #141을 열었다), Deploy Docs #142 통과. #141(head `c6f6026`, bot PR이라 check run 없음)은 세 패키지를 1.0.0 → 1.0.1로 올리고 두 changeset을 CHANGELOG로 옮겼다. 사용자 지시("Merge and publish 1.0.1")로 병합 `0b709fc`, main CI #415, Release #196, Deploy Docs #143 통과. Release #197(workflow_dispatch, run 50927608960, main `0b709fc`, 2026-12-21T23:41Z) publish 잡 `node: v22.24.0` 통과: npm `latest` tokens·css·react 1.0.1, 세 버전 SLSA provenance, annotated 태그 `@conductor-by-89soone/{tokens,css,react}@1.0.1` → `0b709fc`(origin). 받은 tarball의 `dist`는 main `0b709fc`의 로컬 빌드와 파일 단위로 같다. 1.0.0 뒤 첫 `fixed` 릴리스다: changeset은 tokens·react patch뿐이었지만 css도 1.0.1이 되었고, css CHANGELOG에는 내부 의존성 갱신 줄만 남았다(FR-DX-005 AC-3, FR-DX-006 AC-7). 남은 도구: TypeScript 7, Playwright 1.65, @changesets/cli 3, @types/node |
| PR 6 · TypeScript 6.0 (2026-12-22) | TypeScript 7.1.2(latest)을 먼저 시험했다(2026-12-22, 작업 트리에서 되돌림). 막는 것: ① tsup 9가 `typescript.parseJsonConfigFileContent`를 직접 부르는데 TS 7 패키지에는 기존 컴파일러 API가 없다(`@typescript/typescript6` 대체 패키지를 깔아도 `is not a function`). ② typescript-eslint 8.77.0 peer가 `>=4.8.4 <6.1.0`이고 실행 시 "typescript-eslint does not support TS 7.0"으로 멈춘다. ③ TS 7에서 `baseUrl`이 없어졌다. ①②는 저장소 밖 도구라 TS 7은 그 지원을 기다린다. 사용자 결정(2026-12-22): "Move to TypeScript 6.0". typescript ^5.7.3 → ~6.0.3(루트, 세 패키지, 문서 사이트; typescript-eslint peer `<6.1.0` 안에 두려고 `~`). TS 6 대응: `tsconfig.base.json`에서 `baseUrl` 제거(사용 중단 오류, `paths`는 이미 상대 경로), `types: ["node"]` 명시(TS 6은 `@types`를 자동 포함하지 않는다. TS 5에서 모든 패키지가 보던 것은 루트 `@types/node`였다), react `tsconfig.json`에서 `noUncheckedSideEffectImports: false`(TS 6 기본값이 켜져 브라우저 시험의 CSS side-effect import가 오류가 된다. TS 5와 같은 값). 발행 `dist`는 npm 1.0.1과 파일 단위로 같다. api-extractor는 자체 TS 6.0.3을 쓴다. 소비자 fixture는 TypeScript 5.9.3 그대로라 소비자 쪽 하한을 계속 잰다. 세 패키지 internal patch changeset |
| PR 6 CI · 1.0.2 발행 (2026-12-22) | PR #143 CI 6잡 통과(head `96ea9cb`), 병합 `7430153`(사용자 지시 "143 병합"). main CI #419, Release #199(version 잡이 Version packages #144를 열었다), Deploy Docs #145 통과. #144(head `544b2ab`, bot PR이라 check run 없음)는 세 패키지를 1.0.1 → 1.0.2로 올리고 changeset **internal-typescript-6**을 CHANGELOG로 옮겼다. 사용자 지시("Merge and publish 1.0.2")로 병합 `6998e04`, main CI #421, Release #200, Deploy Docs #146 통과. Release #201(workflow_dispatch, run 50949141237, main `6998e04`, 2026-12-22T01:55Z) publish 잡 통과: npm `latest` tokens·css·react 1.0.2, 세 버전 SLSA provenance, annotated 태그 `@conductor-by-89soone/{tokens,css,react}@1.0.2` → `6998e04`(origin). 받은 1.0.2 tarball의 `dist`는 1.0.1과 파일 단위로 같다(TypeScript 6 전환은 발행 산출물을 바꾸지 않았다). 남은 도구: TypeScript 7(tsup·typescript-eslint 지원 대기), Playwright 1.65, @changesets/cli 3, @types/node |
| PR 7 · Playwright 1.66.1 (2026-12-22) | 사용자 지시(2026-12-22): "CR-089 Playwright 1.65 진행해". 이 CR을 쓴 뒤 1.66이 나와 사용자가 1.66.1을 골랐다. playwright·@playwright/test 1.66.1, `Dockerfile.visual` 이미지 v1.66.1-noble(digest 고정), compose 이미지 이름과 잡 이름. 새 Chromium으로 시각 기준 이미지가 달라질 수 있어 같은 PR에서 Visual baselines(JOB-CI-008)로 갱신한다(설계의 "Playwright는 이미지와 기준 이미지 갱신을 같이 한다"). 발행 패키지 변경 없음, changeset 없음 |
| PR 7 기준 이미지 (2026-12-22) | 기준 이미지: Visual baselines run 51004275533이 4장을 다시 썼다(커밋 `b7e721e`): CodeBlock·Tool의 dark·light. 코드 글자가 더 좁고 작게 그려진다(`<Button>Save</Button>` 약 175px → 125px, CodeBlock 높이 80 → 81, Tool 314 → 319). 글꼴 스택 `--cdt-font-mono`의 이름 붙은 글꼴이 이미지에 없어 `monospace`로 넘어가고, 문서 `lang="ko"`에서 fontconfig가 WenQuanYi Zen Hei Mono를 고른다(CDP `getPlatformFontsForNode`). 로컬 Docker에서는 1.61.1 이미지도 같은 좁은 글꼴을 그려 CI의 이전 렌더링을 재현하지 못했으므로 원인은 확정하지 못했다. 사용자 결정(2026-12-22): "Keep new baselines" — 시험 이미지 글꼴을 고정하지 않고 새 기준 이미지를 그대로 쓴다. 발행 패키지 변경 없음 |
| CI · 종료 | 마지막 도구 PR의 CI 통과로 닫는다 |

## CR-090 보안 권고 정리: cross-spawn, react-router (2026-12-01)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 근거 | 2026-12-01 CR-089 PR 3(vitest 5) 검증 중 `pnpm audit --audit-level high`가 4건을 보고했다. 모두 그 PR이 건드리지 않은 의존성에 새로 공개된 권고다. critical: `cross-spawn` >=7.0.0 <7.1.0, GHSA-ghv9-86vm-4v8m(Windows에서 배치 파일 실행 시 명령 주입), 경로 `@changesets/cli` 2.31.0 > `@changesets/git` > `spawndamnit` 3.0.1(`^7.0.5`). high 2건·moderate 1건: `react-router` <7.18.5, GHSA-2rq8-3rm6-2w8f(SSR 라우트 manifest 확장 DoS), GHSA-qhgm-jj2j-75wj(turbo-stream 역직렬화 prototype pollution), GHSA-mjj8-rxh9-q8f5(meta refresh 속성 XSS), 경로 문서 사이트 `react-router-dom` 7.18.1. PR CI는 audit을 돌리지 않고 릴리스 audit 게이트가 실패한다 |
| 설계 | ① `pnpm.overrides`에 `cross-spawn@>=7.0.0 <7.1.0` → 7.1.2를 더한다(`spawndamnit` 최신 3.0.1이 `^7.0.5`라 상위 갱신으로는 풀리지 않는다) ② 문서 사이트 `react-router-dom` `^7.0.0` → `^7.18.7`, 기존 override `react-router@>=7.12.0 <7.18.2` → 7.18.2를 `react-router@>=7.0.0 <7.18.5` → 7.18.7로 바꾼다 |
| 경계 | 발행 세 패키지는 두 의존성을 쓰지 않는다(`cross-spawn`은 개발 도구, `react-router`는 문서 사이트). 패키지 변경 없음 |
| 검증 (로컬) | 원장 CR-090 절 |
| CI · 종료 | PR #126 CI 6잡 통과. 병합 `1290010` 뒤 main CI #369, Release #179, Deploy Docs #127 통과. closed |

## CR-091 Pages 배포 전 artifact 목록 대기 (2026-12-01)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 근거 | DEV-073. Deploy Docs run 126(`1a3150d`)에서 `upload-pages-artifact@v5`가 19:50:44.88에 `github-pages`를 확정했고, 19:50:45.37에 `deploy-pages@v5`가 "Found 1 artifact(s)"(먼저 올린 `lighthouse-report`) 뒤 "No artifacts named github-pages were found"로 실패했다. v4에서도 run 114·118·120이 같은 메시지로 실패했고(114·118은 재실행 통과, 120은 재실행에서 "Multiple artifacts named github-pages … count is 2"), CR-087의 v5 갱신으로 풀리지 않았다. 최근 배포 9회 중 4회다 |
| 설계 | `deploy-docs.yml`에 업로드와 배포 사이 단계를 둔다: `gh api repos/{repo}/actions/runs/{run_id}/artifacts?name=github-pages`의 `total_count`가 1 이상이 될 때까지 2초 간격으로 최대 30회(60초) 확인하고, 끝내 안 보이면 오류로 끝낸다. 잡 권한에 `actions: read`를 더한다 |
| 경계 | 빌드·게이트·배포 산출물은 그대로다. 실패 원인이 목록 지연이 아니라면 이 단계가 60초 뒤 실패해 원인을 드러낸다 |
| 검증 (로컬) | actionlint 통과. 같은 조회를 run 126에 보내 `total_count` 1을 확인했다 |
| CI · 종료 | PR #126 CI 6잡 통과. 병합 `1290010` 뒤 Deploy Docs #127 통과: 대기 단계가 "github-pages listed after 2 check(s)"를 남겼다(업로드 직후 첫 조회에는 없고 2초 뒤 조회에 있었다). 이어 `deploy-pages`가 "Found 2 artifact(s)"로 배포했다. 목록 지연이라는 원인 판단을 이 로그가 직접 뒷받침한다. main CI #369, Release #179 통과. closed |

## CR-092 publish 잡 Node 고정 22.24.0 (2026-12-15)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 근거 | CR-089의 남은 도구를 조사하니 tsup 9(`engines.node` `^22.18.0`), jsdom 31(`^22.22.2`), size-limit 14(`^22.19.0`)가 publish 잡의 Node 22.14.0을 지원하지 않는다. publish 잡은 `pnpm build`(react `prebuild`의 vitest·jsdom 포함)를 돈다 |
| 결정 | 사용자 결정(2026-12-15): publish 잡의 Node만 올리는 작은 PR을 먼저 둔다. 다음 0.x 발행에서 확인되면 그때 세 도구를 올린다. 처음 22.22.x(22.22.3)로 올린 PR #128에 대해, 그 뒤 보안 릴리스를 담도록 "22.24.0으로 바꾼 뒤 병합"(2026-12-15) |
| 결정 변경 (2026-12-15) | 사용자 결정: 1.0 전에 0.21.1을 따로 발행하지 않는다(Version packages #113은 2026-11-24 결정대로 1.0까지 연다). CR-092는 1.0 발행의 publish 잡에서 처음 확인한다. 위 "다음 0.x 발행에서 확인"을 대신한다. tsup 9·jsdom 31·size-limit 14는 1.0 뒤로 미룬다. 1.0 발행은 따로 지시할 때만 한다 |
| 설계 | `release.yml` publish 잡 `node-version` 22.14.0 → 22.24.0(Node 22 최신, 2026-12-07, 보안 릴리스). npm 11.18.0 고정은 그대로다(npm 11.18.0 `engines` `^20.17.0 \|\| >=22.9.0`). OIDC 최소 조건은 Node 22.14.0/npm 11.5.1로 변함없이 충족한다 |
| 참고 | 22.22.3(2026-05-13) 뒤로 22.23.0(2026-06-17)부터 22.24.0(2026-12-07)까지 보안 릴리스가 다섯 번 있다(nodejs.org dist index의 `security: true`). 22.24.0은 그 다섯 번을 모두 담는다 |
| 경계 | 패키지·도구 버전 변경 없음. publish 잡은 실제 발행 때만 돌아 PR CI로 검증되지 않는다 |
| 검증 (로컬) | 원장 CR-092 절 |
| CI · 종료 | 1.0 발행의 publish 잡 통과로 닫는다(결정 변경 2026-12-15). Release #193(workflow_dispatch, run 50223013712, main `3bdc96c`, 2026-12-18T04:13Z)의 publish 잡이 `node: v22.24.0`, npm 11.18.0으로 모든 단계를 통과해 세 패키지 1.0.0을 OIDC·provenance로 게시했다. closed (2026-12-18). 미뤄 둔 tsup 9·jsdom 31·size-limit 14(CR-089)는 이제 시작할 수 있다 |

## CR-093 보안 권고 정리: ws, minimatch (2026-12-15)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 근거 | 2026-12-15 CR-092 검증 중 `pnpm audit`가 새 권고를 보고했다. high 3건: `ws` GHSA-37g9-w4hg-h9qr(자동 pong 응답 무제한으로 메모리 고갈 DoS), `ws` >=8.0.0 <8.23.0(경로 lighthouse 13.5.0 > puppeteer-core 25.16.0 > ws 8.22.0, vitest 5.1.2 > jsdom 26.1.0 > ws 8.21.0)과 >=7.0.0 <7.5.14(lighthouse > ws 7.5.11). low 1건: `minimatch` >=11.0.6 <=11.0.9, GHSA-3924-r96c-gp9w(eslint 10 경로, 기존 override가 11.0.9로 고정). 모두 개발 도구이고 발행 패키지는 쓰지 않는다. 릴리스 audit 게이트(`--audit-level high`)가 실패한다 |
| 설계 | `pnpm.overrides`: `ws@>=7.0.0 <7.5.14` → 7.5.15, `ws@>=8.0.0 <8.23.0` → 8.23.2를 더하고, `minimatch@>=7.0.0 <11.0.1` → 11.0.9를 `minimatch@>=7.0.0 <11.0.10` → 11.0.13으로 바꾼다 |
| 경계 | 발행 패키지 변경 없음 |
| 검증 (로컬) | 원장 CR-093 절 |
| CI · 종료 | PR #129 CI 6잡 통과. 병합 `5be51a7` 뒤 main CI #379, Release #182, Deploy Docs #130 통과. closed |

## CR-094 Lightning CSS 소비자의 `:dir()` 안내와 Vite 8 소비자 (2026-12-15)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 근거 | DEV-072. Vite 8은 CSS를 Lightning CSS로 minify하고, Chrome 111이 든 기본 target에 맞춰 `:dir(rtl)`을 `:is(:lang(ae),:lang(ar),…)`로 바꾼다. Chrome은 120부터 `:dir()`을 지원한다. 그 선택자는 문서 언어를 보고 `dir` 속성을 보지 않아 `dir="rtl"`만 준 화면에서 FR-CSS-006 미러링이 사라진다. 문서 사이트는 CR-089 PR 2에서 고쳤고 소비자 안내와 검증이 남았다 |
| 결정 | 사용자 결정(2026-12-15): 두 가지 모두. README 안내, JOB-CI-006에 Vite 8 소비자. fixture는 README 설정을 그대로 쓴다 |
| 설계 | ① `packages/css/README.md`에 "Keep `:dir()` when your build uses Lightning CSS" 절: 원인, `vite.config.ts` 예시(`css.lightningcss.exclude: Features.DirSelector`, `lightningcss` devDependency), 다른 Lightning CSS 파이프라인도 같은 `exclude`가 필요하다는 안내. 코드 블록 앞에 `<!-- consumer-fixture: vite8 … -->` 표지 ② `scripts/check-consumer.mjs`: `readmeFixture('vite8')`가 그 표지 다음 `ts` 블록을 읽어 vite8 소비자의 `vite.config.ts`로 쓴다. 안내와 검사가 어긋날 수 없다 ③ vite8 소비자(Vite 8.4.0, React 19.2.8, `lightningcss` 1.33.0)를 더한다 ④ 모든 소비자의 브라우저 검사에 `rtlMirroring`: `dir="ltr"`·`dir="rtl"` `.cdt-switch`의 `--cdt-switch-thumb-travel`이 부호만 다른지 본다 |
| 경계 | 스타일시트·컴포넌트 변경 없음. README가 패키지에 들어가 css `patch` changeset을 둔다 |
| 검증 (로컬) | 원장 CR-094 절 |
| CI · 종료 | PR #130 CI 6잡 통과. consumers 잡(run 49467020531) 로그: Node v20.20.2, vite18·vite19·next19·vite8 모두 통과(`rtlMirroring` 포함). 병합 `fc41dab` 뒤 main CI #382, Release #183, Deploy Docs #131 통과. DEV-072와 함께 closed |

## CR-095 보안 권고 정리: semver (2026-12-16)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 근거 | 2026-12-16 점검에서 `pnpm audit`가 moderate 1건을 보고했다: `semver` >=7.0.0 <7.8.6, GHSA-rfgr-cjwv-66j6(범위 파싱 ReDoS). 경로는 `@changesets/cli` 2.31.0(apply-release-plan, config, get-dependents-graph)과 `@microsoft/api-extractor` 등 개발 도구이고, 발행 패키지는 쓰지 않는다. 릴리스 audit 게이트(`--audit-level high`)는 막지 않지만 low 이상 0건 상태를 유지한다 |
| 설계 | `pnpm.overrides`에 `semver@>=7.0.0 <7.8.6` → 7.8.6(같은 7.x patch, `engines` `>=10`)을 더한다. 7.7.4·7.8.5 경로가 모두 7.8.6이 된다 |
| 경계 | 발행 패키지 변경 없음. 1.0 실사용 기간에 영향 없다 |
| 검증 (로컬) | 원장 CR-095 절 |
| CI · 종료 | PR #133 CI 6잡 통과. 병합 `131784d` 뒤 main CI #391, Release #186, Deploy Docs #134 통과. closed |

## CR-096 RadioGroup 키보드 시험 경쟁 상태 (2026-12-16)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 근거 | main CI #394(`2b7e1db`, #134 병합)의 verify(node 24)에서 `FR-A11Y-002 AC-1, AC-2, AC-5: RadioGroup has a complete keyboard path`가 `expected '30' to contain '90'`로 실패했다. 같은 트리가 PR #134 CI(node 22·24)와 같은 run의 node 22에서는 통과했다. 원인(소스 확인): `@radix-ui/react-roving-focus`는 화살표 keydown 처리에서 `setTimeout(() => focusFirst(candidates))`로 포커스를 옮기고, `@radix-ui/react-radio-group`은 document keydown/keyup으로 화살표가 눌려 있는지 기록해 그 상태에서 포커스가 들어올 때만 radio를 클릭한다. 시험의 `userEvent.keyboard("{ArrowDown}")`가 keyup을 그 타이머보다 먼저 보내면 선택이 일어나지 않는다. 사람의 키 입력은 타이머보다 훨씬 길어 제품 결함이 아니다 |
| 재현 (로컬) | 부하 4개와 함께 원래 시험 15회는 모두 통과해 그대로는 재현하지 못했다. 임시 시험에서 0ms 타이머를 50ms로 늦추자 원래 단계(누르고 바로 떼기)가 CI와 같은 `expected '30' to contain '90'`로 실패했고, 새 단계(누른 채 값 변화를 기다린 뒤 떼기)는 통과했다 |
| 설계 | 키보드 시나리오 단계에 선택 필드 `release`를 더한다. RadioGroup 단계는 `keys: "{ArrowDown>}"`, `release: "{/ArrowDown}"`이다. 시험 harness는 확인(`waitFor`)이 끝난 뒤, 실패해도 `finally`에서 `release`를 보내 키가 눌린 채 남지 않게 한다 |
| 경계 | 발행 코드 변경 없음. 시험 파일이 `packages/react` 안에 있어 react `patch` changeset을 둔다(DEV-069 규칙). 그 patch는 1.0까지 열어 둔 Version packages PR #113에 합쳐진다 |
| 검증 (로컬) | 원장 CR-096 절 |
| CI · 종료 | PR #135 CI 6잡 통과(verify node 22·24 포함). 병합 `0bed6fe` 뒤 main CI #397, Release #188, Deploy Docs #136 통과. closed (2026-12-17 문서 정리 PR에서 기록) |
| 후속 | 커밋 `b592204`가 임시 재현 시험(`zz-rg-probe.browser.test.tsx`)의 Vitest 실패 스크린숏 2장을 함께 넣었다. 시험 파일 자체는 커밋 전에 지웠지만 `packages/react/.vitest/`가 무시 목록에 없었다. 발행 파일(`files: dist`)에는 들어가지 않는다. CR-097에서 지운다 |

## CR-097 Vitest 산출물 정리와 `.vitest/` 무시 (2026-12-17)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | correction / closed |
| 근거 | 사용자 지시(2026-12-17). CR-096 커밋 `b592204`가 `packages/react/.vitest/attachments/df48385f419206987be6e4d2313bddd0c4f2c027.png`와 `packages/react/.vitest/attachments/failure-screenshots/zz-rg-probe.browser.test.tsx/chromium-old-step---ArrowDown--press-and-release-with-a-late-focus-move.png`(각 8,814바이트)를 넣었다. 둘 다 CR-096 재현용 임시 시험의 실패 스크린숏이다. Vitest 5는 프로젝트 루트의 `.vitest`를 산출물 디렉터리 기본값으로 쓰는데(`vitest/dist/chunks/plugin.d.*.d.ts`의 `@default '.vitest'`), 루트 `.gitignore`에는 `test-results/`만 있고 `.vitest/`가 없었다 |
| 설계 | PNG 2장을 `git rm`으로 지운다. 루트 `.gitignore`의 빌드 산출물 묶음에 `.vitest/`를 더해 모든 패키지의 Vitest 산출물을 무시한다 |
| 경계 | 발행 파일 변경 없음(`packages/react` `files`는 `dist`, `README.md`, `LICENSE`). 지운 파일이 `packages/react` 안에 있어 PR CI의 `changeset status` 게이트가 changeset을 요구하므로 react `patch` changeset을 둔다(DEV-069 규칙, CR-096과 같은 방식). 그 patch는 1.0까지 열어 둔 Version packages PR #113에 합쳐진다. 1.0 실사용 기간에 영향 없다 |
| 검증 (로컬) | 원장 CR-097 절 |
| CI · 종료 | PR #136 CI 6잡 통과(head `ae99085`). 병합 `4a3fe1d` 뒤 main CI #400, Release #189, Deploy Docs #137 통과. closed (2026-12-17 AC-5 판정 PR에서 기록) |

## CR-098 FR-DX-006 AC-5 판정 기록 (2026-12-17)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | 소비자 검증 (기록) / closed |
| 근거 | AC-5는 agent-ai-platform이 1.0 후보를 main에서 4주 이상 쓰고, Conductor 클래스·값을 덮는 로컬 재정의가 0건이거나 남은 각 항목이 앱 고유로 판정돼 있기를 요구한다(OD-005). 후보 0.21.0의 기간은 2026-11-19 ~ 2026-12-17이다(원장 §5.2). 사용자가 기간 종료 뒤 판정 기록을 지시했다 |
| 재수집 (2026-12-17) | 원장 CR-098 절. agent-ai-platform main `c323530`(PR #28, 2026-11-19)에서 바뀐 것이 없다. `packages/web`은 세 패키지 0.21.0을 쓰고, `.cdt-*` 선택자를 가진 규칙은 `app.css`의 `.cdt-btn` 배치 규칙뿐이다. 원장 §5.2의 7규칙과 같은 선택자·선언이다 |
| 판정 | **충족.** 4주를 채웠고, 남은 재정의는 모두 §5.2에서 앱 고유로 판정된 항목이다. 새 재정의는 없다 |
| 한계 | 기간 중 agent-ai-platform에는 커밋·이슈·PR이 없었고, 이 저장소에도 이슈가 없었다. 이 판정은 "새 재정의나 결함 보고가 생기지 않았다"는 뜻이며, 기간 중 앱이 새 화면이나 기능으로 Conductor를 더 넓게 써 봤다는 뜻은 아니다 |
| 경계 | 문서만 바꾼다. 1.0 발행(AC-7 `fixed` 전환, Version packages #113, CR-092 publish Node 확인)은 사용자 지시로만 한다 |
| 검증 (로컬) | 원장 CR-098 절 |
| CI · 종료 | PR #137 CI 6잡 통과(head `2f89399`). 병합 `0ba51d2` 뒤 main CI #403, Release #190, Deploy Docs #138 통과. closed (2026-12-18 1.0 발행 PR에서 기록) |

## CR-099 1.0.0 발행 PR (2026-12-18)

| 항목 | 기록 |
| --- | --- |
| 유형 / 상태 | implementation (발행 준비) / closed |
| 근거 | 1.0 준비도 표에서 AC-5가 충족되었다(CR-098). 사용자가 발행 PR 초안을 지시했다("발행 PR 초안 요청"). 병합과 npm 발행은 따로 확인받는다 |
| 설계 | 인프라 운영 §6 8항 그대로다. ① `fixed: [[tokens, css, react]]`, `linked: []`(FR-DX-006 AC-7). ② major changeset **conductor-1-0-0**은 §6 8항 초안이고, 초안(2026-11-23) 뒤에 들어온 소비자 관련 변경인 CR-094의 Lightning CSS `:dir()` 안내를 `Migration:` 절에 한 줄 더한다. 나머지 대기 changeset(내부 시험·Vitest 5·폐기 경고 장치·`.vitest` 정리)은 발행 파일을 바꾸지 않는다. ③ **.changeset/README.md**의 `linked` 설명을 `fixed`로, 마이그레이션 노트 형식을 `Migration:` 줄로 고친다 |
| 발행 경로 | 이 PR 병합은 발행이 아니다. 병합하면 release `version` 잡이 Version packages PR #113을 세 패키지 1.0.0으로 갱신한다. 그 PR 병합 뒤 maintainer가 Release 워크플로를 수동 실행해야 `publish` 잡이 돈다(§6 2 ~ 6). 각 단계는 사용자 지시로만 한다 |
| 경계 | 발행 파일 변경 없음. 지금 main의 `npm pack` 결과는 npm 0.21.0 tarball과 `dist`가 같고, css README와 `package.json`(workspace 표기·필드 순서·개발 의존성·scripts)만 다르다 |
| 검증 (로컬) | 원장 CR-099 절 |
| CI · 종료 | PR #138 CI 6잡 통과(head `a56996d`), 병합 `2014d85`(사용자 지시 2026-12-18). main CI #406, Release #191(version 잡이 Version packages #113을 세 패키지 1.0.0으로 갱신), Deploy Docs #139 통과. #113 병합 `3bdc96c`(사용자 지시) 뒤 main CI #408, Release #192(version, publish skipped), Deploy Docs #140 통과. 이어 Release #193(workflow_dispatch, run 50223013712, main `3bdc96c`, 2026-12-18T04:13Z) 성공(사용자 지시) |
| 발행 확인 | npm `latest`: tokens·css·react 1.0.0, 세 버전 모두 SLSA provenance(`https://slsa.dev/provenance/v1`) attestation. annotated 태그 `@conductor-by-89soone/{tokens,css,react}@1.0.0`이 `3bdc96c`를 가리키고 origin에 있다. 받은 tarball은 0.21.0과 `dist`·`types`가 같고 `package.json`(버전, 내부 의존성 1.0.0, scripts)과 css `README.md`만 다르다. 레지스트리 메타데이터는 게시 뒤 2 ~ 3분, css tarball은 약 7분 뒤 보였다. closed. FR-DX-006 검증됨, CR-092 closed |

