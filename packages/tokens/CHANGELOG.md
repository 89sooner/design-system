# @conductor-by-89soone/tokens

## 1.0.2

### Patch Changes

- 96ea9cb: Internal only, no change to what you install: the repository builds and type-checks with TypeScript 6.0. The built packages are byte-identical to 1.0.1.

  Refs: CR-089 NFR-002

## 1.0.1

### Patch Changes

- 3576f6b: The build moves to tsup 9. The JavaScript is byte-identical. In the type declaration files, type-only names are now exported in their own statement: `export { Avatar, type AvatarProps };` becomes `export { Avatar }; export type { AvatarProps };`. The exported names and types are the same, so your imports do not change.

  Refs: CR-089 NFR-002

## 1.0.0

### Major Changes

- a56996d: Conductor 1.0: the public contract is stable. Nothing is removed or renamed, so this release ships the same code as the last 0.x release under version 1.0.0.

  Migration:

  - **From 0.21.x:** move all three packages to `1.0.0` together. No code changes.
  - **From an earlier 0.x:** first read each package's CHANGELOG between your version and 0.21.0. Intended visual redesigns shipped as minors in 0.x; the newer ones start with `Visual change:`. Then do the step above.
  - **Keep the three packages on one version.** From 1.0.0 they always share a version number (changesets `fixed`). In 0.x a package without changes kept its old number.
  - **If your build minifies CSS with Lightning CSS** (Vite 8 does by default): keep `:dir()` as the css README section "Keep `:dir()` when your build uses Lightning CSS" shows. Otherwise, for browser targets below Chrome 120, right-to-left mirroring stops following the `dir` attribute. This is a build setting in your app; the stylesheet is the same as 0.21.0.

  What 1.0 promises:

  - **The public contract** (FR-DX-006 AC-1):

    - `exports` entry points
    - React exports and props types
    - token keys and their `--cdt-*` names
    - `cdt-*` class names
    - `data-cdt-theme` and the documented `data-*` attributes
    - `@layer cdt.*` names and order
    - CLI names and options

    Markup without a `cdt-` class, and Radix internals, are not part of it.

  - **Removing or renaming any of these** is a major release with a migration note.
  - **A new value or look under an existing name** is a minor. Its changelog entry starts with `Visual change:`. A bug-fix correction is a patch.
  - **Deprecation:** an API due for removal stays for at least one minor. It carries an `@deprecated` JSDoc tag and warns once in development builds. It is removed in the next major. A deprecated class or custom property is announced in the changelog and kept for the same period.

  Refs: CR-082 CR-099 WP-043 FR-DX-006 FR-DX-005

## 0.21.0

### Minor Changes

- e7436b8: Visual change: one fill for every field, a rail on the selected DataTable row, wrapping table cells and fitted RelationGraph labels; new `FileUpload`; Tree type-ahead (CR-080). This release is the new 1.0 candidate.

  - **Visual:** `input.background` and `input.backgroundFocus` are now `surface.raised` in dark. TextField, TextArea, Select, NumberInput, PromptInput, Switch, Checkbox, RadioGroup, ToggleGroup and FilterChip all paint that one token. In dark, NumberInput, PromptInput and the choice controls get lighter; in light, TextField, TextArea and Select move from `#fcfdfe` to `#fff`.
  - **Visual:** a selected `DataTable` row carries an accent rail at the start of its first cell. In right-to-left documents the rail is on the right.
  - **Visual:** `Table` cells wrap long identifiers (`overflow-wrap: anywhere`) instead of widening the table.
  - **Visual:** `RelationGraph` cuts node labels at 24 columns and edge labels at 20, where wide characters (Hangul, CJK, emoji) count two. The full text stays in the title, the detail panel and the table.
  - **New `FileUpload`:** the browser's own file input sits invisibly over a "Choose files" face, so the role, name, keyboard and system picker are native.
    - Drop zone, plus `accept` / `maxSize` / `maxFiles` checks. Files left out go to `onFilesReject` and are announced in a status line.
    - A list of the chosen files with remove buttons. Removing a file returns focus to the file input.
    - Works with `Field`. Use it controlled (`files`, `onFilesChange`) or uncontrolled (`defaultFiles`).
    - It does not upload anything: send the files yourself.
  - **`Tree` type-ahead:** a letter or digit moves focus to the next visible row starting with it. Keys typed within 500ms build a prefix, and repeating a letter cycles through matches. Selection does not change. IME composition is ignored.
  - **Dependency updates:**
    - Radix primitives move to their 2026-10-12 releases, all together, so their shared modules stay single-version.
    - `@headless-tree/core` 1.8.0 and `react-day-picker` 10.0.2.

  Refs: CR-080 WP-047 FR-CMP-019

