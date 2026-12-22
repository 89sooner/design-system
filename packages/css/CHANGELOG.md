# @conductor-by-89soone/css

## 1.0.2

### Patch Changes

- 96ea9cb: Internal only, no change to what you install: the repository builds and type-checks with TypeScript 6.0. The built packages are byte-identical to 1.0.1.

  Refs: CR-089 NFR-002

- Updated dependencies [96ea9cb]
  - @conductor-by-89soone/tokens@1.0.2

## 1.0.1

### Patch Changes

- Updated dependencies [3576f6b]
  - @conductor-by-89soone/tokens@1.0.1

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

### Patch Changes

- d80ae33: README: how to keep right-to-left mirroring when your build minifies CSS with Lightning CSS, which Vite 8 does by default. For browser targets below Chrome 120, Lightning CSS rewrites `:dir(rtl)` into a `:lang()` list that ignores the `dir` attribute; the README shows the `vite.config.ts` that keeps `:dir()`. The stylesheet itself is unchanged.

  Refs: CR-094 FR-CSS-006 NFR-005

- fea915f: Internal only, no change to what you install: the packages' test scripts move to Vitest 5. The css package's `vitest` devDependency becomes 5.1.2, and the react package's test scripts name the root Vitest config, because Vitest 5 no longer looks for it in parent directories. The built packages are unchanged.

  Refs: CR-089 NFR-002

- Updated dependencies [a56996d]
  - @conductor-by-89soone/tokens@1.0.0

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

### Patch Changes

- Updated dependencies [e7436b8]
  - @conductor-by-89soone/tokens@0.21.0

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

### Patch Changes

- Updated dependencies [a150b63]
  - @conductor-by-89soone/tokens@0.20.0

## 0.19.0

### Minor Changes

- 4fba5a4: Add `ContextMenu`, `Slider` and `Tree` (CR-078, FR-CMP-018). Nothing existing changes: the public surface report only gains entries.

  - `ContextMenu` (`Root`, `Trigger`, `Content`, `Item`, `Label`, `Separator`) is Radix Context Menu: it opens at the pointer on right-click or long press, and on Shift+F10 or the context-menu key over a focused area. It shares DropdownMenu's `cdt-menu` surface; items take `tone`, `icon` and a text `shortcut`. New dependency: `@radix-ui/react-context-menu@2.3.7`, from the same Radix release as the primitives already in use.
  - `Slider` is Radix Slider: one value, or a range of two. The name you pass (`aria-label` or `aria-labelledby`) goes on each thumb, and a range adds `Minimum`/`Maximum` (`labels`, `SliderLabels`). `valueText` reads the value in words and follows an uncontrolled slider. New dependency: `@radix-ui/react-slider@1.4.7`.
  - `Tree` renders nested `items` as a WAI-ARIA tree: one tab stop, arrow keys to move and open or close branches, Home/End, and Enter, Space or click to select (`selectedId`, `defaultSelectedId`, `onSelectedIdChange`). Rows render on the server too. Keyboard and ARIA behaviour come from `@headless-tree/core@1.7.0` (new dependency, MIT, no dependencies of its own).
  - New stylesheet classes: `cdt-context-menu*`, `cdt-slider*`, `cdt-tree*`.

  Refs: CR-078 WP-045 FR-CMP-018

## 0.18.0

### Minor Changes

- 0df9e55: Visual change: agent and system turns span the row, a new `participant` message role, and no focus ring on the app shell's main (CR-077).

  - `Message` now takes `from="participant"` for another person in a shared conversation. It starts at the leading edge with the same bubble shape as `user`, on the raised surface with a hairline border, and is a group named by `name` (default label `Participant`, `MessageLabels.participant`). New class: `cdt-message--participant`.
  - The body of an `assistant` or `system` turn fills the row beside the avatar, so tool cards and code blocks line up from turn to turn even when the text is short. `user` and `participant` bubbles still shrink to their text, up to `80ch`.
  - `AppShell`'s `<main>` no longer draws the focus ring, or the forced-colours outline, when the skip link or a route change moves focus to it. It is a landmark, not a control; the next Tab lands on a control inside it, which shows its own ring. Apps that hid the ring with `.cdt-app-shell__main:focus-visible { outline: none; box-shadow: none }` can delete that rule.
  - If you widened agent turns yourself (`.cdt-message:not(.cdt-message--user) .cdt-message__body { width: 100% }`), you can delete that rule too.

  Refs: CR-077 WP-043 FR-CMP-016 FR-CMP-009 FR-DX-006

## 0.17.0

### Minor Changes

