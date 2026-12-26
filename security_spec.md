# 8x8 Dragons Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Strict Ownership & PII Isolation**: Only `request.auth.uid == userId` with `request.auth.token.email_verified == true` may read, create, or update `/users/{userId}` or `/users/{userId}/saves/{saveId}`. No user may list `/users`.
2. **Identity Integrity**: `data.uid` must equal `request.auth.uid` on create and remain immutable on update.
3. **Temporal Integrity**: `createdAt == request.time` on create and immutable on update; `updatedAt == request.time` on create and update.
4. **Master Gate**: `/users/{userId}/saves/{saveId}` writes verify that the parent `/users/{userId}` document exists.
5. **Strict Key & Size Bounds**: Every write validates exact allowed keys via `hasAll`/`hasOnly` on create and `affectedKeys().hasOnly(...)` on update. Strings have explicit max `.size()` bounds. Arrays `pvpTeam` and `pvpTeamDef` are capped at `.size() <= 3`. `unlockedPets` map is capped at `.size() <= 10`.
6. **Valid Game Values**: `selectedHero` is strictly `'helaine'` or `'ban'`. `lang` is strictly `'en'`, `'tr'`, `'de'`, or `'fr'`. `heroLevel` is in `1..100`. Numeric counters are non-negative integers within finite caps.
7. **Immutable Save Slot**: Only `saveId == 'main'` is allowed in `/users/{userId}/saves/{saveId}`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)
1. Unauthenticated read of `/users/alice`.
2. Authenticated user `bob` reading `/users/alice` (PII theft).
3. Authenticated user `bob` listing `/users` (user enumeration).
4. `alice` creating `/users/alice` with `email_verified: false` (spoofed unverified email).
5. `alice` creating `/users/alice` with shadow field `isAdmin: true` (privilege escalation).
6. `alice` creating `/users/alice` with `uid: "bob"` (identity spoofing).
7. `alice` creating `/users/alice` with forged client timestamp `createdAt: "2020-01-01T00:00:00Z"`.
8. `alice` updating `/users/alice` to mutate `createdAt` or `uid` (immortal field tampering).
9. `alice` creating `/users/alice/saves/main` with `selectedHero: "hacker_god"` (invalid enum).
10. `alice` creating `/users/alice/saves/main` with `heroLevel: 9999` (out-of-range stat poisoning).
11. `alice` creating `/users/alice/saves/main` with `pvpTeam: ["a","b","c","d"]` (array overflow > 3).
12. `alice` creating `/users/alice/saves/arbitrary_1500_char_id` (path variable ID poisoning).