## 0.20.0

### Minor Changes

- a150b63: Close the gaps a pull-request investigation screen found (CR-079, FR-CMP-010 AC-7, FR-CMP-011 AC-6, FR-CMP-014 AC-6). Existing props, classes and visuals stay as they are: the public surface report only gains entries, and `layoutRelationNodes` gains an optional second argument.

  - `CommandPalette` no longer runs a command on the Enter that confirms an IME composition (Korean, Japanese, Chinese input). It used to run the highlighted command when the browser reported `isComposing` with key code 13.
  - `Command` takes `description`, a second line such as the item the command acts on, and `disabledReason`, shown in its place while the command is `disabled`. Both are part of the option's accessible name; `filterCommands` does not search them. A command without either renders the same markup as before.
  - `DataTable` takes `fit`: `"scroll"` (default, unchanged) keeps the table's minimum width below the md breakpoint and scrolls inside its frame; `"columns"` drops that minimum for an app that folds low-priority columns into the row on narrow screens.
  - New token `workbench.stickyOffset` (`--cdt-workbench-sticky-offset`, `0px`): the space a sticky app bar takes above the pinned inspector. `AppShell` sets it to `topBar.minHeight`, as before; another app sets it on an ancestor of the workbench instead of overriding the inspector.
  - `RelationEdge.inferred` marks an edge derived from metadata rather than declared. It is labelled `Inferred` (`RelationGraphLabels.inferred`), drawn dash-dot (`data-state="inferred"`), explained in the legend (`legendInferred`) and never called confirmed.
  - `RelationGraph` takes `layout="focus"` with `focusId`: items that point to the focused item on the left, items it points to on the right, the rest in the grid below; rows follow relation type, then ID. `layoutRelationNodes(nodes, { layout, focusId, edges })` (new type `RelationLayoutOptions`) computes the same placement. The default `grid` is unchanged.
  - New stylesheet classes and attribute: `cdt-command__text`, `cdt-command__description`, `data-fit`.

  Refs: CR-079 WP-046 FR-CMP-010 FR-CMP-011 FR-CMP-014

## 0.14.0

### Minor Changes

- eda8322: The light theme's surfaces are lifted and desaturated, and its shadows have two layers (CR-066). The surfaces keep the same 220° cool-neutral hue and the same base → elevated order, but sit in 0.88–1.00 relative luminance instead of 0.84–1.00 with less chroma (`surface.base` `#e8ecf2` → `#eff1f5`), so the page reads as a clean light ground instead of a grey-blue wash. `elevation.raised`, `elevation.hover` and `elevation.overlay` pair a tight contact shadow with a soft ambient one instead of the dark theme's single wide blur at a lower alpha, which read as a grey smudge under a light card. The dark theme is unchanged, and every contrast pair still passes (light `focusRing` on `surface.base` rises from 3.30 to 3.42).

  Refs: CR-066 FR-THM-002

## 0.13.0

### Minor Changes