- 6ce0486: Add six building blocks for layout, type and disclosure (CR-076, FR-CMP-017): `Separator`, `Stack`, `Grid`, `Heading`, `Text` and `Accordion`.

  - `Stack` lays children out on one axis; `Grid` fits as many columns as the card grid's minimum width allows, or a fixed count of 1–6 that collapses to one column below `md`. Both take their gap as a space step (`gap={1}` … `gap={8}`) and render as `div`, `section`, `ul`, `ol`, `nav`, `header` or `footer`.
  - `Separator` is a native `<hr>`, horizontal or vertical, optionally decorative.
  - `Heading` takes the document `level` (1–6) and, separately, a visual `size` (`page`, `section`, `sub`, `minor`), so the outline and the look no longer have to match.
  - `Text` sets a type-scale `size`, a text `tone`, a `weight` and an optional monospaced face.
  - `Accordion` (`Root`, `Item`, `Trigger`, `Content`) is Radix Accordion: single or multiple sections, triggers inside headings (`level`, default 3), arrow keys between triggers. New dependency: `@radix-ui/react-accordion@1.2.20`, from the same release as the Collapsible already in use.

  Every option is a `cdt-*` class (`cdt-stack--gap-3`, `cdt-grid--cols-2`, `cdt-heading--section`, `cdt-text--muted`, …), so the stylesheet reproduces them without React. Layout and type components use no hooks and render on the server as they are.

  Refs: CR-076 FR-CMP-017 WP-044

## 0.16.0

### Patch Changes

- 83b25ee: Right-to-left documents now mirror the parts that still moved on the physical axis, and code stays readable (CR-074).

  - The Switch thumb, the mobile navigation's entrance and a leaving toast flip their `translateX` under `:dir(rtl)`. The Conversation "scroll to latest" button centres with physical `left: 50%`, which `translateX(-50%)` undoes in either direction. The skip link uses `inset-inline-start`.
  - `cdt-code-block__pre`, `cdt-kbd`, `cdt-mono` and `cdt-tool__name` are `direction: ltr; unicode-bidi: isolate`, and `cdt-command__shortcut` is `direction: ltr`. Before, the bidi algorithm reordered their punctuation: `"limit": 5` rendered as `limit": 5"` and `⌘K` as `K⌘`.

  Nothing changes in left-to-right documents.

  Refs: CR-074 FR-CSS-006

## 0.15.2

### Patch Changes

- add634b: Focus and selection now stay visible in forced colours (Windows high contrast) (CR-071). That mode removes every background and box-shadow, which is how Conductor drew its focus ring and most selected states, so keyboard focus and states such as a checked switch, the selected radio, the current page or the highlighted menu option disappeared.

  - Every `:focus-visible` rule keeps a transparent outline (`var(--cdt-border-width-emphasis) solid transparent`) instead of `outline: none`. It paints nothing normally; in forced colours the browser draws it in the system colour.
  - Under `@media (forced-colors: active)`, checked, selected and highlighted items fill with `Highlight` and `HighlightText`: Switch, Checkbox, RadioGroup, ToggleGroup, Pagination, segmented Tabs, the Select, Combobox, DropdownMenu and CommandPalette options, and the selected DatePicker day. The Meter fill is `Highlight`. The current Timeline step and the active NavList item take a `Highlight` rail, and selected DataTable rows take an inset `Highlight` outline.

  Nothing changes outside forced colours.

  Refs: CR-071 FR-A11Y-001 FR-A11Y-003 FR-CSS-002

## 0.15.1

### Patch Changes

- 5b41c1a: The README now explains how to keep a global reset below Conductor when you use the reset-free `component.css` entry point (CR-069). An unlayered element rule such as `button { font: inherit; }` outranks every `cdt.*` layer and replaces the weight and size of Conductor buttons, tabs and inputs. Declare `@layer app.reset, cdt;` in a file imported before the Conductor stylesheet and put element-wide rules in `@layer app.reset { … }`. No stylesheet change.

  Refs: CR-069 FR-CSS-001

## 0.15.0

### Minor Changes

- 46856ed: `Tabs.List` is a segmented control by default: a recessed `surface.base` track with the selected tab raised as a `surface.elevated` pill, and no rule or indicator under the list (CR-067). Every tab keeps the same weight, so selecting one never shifts its neighbours. The underline form from 0.13.0 stays available as `<Tabs.List variant="line">` (class `cdt-tabs__list--line`) for section navigation across a page. The new `TabsListProps` type is exported. This follows shadcn/ui (segmented by default, `line` variant), Radix Themes (underline Tabs, separate SegmentedControl), Mantine (`default`/`outline`/`pills`) and GitHub Primer (UnderlineNav for page navigation, SegmentedControl for switching views).

  Refs: CR-067 FR-CMP-013

