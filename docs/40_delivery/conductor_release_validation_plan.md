# Conductor Design System 릴리스 검증 계획

> 상태: review | 버전: v0.35 | 갱신일: 2026-12-18

## 1. 목적과 범위

이 문서는 `srs_final.md` §9에 승인된 FR 49개(FR-TOK-001~009, FR-THM-001~005, FR-CSS-001~005, FR-CMP-001~009, FR-DOC-001~007, FR-A11Y-001~005, FR-DX-001~005, FR-QA-001~004)와 §12 NFR-001~005를 검증 가능한 게이트로 변환한다. 이 문서는 새로운 요구사항을 추가하지 않는다.

Conductor Design System은 `@conductor-by-89soone/tokens`, `@conductor-by-89soone/css`, `@conductor-by-89soone/react` 3개 npm 패키지와 1개 정적 문서 사이트로 구성된다. 서버 런타임, 데이터베이스, 인증 서버가 존재하지 않는다. 따라서 검증 대상은 빌드 산출물, 패키지 공개 계약, 문서 사이트 정적 빌드, 릴리스 파이프라인(npm publish + 정적 사이트 배포)으로 한정된다.

## 2. 검증 계층

| 계층 | 대상 FR/NFR | 실행 명령 | 통과 기준 | 실행 시점 | 담당 |
| --- | --- | --- | --- | --- | --- |
| 단위 (Vitest + Testing Library) | FR-CMP-001~009, FR-DX-004, FR-QA-002 | `pnpm test` | 공개 진입점에 export된 컴포넌트 전수에 테스트 파일이 존재한다. FR-CMP-001 공유 계약 스위트(ref 전달, className 병합, data-*/aria-* 통과, 네이티브 props 확장)가 전 컴포넌트에서 통과한다. 종료 코드 0 | local, PR | Coding Agent |
| 계약 (토큰 키 대칭, 공개 API 추출) | FR-TOK-001~009, FR-THM-001~002, FR-QA-001, FR-DX-002, FR-DX-003 | `pnpm lint:tokens`, `pnpm build`, `pnpm test`, `pnpm api:report` | 색상/px/z-index 리터럴 0건, primitive→semantic→component 역참조 0건, 순환 참조 0건, 다크·라이트 semantic 토큰 키 집합의 대칭 차집합 0개, 산출된 `.d.ts`의 `any` 0건 | PR | Coding Agent |
| 통합 (빌드 파이프라인 end-to-end) | FR-DX-001, FR-TOK-003, JOB-BUILD-001~004 | `pnpm install && pnpm build` | `tokens → css → react → docs` 순서로 완주하고 각 단계가 선행 패키지의 산출물을 소비한다(소스 상대경로 참조 0건). 역방향 의존 발견 시 종료 코드 1. 전체 소요 3분 이하(4코어) | PR, main | Coding Agent |
| e2e (문서 사이트 Playwright) | FR-DOC-001~007, FR-THM-003, JOB-CI-005 | `pnpm test:e2e` (CR-072: CI 잡 `docs e2e`가 PR·main에서 실행. 그 전에는 실행하는 잡이 없었다 — DEV-048, DEV-063) | 문서 사이트가 `@conductor-by-89soone/react`·`@conductor-by-89soone/css`를 소비자로 설치해 사용한다(소스 상대경로 import 0건). Foundations 5개 화면 값이 `tokens.json`에서 생성되고 하드코딩 토큰 값이 0건이다. 공개 컴포넌트 중 카탈로그 화면이 없는 항목이 0건이다. 테마 토글 후 새로고침해도 선택이 유지된다 | PR, main | Coding Agent |
| 접근성 (axe-core, 수동 키보드) | FR-A11Y-001~005, FR-QA-003, JOB-CI-002 | `pnpm test:a11y` + 수동 키보드 점검(Tab 순서, Escape 이탈 경로, 포커스 복귀) | axe-core serious 이상 위반 0건(공개 컴포넌트 전수 × 테마 2종). 포커스 링이 두 테마 모두에서 배경 대비 3:1 이상이다. 키보드로 도달 가능한 대화형 요소 비율 100%. 강제 색 모드에서 포커스 외곽선과 상태 표시가 사라지는 컴포넌트 0건(CR-071: `bundle.test.ts` 선언 검사, 강제 색 기준 이미지 9장, 계산값 판정 `apps/docs/e2e/forced-colors.spec.ts` — 마지막은 CR-072부터 JOB-CI-005가 PR마다 실행) | PR, main | Accessibility Reviewer |
| 성능 (번들 크기, Lighthouse CI) | NFR-001, FR-DX-003 AC-3, JOB-CI-004 | `pnpm size` + Lighthouse CI | `Button` 단독 import gzip 4KB 이하(React 제외). `@conductor-by-89soone/css` 전체 gzip 20KB 이하. 문서 사이트 LCP p75 2.5초 이하(로컬 프로덕션 빌드, Fast 3G 스로틀, 배포와 같은 gzip 전송 — CR-070). 테마 전환 후 재페인트 완료 100ms 이하 | PR(번들 크기), release(Lighthouse) | System Maintainer |
| 시각 회귀 | FR-QA-004, JOB-CI-003 | `pnpm test:visual` (`--update`는 기준 이미지 갱신 전용 명령으로만 허용) | 공개 컴포넌트 전부 × 테마 2종과 오버레이 열린 상태 11개 × 2, 상태 컴포넌트 9개의 강제 색 렌더를 비교하고(CR-068·CR-071) 픽셀 차이 1% 초과 시 실패, 차이 이미지를 아티팩트로 남긴다 | PR (REL-004 이후 매 PR) | QA |
| 보안 (pnpm audit, 시크릿 스캔) | NFR-002 | `pnpm audit --audit-level high` + 시크릿 스캐너 CI 잡 | 의존성 취약점 severity high 이상 0건. 산출물에 포함된 비밀값 0건. npm 배포 인증이 OIDC 기반이며 장기 토큰을 사용하지 않는다 | 시크릿 스캔: PR. audit·OIDC 검사: release | System Maintainer |
| 호환성 (React 18·19, 소비자 Node 20, 브라우저 엔진) | NFR-005 | verify 매트릭스(Node 22·24), consumers 잡 JOB-CI-006(React 18·19·Next·Vite 8 tarball 소비자와 토큰 CLI를 Node 20에서, RTL 미러링 포함, CR-088·CR-094), cross-browser 잡 JOB-CI-007(Firefox·WebKit) (CR-075 WP-042) | 매트릭스 전 조합에서 build·test, 세 소비자의 설치·typecheck·빌드·브라우저 구동, 두 엔진의 스모크 시험이 통과한다 | PR | Coding Agent |
| 운영 (릴리스 리허설, 롤백 리허설) | NFR-004, JOB-REL-001 | §4 롤아웃 절차 리허설 + §5 롤백 절차 리허설 | 릴리스 리허설이 실행 순서대로 완주한다. 롤백 리허설이 10분 이내에 완료된다. 순환 패키지 의존 0건. 파괴 변경 릴리스의 마이그레이션 노트 동반률 100% | release | System Maintainer |

