---
"@conductor-by-89soone/tokens": patch
"@conductor-by-89soone/react": patch
---

The build moves to tsup 9. The JavaScript is byte-identical. In the type declaration files, type-only names are now exported in their own statement: `export { Avatar, type AvatarProps };` becomes `export { Avatar }; export type { AvatarProps };`. The exported names and types are the same, so your imports do not change.

Refs: CR-089 NFR-002
