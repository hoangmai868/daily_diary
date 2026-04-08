# Task: 03-add-local-postgresql-bootstrap--prisma-schemamigrationseed

## Feature: backend-folder-prisma-postgres

## Dependencies

- **2. scaffold-backend-fastify-typescript-app--linttest-baseline** (02-scaffold-backend-fastify-typescript-app--linttest-baseline)

## Plan Section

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

## Task Type

modification

## Context

## discovery-notes

# Discovery Notes

## Original Request
- "lập plan cụ thể để tạo thư mục backend ngang hàng với web, chứa tất cả nội dung backend"

## Interview Summary
- Backend framework: Fastify + TypeScript
- Auth strategy: Email/Password + Google + JWT session
- API style: REST versioned at `/api/v1`
- Repo strategy: npm workspaces at root to manage `web/` + `backend/`
- Database: Prisma + PostgreSQL
- Domain: diary + mood + AI analysis summary
- Diary entries: allow multiple entries per day
- Migration strategy: include Prisma migrate + seed sample data

## Research Findings
- `web/package.json:1-33`: existing frontend app under `web/` uses npm, Vite, TypeScript, Tailwind; no monorepo root workspace config yet.
- Current repo has no `backend/` directory and no shared root `package.json` workspace orchestration.

## Constraints / Assumptions
- Keep `web/` working while introducing `backend/` sibling folder.
- Backend should be self-contained under `backend/` with clear module boundaries.
- Avoid over-engineering beyond requested auth + diary/mood/AI summary core.

## Completed Tasks

- 01-establish-monorepo-root-with-npm-workspaces-web--backend: Created root package.json, .gitignore, and README.md to establish npm workspaces with web/backend scripts, and added a minimal backend/package.json so npm install succeeds. Updated CalendarScreen to resolve lint warnings encountered during verification. Verification: npm install, npm run -w web build, npm run -w web lint (pass).
- 02-scaffold-backend-fastify-typescript-app--linttest-baseline: Created backend scaffold: package.json scripts/deps, tsconfig/eslint/vitest configs, env config, Fastify app/server, health test, .env.example, README, and placeholder plugins/modules folders. Build/lint/test pass (npm run -w backend build/lint/test). Dev server on default 3000 failed due to port in use; reran with env PORT=3001 and saw "Server listening" output.