## 3. REL 게이트 체크리스트

각 REL의 게이트는 그 슬라이스에서 실제로 검증 가능한 항목만 포함한다. 선행 REL의 게이트를 다시 나열하지 않는다.

### REL-001 토큰 기반과 빌드 파이프라인

- [x] `pnpm lint:tokens` 위반 0건(FR-TOK-001)
- [x] primitive→semantic→component 참조 방향 검사 통과, 역방향 참조 발견 시 종료 코드 1(FR-TOK-002)
- [x] 순환 참조·미해결 참조 검사 통과, 순환 경로가 `a → b → c → a` 형태로 출력됨을 확인(FR-TOK-003)
- [x] `tokens.css`의 모든 커스텀 프로퍼티가 `--cdt-` 접두사를 가짐(FR-TOK-004)
- [x] 상태 7종·심각도 4종·미터 3종 = 14개 키가 다크·라이트 두 테마에 모두 존재(FR-TOK-005)
- [x] `@conductor-by-89soone/tokens`의 `.d.ts`에 `any` 타입 0건(FR-TOK-006 AC-4)
- [x] `font.size` 7단계 존재, `packages/css`·`packages/react`에 `font-size` px 리터럴 0건(FR-TOK-007)
- [x] `z` 6단계 존재, `z-index` 숫자 리터럴 0건(FR-TOK-008)
- [x] `breakpoint` 3단계 존재, 산출 CSS의 `@media` 조건에 리터럴 px 사용 확인(FR-TOK-009)
- [x] `pnpm install && pnpm build`가 tokens 단계까지 3분 이내에 완주(NFR-001, FR-DX-001 AC-3)
- [x] OD-001이 해소되어 있음을 확인한다. 해소되지 않은 상태에서는 이 게이트를 개시하지 않는다(§8 참조)

