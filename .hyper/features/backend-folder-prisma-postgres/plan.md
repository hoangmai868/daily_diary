# Backend Folder + Prisma PostgreSQL Foundation

## Discovery

### Original Request
- "lập plan cụ thể để tạo thư mục backend ngang hàng với web, chứa tất cả nội dung backend"

### Interview Summary
- Backend framework: **Fastify + TypeScript**
- Auth strategy: **Email/Password + Google + JWT session**
- API style: **REST versioned `/api/v1`**
- Repo structure: **npm workspaces at root** (`web/` + `backend/`)
- DB stack: **Prisma + PostgreSQL**
- Domain: **diary + mood + AI analysis summary**
- Diary policy: **allow multiple entries per day**
- Migration: **include Prisma migrate + seed sample**

### Research Findings
- `web/package.json:1-33`: frontend is already Vite+TS under `web/`, npm-based; scripts are local to web only.
- `web/package.json:1-33`: no root-level monorepo workspace orchestration exists yet.

---

## Non-Goals (What we're NOT building)
- Không build full production OAuth callback-exchange flow end-to-end (token exchange thực với Google servers).
- Không triển khai background jobs/queue cho AI analysis.
- Không thêm Redis, message broker, hoặc CQRS/event sourcing.
- Không viết full e2e test UI cho `web/` trong phase này.
- Không triển khai deployment infra (Docker Compose production, CI/CD pipelines).
- Không triển khai Swagger/OpenAPI trong phase này.

---

## Ghost Diffs (Alternatives considered, rejected)
- **Express thay Fastify** → rejected vì user chọn Fastify.
- **Mỗi app độc lập, không workspace** → rejected vì user muốn npm workspaces root.
- **Single diary entry/day unique constraint** → rejected vì user xác nhận cho phép nhiều entry/ngày.
- **GraphQL** → rejected vì user chọn REST versioned.
- **Optional Swagger now** → rejected để tránh scope ambiguity; tài liệu API dùng README + smoke scripts.

---

## Tasks

### 1. Establish monorepo root with npm workspaces (`web` + `backend`)

**Depends on**: none

**Files:**
- Create: `package.json` (root workspace manifest)
- Create: `.gitignore` (root-level for monorepo artifacts)
- Create: `README.md` (root runbook for workspace)
- Modify: `web/package.json:1-33` (align scripts if needed for workspace compatibility)

**What to do**:
- Step 1: Create root `package.json` with:
  - `private: true`
  - `workspaces: ["web", "backend"]`
  - scripts:
    - `dev:web`: `npm run -w web dev`
    - `dev:backend`: `npm run -w backend dev`
    - `build`: `npm run -w web build && npm run -w backend build`
    - `lint`: `npm run -w web lint && npm run -w backend lint`
    - `test`: `npm run -w backend test`
- Step 2: Add root `.gitignore` entries for:
  - `node_modules/`, `**/node_modules/`, `**/dist/`, `**/.env`, `**/.env.*`, `backend/prisma/dev.db*` (if fallback sqlite used locally during tests)
- Step 3: Add root `README.md` with command matrix for workspace-level dev/build/lint/test.
- Step 4: Ensure `web/package.json` scripts keep working with workspace invocation.

**Must NOT do**:
- Không di chuyển code frontend khỏi `web/`.
- Không đổi package manager sang pnpm/yarn.

**References**:
- `web/package.json:1-33` — current scripts and deps baseline for integrating workspace commands.

**Verify**:
- [ ] Run: `npm install` (root) → expected: exit code 0 and root `package-lock.json` created/updated.
- [ ] Run: `npm run -w web build` → expected: exit code 0.
- [ ] Run: `npm run -w web lint` → expected: exit code 0.

### 2. Scaffold backend Fastify TypeScript app + lint/test baseline

**Depends on**: 1