## 0.14.0

### Patch Changes

- Updated dependencies [eda8322]
  - @conductor-by-89soone/tokens@0.14.0

## 0.13.0

### Minor Changes

- b0cb2c1: Tabs mark the selected tab with one straight accent line that sits on the list's divider, instead of a filled box whose inset underline bent around its rounded corners and floated above the divider. Hover is a wash that stops short of the divider; vertical tabs put the same line on the inline-end edge; forced-colours mode redraws it in `Highlight`.

  The light theme's edges now follow the dark theme's weight ladder (CR-065). `border.subtle`, `border.default` and `border.strong` are translucent ink (`rgba(12, 18, 28, 0.07 / 0.12 / 0.2)`, 1.15 / 1.29 / 1.55:1 on `surface.raised`) instead of opaque mid greys (up to 5.52:1) that drew cards and panels as heavily as inputs. `border.control` is `rgba(12, 18, 28, 0.5)` and still clears 3:1 on every surface (3.40–3.51).

  Badge chips are a tint over the parent surface, so they stay visible on near-white light cards and rows. The table header steps toward the text colour: lighter than the rows in dark (as before), darker in light.

  Refs: CR-065 FR-THM-002 FR-CMP-013 DEV-062

### Patch Changes

- Updated dependencies [b0cb2c1]
  - @conductor-by-89soone/tokens@0.13.0

## 0.12.0

### Minor Changes