### REL-002 스타일 레이어·라이트 테마·컴포넌트 라이브러리

- [x] 다크 팔레트가 `agent-ai-platform`의 `tokens.css` 값과 1:1로 재현되고, 별칭 2개가 토큰 참조로 표현됨(FR-THM-001)
- [x] 다크·라이트 semantic 토큰 키 집합의 대칭 차집합 0개(FR-THM-002 AC-1, NFR-003)
- [x] `data-cdt-theme` 우선순위 규칙(속성 우선, 없으면 `prefers-color-scheme`, 값 이상 시 다크) 동작 확인(FR-THM-003)
- [x] `pnpm check:contrast` 미달 쌍 0건, 본문 4.5:1·대형/비텍스트 3:1(FR-THM-004, NFR-003)
- [x] FR-THM-005 교정 값 적용 확인: `focusRing`이 `surface.base` 위 3.93·`surface.raised` 위 3.56, 신규 `border.control`이 `surface.raised` 위 3.23(FR-THM-005 AC-1, AC-2)
- [x] `text.faint`를 `surface.elevated` 위에 쓴 코드가 `pnpm lint:tokens`를 실패시킴(FR-THM-005 AC-3)
- [x] `border.subtle`/`default`/`strong`이 `decorative`로 분류됨(FR-THM-005 AC-4)
- [x] `status.queued`가 `nonText`로 분류되고 통과(FR-THM-005 AC-5), `status.neutralEnd`도 `nonText`로 CP-042에서 다크 6.61:1 · 라이트 8.58:1로 통과(FR-THM-005 AC-6, CR-035가 CR-006의 검사 제외를 폐기)
- [x] 산출물의 모든 규칙이 `cdt.reset/base/layout/component/utility` 5개 레이어 중 하나에 속하고 `!important` 0건(FR-CSS-001)
- [x] 리셋·포커스 표시·원격 폰트 참조 0건 확인(FR-CSS-002)
- [x] 레이아웃 프리미티브 클래스(`cdt-app-shell` 등) 존재, 색상 속성 선언 0건(FR-CSS-003)
- [x] 모든 클래스 셀렉터가 `cdt-` 접두사, 구조 셀렉터(`>`, `+`, `:nth-child`) 의존 0건(FR-CSS-004)
- [x] `prefers-reduced-motion: reduce`에서 전환·애니메이션 지속 시간 계산값 0s(FR-CSS-005)
- [x] 8개 컴포넌트군(액션·표면·상태표시·데이터표시·오버레이·폼·피드백, 셸은 OD-004 조건부) 각각의 AC 전수 통과(FR-CMP-002~008)
- [x] `pnpm test` 종료 코드 0(FR-QA-002)

### REL-003 문서 사이트·접근성 검사

- [x] 문서 사이트가 소스 상대경로 import 0건으로 `@conductor-by-89soone/react`·`@conductor-by-89soone/css`를 소비(FR-DOC-001)
- [x] Foundations 5개 화면이 `tokens.json`에서 생성되고 하드코딩 값 0건(FR-DOC-002)
- [x] 컴포넌트 카탈로그가 실제 DOM 렌더 프리뷰를 제공하고, export되었으나 화면이 없는 컴포넌트 0건(FR-DOC-003)
- [x] 토큰 참조 화면이 대비율 수치와 판정을 표시(FR-DOC-004)
- [x] 테마 토글이 새로고침 후 유지되고 최초 페인트 깜빡임이 없음(FR-DOC-005)
- [x] 문서 사이트 LCP p75 2.5초 이하(NFR-001) — Fast 3G 최근 7회 p75 1,917ms (CR-017). CR-070부터 gzip 전송으로 잰다(로컬 p75 1,805ms, 압축 없이 2,663ms)
- [x] `pnpm test:a11y`에서 axe-core serious 이상 위반 0건, 다크·라이트 두 테마 모두 검사(FR-QA-003, FR-A11Y-005)
- [x] 포커스 링이 두 테마 모두에서 배경 대비 3:1 이상(FR-A11Y-001)
- [x] 강제 색 모드에서 모든 공개 컴포넌트의 포커스 외곽선과 상태 표시가 보임(FR-A11Y-001 AC-5, FR-A11Y-003 AC-5, CR-071)
- [x] RTL 문서에서 Radix 루트 방향·화살표 이동·이동 미러링·코드 LTR 고정이 시험으로 확인됨(FR-CSS-006, CR-074)
- [x] 컴포넌트 전수에 대한 키보드 경로 테스트 통과(FR-A11Y-002)
- [x] 그레이스케일 렌더 스냅샷에서 공개 30개 컴포넌트와 상태 7종·심각도 4종 구분이 유지됨(FR-A11Y-003)
- [x] OD-002 결정에 따라 시각 회귀 검사를 REL-004로 이월했다(CR-005, §8)
- [x] OD-004 결정에 따라 셸 컴포넌트군을 `@conductor-by-89soone/react`에 포함했다(CR-005)

