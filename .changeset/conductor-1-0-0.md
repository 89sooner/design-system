---
"@conductor-by-89soone/tokens": major
"@conductor-by-89soone/css": major
"@conductor-by-89soone/react": major
---

Conductor 1.0: the public contract is stable. Nothing is removed or renamed, so this release ships the same code as the last 0.x release under version 1.0.0.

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