**Files:**
- Create: `backend/package.json`
- Create: `backend/tsconfig.json`
- Create: `backend/eslint.config.js`
- Create: `backend/vitest.config.ts`
- Create: `backend/src/server.ts`
- Create: `backend/src/app.ts`
- Create: `backend/src/plugins/` (folder)
- Create: `backend/src/modules/` (folder)
- Create: `backend/src/config/env.ts`
- Create: `backend/.env.example`
- Create: `backend/README.md`
- Create: `backend/test/health.test.ts`

**What to do**:
- Step 1: Create backend package with scripts:
  - `dev`: `tsx watch src/server.ts`
  - `build`: `tsc -p tsconfig.json`
  - `start`: `node dist/server.js`
  - `lint`: `eslint .`
  - `test`: `vitest run`
  - `test:watch`: `vitest`
  - placeholder prisma scripts (wired in Task 3)
- Step 2: Install exact toolchain:
  - runtime: `fastify`, `zod`, `dotenv`
  - dev: `typescript`, `tsx`, `vitest`, `@types/node`, `eslint`, `typescript-eslint`, `@eslint/js`
- Step 3: Implement app bootstrap:
  - `src/app.ts`: create Fastify instance + register routes/plugins
  - `src/server.ts`: start app using `PORT` + `HOST`
- Step 4: Add endpoints:
  - `GET /health` returns `{ status: "ok" }`
  - prepare route prefix `/api/v1`
- Step 5: Add one health test verifying `/health` 200.

**Must NOT do**:
- Không nhúng business logic vào `server.ts`.
- Không hardcode secrets; dùng env variables.

**References**:
- `web/package.json:1-33` (workspace baseline)

**Verify**:
- [ ] Run: `npm run -w backend build` → expected: exit code 0.
- [ ] Run: `npm run -w backend lint` → expected: exit code 0.
- [ ] Run: `npm run -w backend test` → expected: output contains `1 passed` (or more) and exit code 0.
- [ ] Run: `timeout 20s npm run -w backend dev` → expected: output contains `listening` and no crash before timeout.

### 3. Add local PostgreSQL bootstrap + Prisma schema/migration/seed

**Depends on**: 2

**Files:**
- Create: `backend/prisma/schema.prisma`
- Create: `backend/prisma/seed.ts`
- Create: `backend/src/lib/prisma.ts`
- Create: `backend/scripts/db-up.sh`
- Create: `backend/scripts/db-down.sh`
- Create: `backend/scripts/db-wait.sh`
- Create: `backend/prisma/migrations/` (generated)
- Modify: `backend/.env.example`
- Modify: `backend/package.json`
- Modify: `backend/README.md`

**What to do**:
- Step 1: Add `.env.example` values:
  - `DATABASE_URL="postgresql://postgres:postgres@localhost:5432/diary_dev?schema=public"`
  - `PORT=3000`, `HOST=0.0.0.0`, JWT placeholders
- Step 2: Add local DB scripts:
  - `db-up.sh`: run postgres container (e.g. `docker run --name diary-postgres ... -p 5432:5432`)
  - `db-wait.sh`: wait until DB responds (`pg_isready` via container or retry SQL)
  - `db-down.sh`: stop/remove local container
- Step 3: Configure Prisma datasource for PostgreSQL using `DATABASE_URL`.
- Step 4: Implement domain models:
  - `User`, `Account`, `Session`
  - `DiaryEntry` (multiple entries/day allowed: **no** unique `[userId, entryDate]`)
  - `MoodLog`, `AIAnalysis` (summary-focused fields only)
- Step 5: Add indexes:
  - diary: `[userId, entryDate]`, `[userId, createdAt]`
  - auth lookup indexes and composite provider unique
- Step 6: Add prisma scripts in `backend/package.json`:
  - `prisma:generate`, `prisma:migrate`, `prisma:seed`, `prisma:studio`
- Step 7: Create initial migration with `prisma migrate dev --name init` and implement seed dataset.

