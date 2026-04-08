# Task: 01-establish-monorepo-root-with-npm-workspaces-web--backend

## Feature: backend-folder-prisma-postgres

## Dependencies

_None_

## Plan Section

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
