# Changesets

`pnpm changeset`으로 변경 이력 파일을 만든다. 규약은 `scripts/check-changesets.mjs`가 강제한다.

- 본문에 `Refs:` 줄로 관련 `WP-###` / `FR-<AREA>-###` ID를 기재한다 (FR-DX-005 AC-2).
- `major` 변경은 본문에 마이그레이션 노트를 포함해야 등록된다 (FR-DX-005 AC-4, NFR-004). `Migration:` 줄로 시작하는 절을 쓴다. `## Migration` 제목도 통과하지만 CHANGELOG에서 버전 제목과 같은 단계로 렌더된다(CR-082 리허설).
- 파괴 변경 판정의 근거는 커밋 메시지가 아니라 `pnpm check:api`의 공개 API 리포트다 (ADR-008, ADR-010).
- `@conductor-by-89soone/tokens`·`@conductor-by-89soone/css`·`@conductor-by-89soone/react`는 1.0.0부터 `fixed` 그룹이다(FR-DX-006 AC-7, CR-099). 한 패키지만 changeset을 가져도 세 패키지가 같은 번호로 함께 오르고, 변경이 없는 패키지의 CHANGELOG에는 그 버전 제목만 남는다 (FR-DX-005 AC-3). 0.x 동안은 `linked`였다.

예시:

```md
---
"@conductor-by-89soone/react": minor
---

Add `NavList.renderBadge` slot for consumer-owned unread counters.

Refs: WP-023 FR-CMP-009
```