### REL-004 릴리스 자동화·시각 회귀

- [x] 릴리스 실행 시 semver 버전 부여 및 변경 이력 생성, 파괴 변경 릴리스에 마이그레이션 노트 포함(FR-DX-005) — version PR #2가 세 패키지를 0.1.0으로 올리고 **CHANGELOG.md**에 Refs를 생성했으며, main CI run 29567731136 통과
- [x] OD-002의 REL-004 이월에 따라 `pnpm test:visual`에서 12개 컴포넌트 × 2테마 = 24 스냅샷 비교, 픽셀 차이 1% 이하(FR-QA-004) — 3회 연속 diff 0건
- [x] FR-QA-004가 `deferred`로 표시되어 REL-001~REL-003 게이트에서는 생략됐고, REL-004의 JOB-CI-003으로 활성화됐음을 원장에 기록
- [x] `Button` 단독 gzip 4KB 이하, `@conductor-by-89soone/css` gzip 20KB 이하(NFR-001, JOB-CI-004)
- [x] `pnpm audit --audit-level high` 취약점 0건(NFR-002) — 실측 high 이상 0건(2026-07-13). 2026-10-09부터 패치 없는 `braces` 권고 1건(GHSA-vfj7-8cjw-p6xm)을 `pnpm.auditConfig.ignoreGhsas`로 제외한다(CR-044, DEV-049 — 런타임 트리 high 0, 패치가 나오면 해제). 2026-11-25 제외 없이도 `pnpm audit --audit-level high`가 0건이라 제외를 지웠다(CR-086, DEV-049 closed)
- [x] npm 배포 인증이 OIDC 기반이며 장기 토큰을 사용하지 않음(NFR-002, JOB-REL-001) — public org `conductor-by-89soone`의 0.0.0 bootstrap 3종과 패키지별 Trusted Publisher 등록 후 Release run 29569125471이 OIDC로 0.1.0 3종을 게시. 세 버전 모두 SLSA provenance v1 attestation을 노출하고 저장소에 `NPM_TOKEN` 참조 0건
- [x] 롤백 리허설이 10분 이내에 완료된 기록 존재(NFR-004) — npm 3종을 실제로 deprecate하고 `latest: 0.1.0 → 0.0.0`으로 전환한 9단계가 323.8초에 완료됐으며, 레지스트리 원문 검증 후 deprecation 해제와 `latest=0.1.0` 복구 완료. Pages는 직전 정상 커밋 재배포 run 29568304495(214초)와 main 복원 run 29568605076(203초) 모두 성공

## 4. 롤아웃 절차

