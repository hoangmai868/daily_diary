# Task: 04-implement-auth-module-emailpassword--google-account-link--jwt-session

## Feature: backend-folder-prisma-postgres

## Dependencies

- **3. Add local PostgreSQL bootstrap + Prisma schema/migration/seed** (03-add-local-postgresql-bootstrap--prisma-schemamigrationseed)

## Plan Section

### 4. Implement auth module (email/password + Google account link + JWT session)

**Depends on**: 3

**Files:**
- Create: `backend/src/modules/auth/auth.route.ts`
- Create: `backend/src/modules/auth/auth.service.ts`
- Create: `backend/src/modules/auth/auth.schema.ts`
- Create: `backend/src/modules/auth/auth.repository.ts`
- Create: `backend/src/modules/auth/auth.test.ts`
- Create: `backend/src/plugins/jwt.ts`
- Create: `backend/src/plugins/auth-guard.ts`
- Create: `backend/scripts/auth-smoke.sh`
- Modify: `backend/src/app.ts`
- Modify: `backend/src/config/env.ts`
- Modify: `backend/.env.example`

**What to do**:
- Step 1: Add password hashing utility (argon2 recommended).
- Step 2: Implement endpoints under `/api/v1/auth`:
  - `POST /register` (email/password)
  - `POST /login` (email/password)
  - `POST /google` (phase-scope link/login by providerAccountId + profile payload)
  - `POST /logout`
  - `GET /me` (protected)
- Step 3: Issue JWT access token + persist session row.
- Step 4: Add route schemas and unified error payload shape.
- Step 5: Implement `auth-smoke.sh` with concrete JSON payloads and automatic assertions:
  - register → expects `201`
  - login → expects `200` + `accessToken` present
  - me → expects `200` + user email matches

**Must NOT do**:
- Không triển khai full OAuth callback/token exchange với Google trong phase này.
- Không bỏ validation input.

**References**:
- `backend/prisma/schema.prisma` from Task 3.

**Verify**:
- [ ] Run: `npm run -w backend test` → expected: auth tests pass.
- [ ] Run: `bash backend/scripts/auth-smoke.sh` → expected: script prints `AUTH_SMOKE_OK` and exits 0.

## Task Type

modification
