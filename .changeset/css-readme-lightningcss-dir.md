---
"@conductor-by-89soone/css": patch
---

README: how to keep right-to-left mirroring when your build minifies CSS with Lightning CSS, which Vite 8 does by default. For browser targets below Chrome 120, Lightning CSS rewrites `:dir(rtl)` into a `:lang()` list that ignores the `dir` attribute; the README shows the `vite.config.ts` that keeps `:dir()`. The stylesheet itself is unchanged.

Refs: CR-094 FR-CSS-006 NFR-005