- b0cb2c1: Tabs mark the selected tab with one straight accent line that sits on the list's divider, instead of a filled box whose inset underline bent around its rounded corners and floated above the divider. Hover is a wash that stops short of the divider; vertical tabs put the same line on the inline-end edge; forced-colours mode redraws it in `Highlight`.

  The light theme's edges now follow the dark theme's weight ladder (CR-065). `border.subtle`, `border.default` and `border.strong` are translucent ink (`rgba(12, 18, 28, 0.07 / 0.12 / 0.2)`, 1.15 / 1.29 / 1.55:1 on `surface.raised`) instead of opaque mid greys (up to 5.52:1) that drew cards and panels as heavily as inputs. `border.control` is `rgba(12, 18, 28, 0.5)` and still clears 3:1 on every surface (3.40–3.51).

  Badge chips are a tint over the parent surface, so they stay visible on near-white light cards and rows. The table header steps toward the text colour: lighter than the rows in dark (as before), darker in light.

  Refs: CR-065 FR-THM-002 FR-CMP-013 DEV-062

## 0.12.0

### Minor Changes

- 22a379b: Readability fixes found while building a PR investigation workbench on Conductor.

  - **Placeholders are readable text.** New role token `text.placeholder` (the same value as `text.muted` in both themes, so no new colour); `input.placeholder` now points to it instead of the decorative `text.faint`. Placeholders measure 5.22:1 (dark) and 6.81:1 (light) on the `surface.raised` fill fields actually paint, up from 3.22:1 and 4.36:1. `NumberInput` gets the placeholder colour too (it showed the browser's default grey), and `PromptInput`'s placeholder no longer takes the browser's placeholder opacity. Two new contrast pairs, CP-122 and CP-123, check it.
  - **Badges and row buttons do not break.** `.cdt-badge` is `white-space: nowrap`, and so is a button inside a table cell, so "merged" and "Preview" no longer split across lines in narrow columns. Cell text still wraps.
  - **DataTable** rows carry `data-row-id`, columns take an optional `minInlineSize`, and `stateAction` puts a retry (or any next step) in the error/partial banner. The pressed button of the selected row reads as primary text (it measured 4.34:1 in dark), and sortable headers keep the header's type.
  - **StatusBadge** takes `appearance="plain"`: status-coloured icon and full-contrast text without the chip, for rows that already hold a Badge. `chip` stays the default.
  - **WorkbenchLayout** keeps the inspector in view while the results scroll in the split layout (inside `AppShell` it sits below the top bar). Below the `md` breakpoint it still stacks under the results.

  Refs: CR-064 DEV-061 FR-THM-005 FR-CMP-004 FR-CMP-010

## 0.8.3

### Patch Changes

- 7e986b7: Draw `Drawer` above its own scrim: `overlay.drawerZ` now resolves to `z.popover`, the layer `Dialog` already used, instead of `z.drawer`, which sat under the `z.overlay` scrim. Align the Radix primitive pins on one release train (2026-07-24) so consumer bundles carry a single copy of Radix's shared internals.

  Refs: CR-058 FR-CMP-006 FR-TOK-008

## 0.8.0

### Patch Changes

- 2fbb0ee: Every string the search, relation and operations components render is now overridable, and the defaults are English. `Combobox`, `MultiSelect`, `DataTable`, `WorkbenchLayout`, `DetailInspector`, `PathList`, `CopyButton`, `ProcessingStatus` and `RelationGraph` take `labels?: Partial<…Labels>`, merged over the English defaults; strings that interpolate a count or a name are functions. The `…Labels` types are exported. `CopyButton`'s default `label` is now `Copy` and `Breadcrumb`'s default `aria-label` is `Breadcrumb`.

  To keep the previous Korean wording, pass it back, for example `labels={{ empty: "검색 결과 없음", loaded: (count) => \`현재 로드된 ${count}개\` }}`on`DataTable`.

  The three `border.width.*` token descriptions are now English.

  Refs: CR-053 FR-CMP-013 FR-DOC-001

## 0.7.0

### Minor Changes

- ca6f161: Export the build's colour arithmetic for runtime use. `contrastRatio(foreground, background)` returns the WCAG 2.1 ratio with the same parsing and compositing `conductor-check-contrast` uses, so a value measured in a browser matches the contrast report to four decimals; it reads a single colour from compound values such as a box-shadow and throws on anything it cannot measure. `toOklab`, `fromOklab`, `mixOklab` and `toneValues` are the OKLab helpers the build derives the tone tints with. Additions only; no existing export changes.

  Refs: CR-052 FR-DOC-010 API-TOK-004

## 0.6.1

### Patch Changes

- cce0505: Derive the secondary tone-button tints in OKLab at build time. New semantic tokens `tone.accent.*` and `tone.danger.*` (`background`, `border`, `backgroundHover`, `borderHover`) hold the tone mixed over `surface.raised` at the same weights the stylesheet used, but mixed in OKLab instead of gamma sRGB and emitted as plain hex per theme. The stylesheet reads them instead of `color-mix(in srgb, …)`, so the tints no longer depend on browser colour-space support and the four fills are now contrast-checked (`text.primary` on each, CP-118–CP-121, 13.67:1 and up). Rest-state colours move by at most 4.9/255 per channel.

  Refs: CR-050 FR-THM-004 FR-TOK-001 FR-CMP-002

## 0.6.0

### Minor Changes

- 7ccaacc: Expand the motion vocabulary. New easing primitives `ease.exit`, `ease.emphasized` and `ease.spring` (a damped spring sampled into CSS `linear()`), and new motion tokens `motion.instant` (90ms), `motion.exit` (160ms), `motion.slow` (420ms), `motion.spring` (520ms, entrances only) and `motion.stagger` (45ms, a delay step with no easing). `overlay.exit` now reads `motion.exit`. All new tokens are zeroed under `prefers-reduced-motion: reduce`.

  The stylesheet uses them: Dialog, Menu, Select, Popover, Banner and the checkbox mark settle on the spring; drawers and the mobile navigation enter on the emphasized curve; every closed state leaves on the accelerating exit curve. Trigger-anchored popovers slide out from their Radix `data-side`, Popover gains entrance/exit motion and a transform origin, Tabs and Collapsible content fade into place, the switch thumb settles on `motion.bounce` and the button press reacts on `motion.instant`. Browsers without `linear()` get a cubic-bezier spring of the same length.

  Refs: CR-047 FR-CSS-005 FR-CMP-006 FR-CMP-007 FR-CMP-008

## 0.5.0

### Minor Changes

- b100de7: Add `page.displaySize`, `page.displayLineHeight`, `page.leadSize` and `page.leadLineHeight` component tokens. They are derived from `font.size.xl` the same way the existing `page.*` heading tokens are, so the exposed seven-step `font.size` scale is unchanged; the documentation landing (W-001) is their first consumer.

  Refs: CR-042 FR-TOK-007 FR-DOC-001

## 0.4.0

### Minor Changes

- 06c66dc: 검색·미리보기, 읽기 전용 관계 탐색, 처리 상태 조합과 Radix Tabs/Popover/Collapsible를 추가한다. 안정 ID·외부 제어 데이터와 콜백을 사용하며 네트워크 요청을 만들지 않는다. AppShell 닫힘 포커스를 복원하고 컴포넌트 모듈의 client 경계를 배포 출력에 보존한다.

  Refs: WP-029 WP-030 WP-031 WP-032 FR-CMP-010 FR-CMP-011 FR-CMP-012 FR-CMP-013

  ## Migration

  세 패키지를 함께 갱신하고 CSS를 앱 루트에서 한 번 import한다. 기존 컴포넌트 기본 스타일은 유지된다. AppShell 고정 ID에 의존하는 경우 mainId="cdt-main"을 명시한다. 새 AppShellNavTrigger를 사용한 뒤 기존 닫힘 requestAnimationFrame 보완을 제거한다. routeKey는 소비자의 기존 탐색 포커스 로직과 중복 사용하지 않는다. Tabs는 기본 수동 활성화이며 activationMode="automatic"으로 변경할 수 있다. 다중 선택은 체크박스 그룹이고 단일 Combobox의 ARIA 계약과 다르다. 관계 컴포넌트는 ./relation 선택 진입점도 제공한다. 소비자의 API·검색 문법·인가·커서 저장·재검증 정책은 그대로 유지한다. 상세 계약과 예시는 React 패키지 README를 따른다.

  CR-041 review 구현이며 별도 baseline 승인이나 npm 게시를 뜻하지 않는다.

## 0.3.0

### Minor Changes

- 72d5a27: `Spinner`가 실제로 회전한다. `animation: cdt-spin var(--cdt-motion-standard) linear infinite`는 토큰 치환 뒤 이징이 둘이 되어 선언 전체가 무효였고(`animation-name: none`), 모든 로딩 표시가 정지된 호로 보였다. 상수 운동 전용 토큰 `motion.spin`(`1000ms linear`)과 프리미티브 `ease.linear`를 추가하고 스피너가 그 토큰만 읽게 했다. 감소 모드에서는 다른 모션 토큰과 같이 `0s`가 된다.

  Refs: FR-CMP-008 FR-CSS-005

## 0.2.1

### Patch Changes

- 173e2b7: 머지된 PR에 남아 있던 리뷰 지적 여섯을 닫는다.

  - `Select.Root`가 `Field`의 `required`를 Radix까지 나른다. 트리거의 `aria-required`는 상태를 알릴 뿐이라 폼이 선택 없이 제출됐다
  - `IconButton`이 아이콘을 `iconStart`로 넘겨 로딩 스피너가 그것을 **대체한다**. 그전에는 두 글리프가 나란히 그려져 고정 폭을 넘쳤다
  - 금지 대비 쌍에 `usages` 한정자를 두어 `FP-002`가 본문 사용만 막는다. SRS가 허용하는 large·nonText 쌍까지 거절하고 있었다
  - 단위 리터럴 규칙이 `.5rem` 같은 선행 점 소수를 잡는다. `px`·`ms`도 같은 우회를 갖고 있어 함께 고쳤다
  - 릴리스 태그 검증기가 **태그 대상과 릴리스 HEAD 사이에 그 패키지가 바뀌었는지** 본다. 조상 관계만 물으면 게시된 산출물과 태그가 다른 소스를 가리킬 수 있다
  - 릴리스 워크플로가 마지막 태그 이후의 버전 커밋이 소비한 범위를 제외한다. 버전 커밋이 `HEAD`가 아니게 되면 없는 누락을 신고했다

  Refs: WP-027 FR-CMP-002 FR-CMP-004 FR-TOK-001 FR-THM-005 FR-DX-005

## 0.2.0

### Minor Changes

- e988003: `border.width` 3단(`hairline`/`emphasis`/`rail`)과 `h2`·`h3` 헤딩 토큰을 추가한다.
  스타일시트의 경계 리터럴 22건이 토큰을 읽고, 짝지어 있던 `cdt-allow-literal` 주석은 사라진다.
  `font.size` 7단 타입 스케일은 그대로다 — 헤딩 토큰은 컴포넌트 층에서 `font.size.xl`을 파생시킨다.

  Refs: WP-002 WP-005 WP-008 FR-TOK-007 FR-CSS-002 CR-034

- 756b4e5: `dataviz` semantic 색 계열을 추가한다: 범주형 `dataviz.series.1`~`20`과 순서형
  `dataviz.sequential.1`~`5`이며, 두 테마에 각각 정의된다. Conductor에는 차트 프리미티브가
  없으므로(ADR-006) 차트는 semantic 토큰으로 구현되는데, 그동안 계열을 구분할 색 토큰만
  없었다. 25개 키 모두 `usage`가 `nonText`이고, 차트가 놓이는 세 표면(`surface.base`·`canvas`·
  `raised`)에 대해 두 테마 모두 3:1 이상을 만족하도록 새 대비 쌍 CP-043~CP-117로 검사한다
  (그래픽 객체, WCAG 1.4.11). 범주형 색은 서로 간 대비를 요구하지 않으며, 소비 제품이
  범례·직접 라벨·표 대체로 계열 정보를 중복 전달한다(WCAG 1.4.1; 표 대체는 소비 제품 몫). 순서형은 인덱스가 오를수록
  두 테마 모두 더 뚜렷해지는 단일 색조 명도 램프다. 기존 색·대비 쌍·공개 React API는 바꾸지
  않는다.

  Refs: WP-002 WP-007 WP-010 FR-TOK-005 FR-THM-002 FR-THM-004 FR-A11Y-004 CR-036

- e988003: `lint:tokens`에 `rem-literal` 규칙을 추가한다. `2rem`과 `32px`는 같은 간격 단계이므로
  단위를 바꿔 스케일을 피해 가지 못한다. 스캐너는 `generated`·`dist-server` 디렉터리를 건너뛴다.
  문서 사이트(`apps/docs/src`)가 새 린트 대상에 들어간다.

  Refs: WP-006 FR-TOK-001 CR-033

- e988003: `status.neutralEnd`를 `slate.400` 링 마커로 바꿔 `badge.marker.background` 위 6.61:1을 확보하고
  CR-006의 대비 검사 예외를 폐기한다(`usage`가 `decorative` → `nonText`, 새 쌍 CP-042).
  금지 조합 FP-001·FP-002를 토큰 그래프 위에 선언해 별칭으로 도달하는 경로까지 `checkContrast`가
  차단하고 매 실행마다 재측정한다. 라이트 팔레트 파생은 base에 없는 override 키를 빌드 오류로 만든다.

  Refs: WP-007 WP-010 WP-013 FR-THM-004 FR-THM-005 FR-QA-001 CR-035

- e988003: 상태·심각도 아이콘 이름 맵(`STATUS_ICONS`, `SEVERITY_ICONS`)과 그 타입을 배포한다.
  이름은 이미 `tokens.json`의 `icon` 메타데이터에 있었지만 타입이 붙은 형태가 없어
  소비자마다 `running → loader` 표를 따로 하드코딩했다. `StatusBadge`·`SeverityTag`의
  아이콘 슬롯은 요구된 이름을 `data-cdt-icon`으로 노출한다.

  Refs: WP-005 WP-013 FR-TOK-005 FR-CMP-004

### Patch Changes

- fe5bdc4: Add AppShell ambient background and surface tint tokens, with matching glass navigation styling.

  Refs: WP-008 WP-023 FR-THM-001 FR-CSS-003

## 0.1.0

### Minor Changes

- daddce8: 컴포넌트의 심미성·시인성·가독성을 개선한다. Card와 Overlay의 깊이, Button의 variant/tone 위계, Table·Form·Banner·Feedback의 정보 구조를 정제하고 다크·라이트 시각 기준선을 갱신한다.

  완전 원형 기하를 위한 additive `radius.pill` 토큰을 공개하고, `Select.Content`가 항목을 Viewport에 전달하지 않던 결함을 수정한다.

  재질 그림자가 공통 포커스 링을 덮던 결함을 수정하고, Button 라벨과 Field 라벨의 판독 위계를 높인다. 문서 카탈로그는 정적 Panel·명시적 링크·가시 폼 라벨을 사용해 live control을 중첩 대화형 Card 밖에 둔다.

  개발 환경에서 `@conductor-by-89soone/css` 누락을 한 번만 경고해 스타일시트 연결 오류를 즉시 진단할 수 있게 한다.

  원시 `Dialog.Close`와 `Drawer.Close`에 Conductor의 보조 compact 버튼 스타일을 적용해 라이트 테마의 브라우저 기본 버튼 대비 위반을 제거하고, `asChild`로 전달한 소비자 Button의 variant와 size는 보존한다.

  Refs: WP-005 WP-008 WP-012 WP-014 WP-015 WP-016 WP-017 WP-020 WP-024 WP-026 FR-CSS-002 FR-CSS-004 FR-CMP-002 FR-CMP-003 FR-CMP-005 FR-CMP-006 FR-CMP-007 FR-CMP-008 FR-A11Y-001 FR-A11Y-004 FR-DOC-003 FR-QA-003 FR-QA-004

### Patch Changes

- 4411aa1: npm 게시 메타데이터를 추가한다: provenance 검증에 필요한 `repository` 필드와 스코프 패키지 공개 게시를 위한 `publishConfig.access: "public"`.

  Refs: WP-027 FR-DX-005 NFR-002
