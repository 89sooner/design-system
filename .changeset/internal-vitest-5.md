---
"@conductor-by-89soone/css": patch
"@conductor-by-89soone/react": patch
---

Internal only, no change to what you install: the packages' test scripts move to Vitest 5. The css package's `vitest` devDependency becomes 5.1.2, and the react package's test scripts name the root Vitest config, because Vitest 5 no longer looks for it in parent directories. The built packages are unchanged.

Refs: CR-089 NFR-002