0. 최초 게시 전에 저장소를 public으로 전환하고, npm org `conductor-by-89soone`의 namespace bootstrap과 패키지별 Trusted Publisher 등록을 완료한다. 이미 세 패키지가 존재하면 이 단계는 반복하지 않는다.
1. changeset이 포함된 변경 PR을 병합하고 version PR이 semver와 **CHANGELOG.md**를 갱신하게 한다. version PR 병합을 정식 릴리스의 수동 승인으로 취급한다.
2. Release 워크플로를 `workflow_dispatch`로 실행한다. 잡은 `pnpm build`로 `tokens → css → react → docs` 순서의 산출물을 새로 만들고, audit·secret·API 게이트를 지난 뒤 **게시 전 태그 게이트**(`check:release-tags -- --snapshot <file>`)를 통과해야 `pnpm changeset publish`를 OIDC/provenance와 함께 실행한다. 그 게이트는 레지스트리 상태를 기록하면서, 이번 실행이 게시할 패키지에 이미 있는 태그가 **가벼운 태그이거나 릴리스 HEAD가 아니면** 게시 전에 실패시킨다(CR-039, CR-040).
3. **세 패키지 전부**에 대해 annotated git tag가 존재하고 릴리스 HEAD의 조상이며 로컬과 원격의 tag object가 같은지 확인하고, npm 버전에 SLSA provenance v1 attestation이 연결됐는지 확인한다(CR-025, CR-038). `--published-before` 스냅숏이 면제하는 것은 **"태그 대상이 릴리스 HEAD와 같아야 한다"는 요구 하나뿐이다** — 이번 실행이 게시하지 않은 패키지의 태그는 이전 릴리스 커밋을 가리키는 것이 옳기 때문이다. 존재·종류·도달성·원격 일치는 그 패키지에도 그대로 적용된다.
4. 별도 소비자 프로젝트가 npm 레지스트리 버전을 설치해 SCN-001 기본 흐름을 스모크한다: 설치 → `@conductor-by-89soone/css` import → `data-cdt-theme` 지정 → `Button` 렌더 → `tsc --noEmit`.
5. 문서 사이트 정적 빌드 산출물을 GitHub Pages에 배포하고 HTTP 200, 현재 패키지 scope, 외부 요청 0건을 확인한다.
6. `FR-DX-005`에 따라 생성된 변경 이력에 릴리스 버전과 관련 FR/WP ID가 기재되어 있는지 확인한다.

## 5. 롤백 절차

목표 소요 시간은 10분 이내다(NFR-004, 5.3 보안/운영 제약 3). 절차:

1. 문제가 발견된 패키지에 `npm deprecate @conductor-by-89soone/<패키지>@<버전> "<사유>"`를 실행한다.
2. 의존 방향(`tokens → css → react`)의 역순인 `react → css → tokens` 순서로, 영향을 받은 패키지에 한해 `npm dist-tag add @conductor-by-89soone/<패키지>@<이전 버전> latest`를 실행해 직전 안정 버전으로 `latest` 태그를 되돌린다.
3. 문서 사이트를 직전 정적 빌드 아티팩트로 재배포한다.
4. 롤백된 버전에 대해 §4 3단계의 스모크 테스트를 재실행해 SCN-001 기본 흐름이 정상 동작함을 확인한다.
5. 1단계 시작부터 4단계 완료까지 소요 시간을 기록하고 10분을 초과하면 System Maintainer가 원인을 조사한다.
6. 롤백 사유와 후속 조치를 CR로 등록한다(`change_control.md`).

## 6. 모니터링 신호

- 빌드 성공률: JOB-BUILD-001~004 각 CI 실행의 성공/실패 비율을 주 단위로 집계한다. 하락 추세가 관찰되면 System Maintainer가 원인을 조사한다.
- CI 소요 시간: 전체 CI 파이프라인 소요 시간을 매 실행마다 기록하고 NFR-004의 10분 기준과 비교한다. 기준 초과가 3회 연속 발생하면 System Maintainer가 잡 병렬화 여부를 검토한다.
- 시각 회귀 flake 비율: 동일 커밋에 대해 `pnpm test:visual`을 2회 이상 재실행했을 때 결과가 달라지는 비율을 기록한다. flake가 관찰되면 QA에 보고하고 OD-002 재검토 근거로 사용한다.

## 7. 승인(Signoff) 표

| 게이트 | 담당 역할 | 승인 기준 |
| --- | --- | --- |
| 요구사항·범위 검증 | Product | 해당 REL 슬라이스가 승인된 FR·NFR 범위를 벗어나지 않음을 확인 |
| 토큰·빌드 계약 게이트 | System Maintainer | §2 계약·통합 계층 통과, `pnpm build` 3분 이하 |
| 컴포넌트 구현 게이트 | Coding Agent | §2 단위 계층 통과, 해당 WP의 DoD 누적 결과 확인 |
| 접근성 게이트 | Accessibility Reviewer | §2 접근성 계층 통과, OD-001 해소 확인 |
| 시각 회귀·성능 게이트 | QA | §2 성능 계층 통과, §8 조건에 따른 시각 회귀 처리 확인 |
| 보안·운영 게이트 | System Maintainer | §2 보안·운영 계층 통과, 롤백 리허설 완료 기록 확인 |

