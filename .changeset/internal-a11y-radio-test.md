---
"@conductor-by-89soone/react": patch
---

Internal only, no change to what you install: the RadioGroup keyboard accessibility test now holds ArrowDown until the choice changes, so a fast key release on a busy CI runner can no longer beat Radix's deferred focus move. The built package is unchanged.

Refs: CR-096 WP-043 FR-A11Y-002