**Must NOT do**:
- Không lưu raw AI prompt/response ở phase này.
- Không thêm bảng không thuộc scope core.

**References**:
- `backend/src/config/env.ts` from Task 2 for env loading.

**Verify**:
- [ ] Run: `bash backend/scripts/db-up.sh && bash backend/scripts/db-wait.sh` → expected: DB reachable on `localhost:5432`.
- [ ] Run: `cp backend/.env.example backend/.env` → expected: exit code 0.
- [ ] Run: `npm run -w backend prisma:generate` → expected: Prisma Client generated.
- [ ] Run: `npm run -w backend prisma:migrate` → expected: migration applied successfully.
- [ ] Run: `npm run -w backend prisma:seed` → expected: seed completes without errors.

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

### 5. Implement diary, mood, and AI summary REST modules

**Depends on**: 4

**Files:**
- Create: `backend/src/modules/diary/diary.route.ts`
- Create: `backend/src/modules/diary/diary.service.ts`
- Create: `backend/src/modules/diary/diary.schema.ts`
- Create: `backend/src/modules/diary/diary.test.ts`
- Create: `backend/src/modules/mood/mood.route.ts`
- Create: `backend/src/modules/mood/mood.service.ts`
- Create: `backend/src/modules/mood/mood.schema.ts`
- Create: `backend/src/modules/analysis/analysis.route.ts`
- Create: `backend/src/modules/analysis/analysis.service.ts`
- Create: `backend/src/modules/analysis/analysis.schema.ts`
- Modify: `backend/src/app.ts`

**What to do**:
- Step 1: Diary endpoints (`/api/v1/diary`):
  - `POST /`, `GET /` (date range + pagination), `GET /:id`, `PATCH /:id`, `DELETE /:id`
- Step 2: Mood endpoints (`/api/v1/moods`):
  - upsert mood per diary entry, list mood timeline
- Step 3: Analysis endpoints (`/api/v1/analysis`):
  - upsert summary per entry, fetch by entry id
- Step 4: Enforce user ownership guard on all protected resources.

**Must NOT do**:
- Không cho phép truy cập/chỉnh sửa entry của user khác.
- Không thêm AI orchestration queue.

**References**:
- `backend/prisma/schema.prisma` (Task 3)
- auth guard plugin (Task 4)

**Verify**:
- [ ] Run: `npm run -w backend test` → expected: diary/mood/analysis tests pass.
- [ ] Run: `bash backend/scripts/auth-smoke.sh` → expected: still passes after module integration.

### 6. Add end-to-end API smoke script and finalize DX docs

**Depends on**: 5

**Files:**
- Create: `backend/scripts/smoke.sh`
- Create: `backend/src/plugins/error-handler.ts`
- Create: `backend/src/plugins/cors.ts`
- Modify: `backend/src/app.ts`
- Modify: `backend/README.md`
- Modify: `README.md` (root)

**What to do**:
- Step 1: Add centralized error handler and CORS for web dev origin.
- Step 2: Implement `backend/scripts/smoke.sh` full scenario:
  - register/login
  - create diary entry
  - attach mood
  - upsert AI summary
  - list diary by date range with pagination
- Step 3: Make script strict (`set -euo pipefail`) and fail fast on assertions.
- Step 4: Document full local runbook:
  - DB up/wait
  - migrate + seed
  - run backend + web
  - run smoke script

**Must NOT do**:
- Không để README mâu thuẫn với script thực tế.
- Không phụ thuộc thao tác manual không thể script hóa.

**References**:
- `web/package.json:1-33` for frontend dev command alignment.

**Verify**:
- [ ] Run: `npm run build` (root) → expected: web + backend build pass.
- [ ] Run: `npm run lint` (root) → expected: all workspace lint pass.
- [ ] Run: `bash backend/scripts/smoke.sh` → expected: prints `SMOKE_OK` and exits 0.
- [ ] Run: `bash backend/scripts/db-down.sh` → expected: local postgres container stops/removes cleanly.