- 22a379b: Readability fixes found while building a PR investigation workbench on Conductor.

  - **Placeholders are readable text.** New role token `text.placeholder` (the same value as `text.muted` in both themes, so no new colour); `input.placeholder` now points to it instead of the decorative `text.faint`. Placeholders measure 5.22:1 (dark) and 6.81:1 (light) on the `surface.raised` fill fields actually paint, up from 3.22:1 and 4.36:1. `NumberInput` gets the placeholder colour too (it showed the browser's default grey), and `PromptInput`'s placeholder no longer takes the browser's placeholder opacity. Two new contrast pairs, CP-122 and CP-123, check it.
  - **Badges and row buttons do not break.** `.cdt-badge` is `white-space: nowrap`, and so is a button inside a table cell, so "merged" and "Preview" no longer split across lines in narrow columns. Cell text still wraps.
  - **DataTable** rows carry `data-row-id`, columns take an optional `minInlineSize`, and `stateAction` puts a retry (or any next step) in the error/partial banner. The pressed button of the selected row reads as primary text (it measured 4.34:1 in dark), and sortable headers keep the header's type.
  - **StatusBadge** takes `appearance="plain"`: status-coloured icon and full-contrast text without the chip, for rows that already hold a Badge. `chip` stays the default.
  - **WorkbenchLayout** keeps the inspector in view while the results scroll in the split layout (inside `AppShell` it sits below the top bar). Below the `md` breakpoint it still stacks under the results.

  Refs: CR-064 DEV-061 FR-THM-005 FR-CMP-004 FR-CMP-010

### Patch Changes

- Updated dependencies [22a379b]
  - @conductor-by-89soone/tokens@0.12.0

## 0.11.0

### Minor Changes

- 7033f20: `NumberInput` takes `variant="solid" | "glass"` like `TextField` and `TextArea`. `glass` adds `cdt-number-input--glass` to the wrapper and gives the field the glass surface (`--cdt-surface-tint-1`) at rest, so a number field matches the glass text fields beside it; the focus and disabled backgrounds stay the same as on a solid field. `solid` is the default, so existing fields do not change.

  Refs: CR-063 FR-CMP-015

## 0.10.1

### Patch Changes

- 9861917: A closed `Tool` card no longer leaves a 12px strip under its header. Radix keeps closed Collapsible content mounted with the `hidden` attribute, and `.cdt-tool__content { display: grid }` overrode it; the closed content of `Reasoning`, `Tool` and `Sources` now computes to `display: none`.

  Refs: CR-062 FR-CMP-016

## 0.10.0

### Minor Changes

- fed36d2: Agent interface components, modelled on the AI Elements set but built on Conductor tokens and Radix with plain props that are not tied to any AI SDK. `Conversation` is a `role="log"` transcript that stays pinned to the newest message and offers "Scroll to latest" when the reader scrolls up. `Message` (`from`, `name`, `avatar`, `status="streaming" | "error"`, `actions`) is a group named by its sender. `PromptInput` is an auto-growing composer: Enter sends (never while an IME composition is open), Shift+Enter adds a line, `submitOn="mod-enter"` requires ⌘/Ctrl, and the send button becomes Stop while `status` is `submitted` or `streaming`. `Reasoning` opens while `streaming` and closes once it ends ("Thought for N seconds"). `Tool` shows a tool call's name, a text status badge, JSON parameters, result and error. `Confirmation` collects an approve or reject decision and then shows the outcome. `Sources` lists the links an answer used, `InlineCitation` opens one source in a popover, `Suggestions`/`Suggestion` offer one-click prompts and `Shimmer` marks an in-progress status line. Every built-in string can be replaced through `labels`. Their styles ship in a new opt-in entry point, `@conductor-by-89soone/css/agent.css` (cdt.component layer only, about 2KB gzip); import it after the main stylesheet wherever the agent components render. `index.css` and `component.css` do not grow. No new dependencies.

  Refs: CR-061 FR-CMP-016

## 0.9.0

### Minor Changes

- 93cbd63: Five new components. `AlertDialog` (Root, Trigger, Content, Title, Description, Footer, Cancel, Action with `tone`) wraps Radix AlertDialog for confirmations that cannot be dismissed by clicking outside; it reuses the Dialog surface. `RadioGroup` (Root, Item with `description`) wraps Radix RadioGroup and takes its name, description, error and `required` from `Field`. `ToggleGroup` (Root with `type="single" | "multiple"` and `size`, Item with `icon`) is a segmented control on Radix ToggleGroup. `Avatar` shows an image through Radix Avatar and falls back to initials from `name`, which is also its accessible name; `avatarInitials` is exported. `NumberInput` is a native `type="number"` field with a `suffix` and stepper buttons that fire `onChange` like typing; `labels` renames the buttons. `Field` now gives its label an `id`.

  New dependencies, pinned to the same Radix release train as the existing primitives: `@radix-ui/react-alert-dialog@1.1.23`, `@radix-ui/react-radio-group@1.4.7`, `@radix-ui/react-toggle-group@1.1.19`, `@radix-ui/react-avatar@1.2.6`.

  Refs: CR-060 FR-CMP-015

## 0.8.4

### Patch Changes

- da8e920: Draw `Checkbox` as a 20×20 box and `Switch` as a 42×24 track, so the focus ring follows their visible shape. The 40px hit area (42px below `breakpoint.sm`) now comes from a transparent `::after`. Invalid borders on both controls are no longer hidden by the default border.

  Refs: CR-059 FR-CMP-007 FR-A11Y-002

## 0.8.3

### Patch Changes

- 7e986b7: Draw `Drawer` above its own scrim: `overlay.drawerZ` now resolves to `z.popover`, the layer `Dialog` already used, instead of `z.drawer`, which sat under the `z.overlay` scrim. Align the Radix primitive pins on one release train (2026-07-24) so consumer bundles carry a single copy of Radix's shared internals.

  Refs: CR-058 FR-CMP-006 FR-TOK-008

- Updated dependencies [7e986b7]
  - @conductor-by-89soone/tokens@0.8.3

## 0.8.2

### Patch Changes

- 02d2bbe: Cursors now say what the text under them is.

  Controls show the pointer even when you load `component.css` without the reset: buttons, switches, checkboxes, select triggers and dialog close buttons used to fall back to the arrow there, because the button pointer lived only in `cdt.reset`. Interface labels show the arrow instead of the text I-beam: `Badge` (and `StatusBadge`, `SeverityTag`), `FilterChip`, `Kbd`, meter and progress readouts, the spinner label, NavList section labels, the TopBar eyebrow and title, non-interactive timeline steps, the tab list and the date picker caption. Inside a link or control they take that control's cursor. Text selection is unchanged, so labels can still be copied, and body copy (table cells, code, descriptions, card and panel content) keeps the I-beam.

  Refs: CR-057 FR-CSS-002 FR-CMP-004

## 0.8.1

### Patch Changes

- 51d33ea: Two focus fixes found by adopting the packages in agent-ai-platform.

  `component.css` now draws the focus ring on its own. The ring used to live only in `cdt.reset`, which that entry point leaves out, so nav items, the skip link, table scroll regions, code blocks, interactive timeline steps and the summaries and links the package renders fell back to the browser's outline. A zero-specificity rule for Conductor elements and their descendants opens the component layer, so any later component rule that sets `box-shadow` still wins as it did over the reset. The table scroll region's inset highlight also covered the ring in the full stylesheet; its focus state now restates the ring. If you layer your own focus styles below `cdt`, they now sit under this rule rather than over the reset.

  A route change made from inside an open `DropdownMenu`, `Popover`, `Dialog` or `Drawer` within `AppShell` now leaves focus on `<main>` instead of the overlay's trigger. Pass your own `onCloseAutoFocus` and call `preventDefault()` to keep choosing where focus goes.

  Refs: CR-056 FR-CSS-002 FR-CMP-009 FR-A11Y-001 FR-A11Y-002

## 0.8.0

### Minor Changes

- 254c471: Four new components. `Toast` (Provider, Viewport, Root with `tone` and `icon`, Title, Description, Action, Close) wraps Radix Toast. `DatePicker` is a single-date field that opens a react-day-picker calendar in a Radix popover, reads its label, description and error from `Field`, and takes `disabledDays`, `startMonth`/`endMonth`, `locale` and `formatDate`. `CommandPalette` is a Radix dialog over a downshift combobox with grouped commands, keywords and shortcut chips; it returns focus to whatever opened it. `Pagination` renders previous/next and page buttons with `aria-current="page"` and ellipses. Every one takes `labels` with English defaults. `filterCommands` and `paginationRange` are exported as pure helpers. Styles live in the stylesheet's component layer.

  New dependencies, pinned exactly: `@radix-ui/react-toast@1.2.23` and `react-day-picker@10.0.1`.

  Refs: CR-054 FR-CMP-014

### Patch Changes

- Updated dependencies [2fbb0ee]
  - @conductor-by-89soone/tokens@0.8.0

## 0.7.0

### Patch Changes

- Updated dependencies [ca6f161]
  - @conductor-by-89soone/tokens@0.7.0

## 0.6.1

### Patch Changes

- cce0505: Derive the secondary tone-button tints in OKLab at build time. New semantic tokens `tone.accent.*` and `tone.danger.*` (`background`, `border`, `backgroundHover`, `borderHover`) hold the tone mixed over `surface.raised` at the same weights the stylesheet used, but mixed in OKLab instead of gamma sRGB and emitted as plain hex per theme. The stylesheet reads them instead of `color-mix(in srgb, …)`, so the tints no longer depend on browser colour-space support and the four fills are now contrast-checked (`text.primary` on each, CP-118–CP-121, 13.67:1 and up). Rest-state colours move by at most 4.9/255 per channel.

  Refs: CR-050 FR-THM-004 FR-TOK-001 FR-CMP-002

- Updated dependencies [cce0505]
  - @conductor-by-89soone/tokens@0.6.1

## 0.6.0

### Minor Changes

- 7ccaacc: Expand the motion vocabulary. New easing primitives `ease.exit`, `ease.emphasized` and `ease.spring` (a damped spring sampled into CSS `linear()`), and new motion tokens `motion.instant` (90ms), `motion.exit` (160ms), `motion.slow` (420ms), `motion.spring` (520ms, entrances only) and `motion.stagger` (45ms, a delay step with no easing). `overlay.exit` now reads `motion.exit`. All new tokens are zeroed under `prefers-reduced-motion: reduce`.

  The stylesheet uses them: Dialog, Menu, Select, Popover, Banner and the checkbox mark settle on the spring; drawers and the mobile navigation enter on the emphasized curve; every closed state leaves on the accelerating exit curve. Trigger-anchored popovers slide out from their Radix `data-side`, Popover gains entrance/exit motion and a transform origin, Tabs and Collapsible content fade into place, the switch thumb settles on `motion.bounce` and the button press reacts on `motion.instant`. Browsers without `linear()` get a cubic-bezier spring of the same length.

  Refs: CR-047 FR-CSS-005 FR-CMP-006 FR-CMP-007 FR-CMP-008

### Patch Changes

- Updated dependencies [7ccaacc]
  - @conductor-by-89soone/tokens@0.6.0

## 0.5.2

### Patch Changes

- 7063ba2: Fix the pressed interactive card shade. `.cdt-card--interactive:active` painted an inset top line in `border.strong`, which is light in the dark palette, so a pressed card showed a white rim along its top edge. It now uses the same neutral dark press shade as the button (0.5.1); the hover emphasis border and the focus ring are unchanged.

  Refs: CR-046 DEV-051 FR-CMP-003 FR-A11Y-001

## 0.5.1

### Patch Changes

- 3296ebc: Fix the pressed button shade. The `:active` state painted an inset line in `border.strong`, which is light in the dark palette, so a pressed button showed a white rim along its top edge. Primary and secondary buttons now press with a neutral dark inset shade in both themes, and ghost buttons keep only the 1px press distance. The focus ring still wins while a keyboard press holds `:active`.

  Refs: CR-045 DEV-050 FR-CMP-002 FR-A11Y-001

## 0.5.0

### Patch Changes

- Updated dependencies [b100de7]
  - @conductor-by-89soone/tokens@0.5.0

## 0.4.1

### Patch Changes

- b890d40: Refine Button, Badge, TextField, TextArea and Select presentation with quieter button elevation, aligned icon slots, compact sentence-case badges and consistent raised input surfaces. Preserve ghost focus feedback and invalid/disabled field states (FR-CMP-002, FR-CMP-004, FR-CMP-007, FR-A11Y-001).

  Refs: FR-CMP-002 FR-CMP-004 FR-CMP-007 FR-A11Y-001

- a705e90: Refine control hierarchy with borderless soft tonal badges, lighter label weights, quiet secondary and disabled buttons, consistent control corners, shadow-free fields and inset Select options. Keep primary action emphasis and the existing form-control contrast boundary. Preserve the existing React and Radix APIs.

  Refs: FR-CMP-002 FR-CMP-004 FR-CMP-007 FR-A11Y-001

## 0.4.0

### Minor Changes

- 06c66dc: 검색·미리보기, 읽기 전용 관계 탐색, 처리 상태 조합과 Radix Tabs/Popover/Collapsible를 추가한다. 안정 ID·외부 제어 데이터와 콜백을 사용하며 네트워크 요청을 만들지 않는다. AppShell 닫힘 포커스를 복원하고 컴포넌트 모듈의 client 경계를 배포 출력에 보존한다.

  Refs: WP-029 WP-030 WP-031 WP-032 FR-CMP-010 FR-CMP-011 FR-CMP-012 FR-CMP-013

  ## Migration

  세 패키지를 함께 갱신하고 CSS를 앱 루트에서 한 번 import한다. 기존 컴포넌트 기본 스타일은 유지된다. AppShell 고정 ID에 의존하는 경우 mainId="cdt-main"을 명시한다. 새 AppShellNavTrigger를 사용한 뒤 기존 닫힘 requestAnimationFrame 보완을 제거한다. routeKey는 소비자의 기존 탐색 포커스 로직과 중복 사용하지 않는다. Tabs는 기본 수동 활성화이며 activationMode="automatic"으로 변경할 수 있다. 다중 선택은 체크박스 그룹이고 단일 Combobox의 ARIA 계약과 다르다. 관계 컴포넌트는 ./relation 선택 진입점도 제공한다. 소비자의 API·검색 문법·인가·커서 저장·재검증 정책은 그대로 유지한다. 상세 계약과 예시는 React 패키지 README를 따른다.

  CR-041 review 구현이며 별도 baseline 승인이나 npm 게시를 뜻하지 않는다.

### Patch Changes

- Updated dependencies [06c66dc]
  - @conductor-by-89soone/tokens@0.4.0

## 0.3.1

### Patch Changes

- ca29e40: 배지 제거 버튼의 조작 대상이 `IconButton`의 compact 계약(34px)을 되찾는다. 보이는 크기를 배지 글자 높이(18px)로 줄인 것은 알약 형태를 지키려는 것인데 조작 영역까지 함께 줄어 있었다. 투명한 의사 요소가 레이아웃을 바꾸지 않고 영역만 넓히며, 인접 배지를 먹지 않는다(gap 8px에서 7px 여유). 정렬 표시기는 이제 값마다 그린다 — `[aria-sort]` 하나로 받으면 이 시스템이 그리지 않는 `other`까지 미정렬 글리프를 받아, 보조 기술과 눈이 서로 다른 사실을 말했다.

  Refs: FR-CMP-004 FR-CMP-005

- ca29e40: RTL 문서에서 방향을 아는 모션. `Meter` 채움이 트랙의 논리 시작 가장자리에서 자란다 — 레이아웃 전환을 피하려고 백분율 `inline-size`를 `scaleX`로 바꾸면서 논리 속성이 해 주던 일이 빠져, RTL에서 채움이 반대 끝에서 자랐다. `Drawer` 진입·퇴장이 자기 안착 가장자리 바깥에서 출발한다 — 배치는 `inset-inline-*`가 정하는데 이동은 `translateX`라 RTL에서 서랍이 보이는 내용을 통째로 가로질러 들어왔다. keyframe에 방향 부호를 변수로 넘겨 규칙 수를 늘리지 않고 두 방향을 맞췄다. LTR 동작은 바뀌지 않는다.

  Refs: FR-CMP-006 FR-CMP-008

## 0.3.0

### Patch Changes

- 64ecc42: 브라우저 기본이 새어 나오던 자리 셋을 막고 정렬 표시기를 더한다. `mark`는 UA 기본 형광 노랑 대신 accent 표면으로, `fieldset`·`legend`는 UA 기본 `2px groove`와 여백 대신 시맨틱만 남기고 그린다. `Table`의 헤더 셀이 `aria-sort` 값에 따라 `↕`·`↑`·`↓` 글리프를 그려 정렬 열과 방향이 눈으로도 읽힌다. 배지 안에 넣을 수 있는 `.cdt-badge__dismiss`를 더해 제거 가능한 칩이 배지 높이를 유지한다.

  Refs: FR-CSS-002 FR-CMP-004 FR-CMP-005

- 64ecc42: 키보드로 포커스한 버튼에 마우스가 겹쳐도 포커스 링이 사라지지 않는다. 버튼의 hover 규칙이 명시성으로 `:focus-visible`을 이겨 링 그림자를 덮고 있었고, `outline`은 `none`이라 대체 표시가 없었다(WCAG 2.4.7 위반). 버튼 셀렉터의 명시성을 hover와 맞춰 소스 순서로 결정되게 했고, 더 높은 명시성을 가진 배지 제거 버튼의 hover 규칙에는 같은 명시성의 링 규칙을 세웠다. 그림자를 칠하는 hover 규칙이 링을 이기지 못하게 막는 구조적 시험을 함께 넣었다. 다른 컨트롤은 영향받지 않는다.

  Refs: NFR-007 FR-A11Y-001 FR-CMP-002

- 72d5a27: `Meter` 채움이 레이아웃 속성 대신 `transform`을 전환한다. `inline-size`를 240ms 전환하면 프레임마다 레이아웃이 다시 돌았다. 채움을 트랙 폭 100%에 두고 `scaleX(var(--cdt-meter-ratio))`로 줄이며, 원점은 시작 변이다. 값 전달 계약(`--cdt-meter-ratio`)과 가시 폭은 그대로다.

  Refs: FR-CMP-008 FR-CSS-005

- 72d5a27: `Dialog`의 스크림과 콘텐츠가 닫힐 때 140ms 동안 사라진다(진입의 역방향, `motion.fast`). 모바일 내비의 스크림은 서랍과 같이 페이드 인한다. 감소 모드에서는 닫힘 상태를 `display: none`으로 두어 Radix Presence가 0s 애니메이션을 기다리지 않고 즉시 언마운트한다.

  Refs: FR-CMP-006 FR-CSS-005

- 72d5a27: `prefers-reduced-motion: reduce`에서 `Spinner`의 `label` 텍스트가 실제로 드러난다. 노출 규칙은 `cdt.base`에 있었지만 화면 밖 숨김 규칙이 더 뒤 레이어 `cdt.component`에 있어 명시도와 무관하게 항상 이겼다. 숨김 규칙을 노출 규칙과 같은 레이어로 옮겼고, 라벨이 들어갈 자리를 만들기 위해 고정 지름을 컨테이너에서 svg로 옮겼다(`.cdt-spinner`가 내용에 맞춰 자란다). 일반 모드의 렌더링은 바뀌지 않으며 `ProgressRing`은 영향받지 않는다.

  Refs: FR-CMP-008 FR-CSS-005

- 72d5a27: `Spinner`가 실제로 회전한다. `animation: cdt-spin var(--cdt-motion-standard) linear infinite`는 토큰 치환 뒤 이징이 둘이 되어 선언 전체가 무효였고(`animation-name: none`), 모든 로딩 표시가 정지된 호로 보였다. 상수 운동 전용 토큰 `motion.spin`(`1000ms linear`)과 프리미티브 `ease.linear`를 추가하고 스피너가 그 토큰만 읽게 했다. 감소 모드에서는 다른 모션 토큰과 같이 `0s`가 된다.

  Refs: FR-CMP-008 FR-CSS-005

- 64ecc42: `Select` 목록·`Tooltip`·`DropdownMenu`·`Drawer`·`Banner`가 등장 모션을 갖는다. 팝오버 셋은 트리거 기준 원점(Radix가 주는 `--radix-*-transform-origin`)에서 `scale(0.97)`로 자라 나오고, `Drawer`는 자기 가장자리에서 밀려 들어오며, `Banner`는 살짝 내려앉는다. `Select`·`DropdownMenu`·`Drawer`는 `motion.standard` 진입에 그보다 빠른 `motion.fast` 퇴장을 갖고, `Tooltip`은 작은 팝오버라 양방향 모두 `motion.fast`다. 감소 모드에서는 즉시 사라진다. 모달은 중앙 등장이라 원점을 주지 않는다.

  Refs: FR-CMP-006 FR-CMP-008 FR-CSS-005

- Updated dependencies [72d5a27]
  - @conductor-by-89soone/tokens@0.3.0

## 0.2.1

### Patch Changes

- Updated dependencies [173e2b7]
  - @conductor-by-89soone/tokens@0.2.1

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

### Patch Changes

- fe5bdc4: Add AppShell ambient background and surface tint tokens, with matching glass navigation styling.

  Refs: WP-008 WP-023 FR-THM-001 FR-CSS-003

- e988003: cdt- 클래스 계약 테스트를 추가하고 CSS와 React 사이의 드리프트 5건을 해소한다.
  `cdt-empty-state__action`과 `cdt-select__indicator`에 규칙을 부여하고, 아무것도 선택하지 않던
  `cdt-panel__header`·`cdt-panel__body` 규칙과 규칙이 없던 `cdt-btn--icon-sm` 클래스를 제거한다.

  Refs: WP-008 WP-011 FR-CSS-004 FR-CMP-001

- e988003: Button loading 상태에 스피너를 그린다. AppShell 모바일 스크림을 닫기 버튼으로 되돌리고
  `navCloseLabel`을 받는다. Field는 자식에게 `required`를 주입하지 않고, `Select.Trigger`가
  Field 컨텍스트에서 직접 `aria-required`를 읽는다. `Select.Item`은 체크 글리프를
  `indicator` prop으로 교체할 수 있다.

  Refs: WP-011 FR-CMP-002 FR-CMP-007 FR-CMP-009 FR-A11Y-003

- e988003: `status.neutralEnd`를 `slate.400` 링 마커로 바꿔 `badge.marker.background` 위 6.61:1을 확보하고
  CR-006의 대비 검사 예외를 폐기한다(`usage`가 `decorative` → `nonText`, 새 쌍 CP-042).
  금지 조합 FP-001·FP-002를 토큰 그래프 위에 선언해 별칭으로 도달하는 경로까지 `checkContrast`가
  차단하고 매 실행마다 재측정한다. 라이트 팔레트 파생은 base에 없는 override 키를 빌드 오류로 만든다.

  Refs: WP-007 WP-010 WP-013 FR-THM-004 FR-THM-005 FR-QA-001 CR-035

- Updated dependencies [fe5bdc4]
- Updated dependencies [e988003]
- Updated dependencies [756b4e5]
- Updated dependencies [e988003]
- Updated dependencies [e988003]
- Updated dependencies [e988003]
  - @conductor-by-89soone/tokens@0.2.0

## 0.1.0

### Patch Changes

- daddce8: 컴포넌트의 심미성·시인성·가독성을 개선한다. Card와 Overlay의 깊이, Button의 variant/tone 위계, Table·Form·Banner·Feedback의 정보 구조를 정제하고 다크·라이트 시각 기준선을 갱신한다.

  완전 원형 기하를 위한 additive `radius.pill` 토큰을 공개하고, `Select.Content`가 항목을 Viewport에 전달하지 않던 결함을 수정한다.

  재질 그림자가 공통 포커스 링을 덮던 결함을 수정하고, Button 라벨과 Field 라벨의 판독 위계를 높인다. 문서 카탈로그는 정적 Panel·명시적 링크·가시 폼 라벨을 사용해 live control을 중첩 대화형 Card 밖에 둔다.

  개발 환경에서 `@conductor-by-89soone/css` 누락을 한 번만 경고해 스타일시트 연결 오류를 즉시 진단할 수 있게 한다.

  원시 `Dialog.Close`와 `Drawer.Close`에 Conductor의 보조 compact 버튼 스타일을 적용해 라이트 테마의 브라우저 기본 버튼 대비 위반을 제거하고, `asChild`로 전달한 소비자 Button의 variant와 size는 보존한다.

  Refs: WP-005 WP-008 WP-012 WP-014 WP-015 WP-016 WP-017 WP-020 WP-024 WP-026 FR-CSS-002 FR-CSS-004 FR-CMP-002 FR-CMP-003 FR-CMP-005 FR-CMP-006 FR-CMP-007 FR-CMP-008 FR-A11Y-001 FR-A11Y-004 FR-DOC-003 FR-QA-003 FR-QA-004

- 4411aa1: npm 게시 메타데이터를 추가한다: provenance 검증에 필요한 `repository` 필드와 스코프 패키지 공개 게시를 위한 `publishConfig.access: "public"`.

  Refs: WP-027 FR-DX-005 NFR-002

- Updated dependencies [daddce8]
- Updated dependencies [4411aa1]
  - @conductor-by-89soone/tokens@0.1.0
