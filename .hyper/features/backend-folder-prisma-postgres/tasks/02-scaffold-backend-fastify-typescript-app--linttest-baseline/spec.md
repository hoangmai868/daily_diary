# Task: 02-scaffold-backend-fastify-typescript-app--linttest-baseline

## Feature: backend-folder-prisma-postgres

## Dependencies

- **1. establish-monorepo-root-with-npm-workspaces-web--backend** (01-establish-monorepo-root-with-npm-workspaces-web--backend)

## Plan Section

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

## Task Type

greenfield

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
