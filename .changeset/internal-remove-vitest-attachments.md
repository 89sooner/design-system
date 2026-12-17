---
"@conductor-by-89soone/react": patch
---

Internal only, no change to what you install: two debug screenshots that a test run left in `packages/react/.vitest/` were removed from the repository, and `.vitest/` is now ignored. They were never part of the published files.

Refs: CR-097 WP-043 FR-A11Y-002