## 8. 조건부 게이트

| 조건 | 대상 게이트/잡 | 조건이 해소되지 않은 경우 | 조건이 해소된 경우 | 담당 |
| --- | --- | --- | --- | --- |
| OD-001 (2026-07-10 종결, CR-005) | REL-001, FR-THM-004, FR-THM-005, FR-A11Y-004 | 차단 해제. "최소 수정" 정책이 확정되어 `contrast-pairs.ts`의 명세가 `srs_final.md` §12.1로 존재한다 | 없음. REL-001 착수 가능 | Accessibility Reviewer |
| OD-002 (2026-07-10 종결, CR-005) | FR-QA-004, WP-026 | 시각 회귀는 v1 릴리스 게이트가 아니다. `JOB-CI-003`은 REL-004에서만 실행된다 | REL-001~REL-003의 릴리스 게이트에서 시각 회귀 항목을 제외하고 수동 시각 확인으로 대체한다 | QA |
| OD-003 (open, 비차단) | 없음 (F-CMP-010에 FR 미부여) | 릴리스 게이트에 영향 없음 | REL-003 종료 시점에 Product가 결정한다 | Product |
| OD-004 (2026-07-10 종결, CR-005) | FR-CMP-009, WP-023 | 셸 컴포넌트군이 `@conductor-by-89soone/react`에 포함된다. REL-003 릴리스 게이트에 셸 검증 항목이 포함된다 | 없음. WP-023 실행 | System Maintainer |
| OD-002: 시각 회귀 검사의 v1 포함 여부 | JOB-CI-003, FR-QA-004(Should) | REL-003 착수 시점까지 CI 러너에서 렌더가 결정론적으로 재현됨을 확인하지 못하면 JOB-CI-003을 REL-004로 이월하고 FR-QA-004 상태를 `deferred`로 표시한다. v1은 수동 시각 확인으로 대체한다 | 렌더가 결정론적으로 재현되면 REL-003 게이트에 JOB-CI-003을 포함하고 §3 REL-004 체크리스트의 시각 회귀 항목을 실행한다 | QA |

## CR-041 검증 게이트

build 후 typecheck; test/lint/lint:deps/lint:tokens/check:contrast/test:a11y/test:visual/size/check:api/check:changesets/check:secrets를 실제 root script 계약으로 실행한다. Button gzip 4KB·CSS gzip20KB 상한을 유지한다. tarball 3패키지 일관 설치 후 React18/19 Vite와 Next App Router build/hydration/E2E를 따로 기록한다. 세 합성 흐름의 탐색·선택·복귀·관계 해석과 상태/테마/폭 matrix는 단위 검사와 별개다. 정식 handoff baseline 부재와 미실행 환경 게이트를 통과로 바꾸지 않는다.

## 1.0 준비도 (CR-075, FR-DX-006)

1.0.0은 아래 표가 모두 `충족`이 된 뒤 사용자 지시로만 발행한다(REL-005). OD-005 ~ OD-008은 2026-10-24 CR-076으로 닫혔다. 2026-10-25 측정이다(CR-077, WP-043 착수).

**1.0 후보 버전.** CR-077을 담은 다음 릴리스(css·react 0.18.0, tokens 0.14.0)를 1.0 후보로 둔다. AC-5의 4주는 agent-ai-platform main이 그 버전을 쓰기 시작한 날부터 센다. 운영 가정: 4주 안에 기존 공개 표면이나 기존 컴포넌트의 시각을 바꾸는 minor가 나오면 그 버전이 새 후보가 되고 4주를 다시 센다. 공개 표면 기준(**public-surface.txt**)과 기존 시각 기준 이미지를 바꾸지 않는 patch는 기간을 끊지 않는다. 새 컴포넌트만 더하는 minor(`check:api` 차이가 `+`뿐이고 기존 기준 이미지가 그대로)도 기간을 끊지 않는다(2026-10-25 사용자 결정, CR-078). 그런 컴포넌트는 소비자 앱의 실사용 없이 1.0 계약에 들어가며, 근거는 단위·브라우저·시각 시험이다. 같은 결정을 기존 컴포넌트의 선택 prop·선택 인자·새 토큰·새 클래스에도 적용한다(CR-079): `check:api` 차이는 추가와 `layoutRelationNodes`가 선택 인자를 얻은 시그니처 한 줄이고, 기존 기준 이미지는 그대로여야 한다. CI visual regression이 이를 판정하며, 기준 이미지가 하나라도 바뀌면 그 릴리스가 새 후보다.

**새 1.0 후보 (CR-080, 2026-11-18).** 사용자가 기존 시각을 바꾸는 개선(필드 배경 통일, 선택 행 레일, 표 셀 줄바꿈, 관계 그래프 라벨 맞춤)과 의존성 갱신을 지금 넣고 기간을 다시 시작하기로 했다("지금 하고 기간 재시작"). 그래서 CR-080을 담은 릴리스(tokens·css·react 0.21.0, 2026-11-19 발행)가 새 후보다. AC-5의 4주는 agent-ai-platform main이 그 버전을 쓰기 시작한 날부터 센다. 같은 날 사용자가 agent-ai-platform은 이번에 손대지 않기로 했으므로("agent-ai-platform은 그냥 두고"), 그 적용 전까지 4주는 시작되지 않는다. 0.18.0으로 센 2026-10-25 ~ 11-22 기간은 이 후보의 근거가 되지 않는다. agent-ai-platform이 2026-11-19 0.21.0을 main에 병합해(DS-PILOT-25) 새 4주는 2026-11-19 ~ 2026-12-17이다.

| 기준 | 현재 상태 | 판정 | 남은 일 |
| --- | --- | --- | --- |
| AC-1·AC-2 ① `exports` 진입점 | 세 패키지의 entry point 이름은 **public-surface.txt**(`etc/`) 기준과 CI verify의 `pnpm check:api`가 대조한다. 대상 파일이 실제로 배포되는지는 css `exports.test.ts`와 tokens·react `scripts/package-exports.test.mjs`가 본다(WP-041) | 충족 | — |
| AC-1·AC-2 ② React export·props, ③ 토큰 키·`--cdt-*` 이름 | `pnpm check:api`가 CI verify 잡에서 커밋된 리포트(**react.api.md**, **tokens.api.md**, **tokens-breakpoints.api.md**)와 대조한다 | 충족 | — |
| AC-1·AC-2 ④ `cdt-*` 클래스 이름 | `pnpm check:api`가 빌드된 세 스타일시트(index·component·agent)의 클래스 목록을 기준과 대조한다. dist에서 `cdt-badge__dismiss`를 `cdt-badge__close`로 바꾼 변이에서 `SURFACE-DRIFT`로 실패하고 지운 이름(-)과 더한 이름(+)을 보였다(WP-041) | 충족 | — |
| AC-1 ⑤ `data-*`, ⑥ `@layer`, ⑦ CLI | 같은 기준이 스타일시트 선택자의 `data-*` 속성 이름, 레이어 순서 문장, tokens CLI 이름 셋과 그 옵션·위치 인자 8줄(`bin arguments`)을 담는다. 옵션은 각 CLI가 모르는 인자에 출력하는 사용법 줄에서 읽는다. dist에서 `--watch`를 사용법에서 지운 변이에서 `SURFACE-DRIFT`로 실패하고 지운 줄을 `-`로 보였다(CR-077) | 충족 | — |
| AC-3 폐기 절차 | API 계약 §6.4가 절차를 정한다. `@deprecated`가 붙은 공개 API는 0건이다. React 공개 API의 개발 빌드 경고 장치 `warnDeprecated`와, `@deprecated` 소스가 그 장치를 부르는지 보는 시험이 있다(CR-082). 부르는 곳이 없어 발행 dist에는 들어가지 않는다 | 충족 (React 공개 API) | 토큰 JS 키 경고·문서 사이트 표식은 첫 폐기 때 |
| AC-4 CI 잡 | verify(Node 20·22)·docs e2e·visual regression 녹색(PR #88·#90). WP-042가 consumers·cross-browser 잡을 더한다. CR-088부터 verify는 Node 22·24이고 소비자 Node 20은 consumers 잡이 잰다 | 충족 | 1.0 후보 커밋에서 다시 |
| AC-4 NFR-005 매트릭스 | consumers 잡(JOB-CI-006)이 Vite+React 18.3.1, Vite+React 19.2.8, Next 16.3.1+React 19.2.8 소비자를 설치·typecheck·빌드·브라우저 구동한다. cross-browser 잡(JOB-CI-007)이 Firefox·WebKit에서 엔진 스모크 4건씩, 8/8 통과(PR #91 첫 실행). Edge는 Chromium 엔진이다 | 충족 | — |
| AC-4 FR 상태 | 원장 §3 매핑 표의 FR은 FR-DX-006(진행 중)을 빼고 `검증됨`이다. FR-CMP-010 ~ FR-CMP-013을 CR-041 WP 표에서 §3 표로 옮겼다(CR-077). FR-DX-006은 이 표가 모두 충족되고 1.0을 발행할 때 닫힌다 | 충족 (FR-DX-006 제외) | 1.0 후보 커밋에서 다시 |
| AC-4 open DEV | 0건. DEV-072는 CR-094로(2026-12-15), DEV-073은 CR-091로 닫혔다. DEV-065는 WP-042로, DEV-069는 CR-082로, DEV-071은 CR-084로, DEV-070은 CR-085로, DEV-049는 CR-086으로 닫혔다. DEV-049는 audit 제외 목록의 `braces` 권고였고, 2026-11-25 제외 없이도 `pnpm audit --audit-level high`가 0건이다 | 충족 | 1.0 후보 커밋에서 다시 |
| AC-5 실사용 검증 | 기준 확정(OD-005). agent-ai-platform이 1.0 후보 0.18.0을 2026-10-25에 main에 병합했다(그 저장소의 DS-PILOT-24, PR #27 `d4e8e04`). 결함 6규칙을 지웠고 남은 재정의는 앱 고유 `.cdt-btn` 배치 7규칙이다(원장 §5.2). 같은 날 15 경로 × 두 테마 비교에서 Thread의 참여자 말풍선 2장 말고는 0.17.0과 같았다. 새 후보 0.21.0을 2026-11-19에 main에 병합했다(DS-PILOT-25, PR #28 `c323530`). 앱 코드·스타일 변경 0, 남은 재정의는 같은 7규칙이고, 15 경로 × 두 테마에서 20장이 같고 10장은 필드 배경 통일만 달랐다. 2026-12-17 기간 종료 뒤 다시 모은 재정의는 같은 앱 고유 7규칙이고 새 재정의는 없다(CR-098, 원장 §5.2). 기간 중 앱 저장소의 커밋·이슈·PR은 없었다 | 충족 (2026-12-17, CR-098) | — |
| AC-6 컴포넌트 범위 | 기준 확정(OD-007)과 보강(CR-078): 공개 컴포넌트 67개 + FR-CMP-017 6종(0.17.0 배포) + FR-CMP-018 ContextMenu·Slider·Tree(WP-045, 0.19.0 배포) + FR-CMP-019 FileUpload(WP-047, CR-080, 0.21.0 배포 — npm 0.21.0 tarball에 `dist/file-upload.d.ts`). OD-007 후보가 모두 들어갔다 | 충족 | — |
| AC-7 버전 정렬 | 기준 확정(OD-008): 1.0.0부터 `fixed`. 지금 발행본은 tokens·css·react 0.21.0(`linked`, 2026-11-19 CR-080 릴리스. CR-079부터 세 패키지가 같은 번호다). 1.0 발행 PR(CR-099)이 `.changeset/config.json`을 `fixed`로 옮기고 세 패키지 major changeset을 더한다. 로컬 `changeset version` 리허설(2026-12-18)에서 세 패키지가 1.0.0이 되었다 | 발행 PR 열림 (CR-099). 1.0.0 발행 확인 때 충족 | 발행 PR 병합, Version packages PR 1.0.0 병합, Release 수동 실행 — 모두 사용자 지시로. WP-043에서 `fixed`로 전환. 절차와 changeset 초안은 인프라 운영 §6 8항. 2026-11-23 리허설에서 세 패키지가 1.0.0으로 함께 올랐다. `fixed`에서는 변경 없는 패키지도 오르므로 FR-DX-005 AC-3을 0.x로 한정했다(CR-082). react 0.21.1 patch의 Version packages PR #113은 사용자 결정으로 1.0까지 열어 둔다(2026-11-24) |
