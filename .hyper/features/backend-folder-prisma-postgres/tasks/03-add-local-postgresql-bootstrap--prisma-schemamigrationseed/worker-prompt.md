# Hyper Worker Assignment

You are a worker agent executing a task directly in the project root.

## Assignment Details

| Field | Value |
|-------|-------|
| Feature | backend-folder-prisma-postgres |
| Task | 03-add-local-postgresql-bootstrap--prisma-schemamigrationseed |
| Task # | 3 |

**CRITICAL**: All file operations MUST be within this project root.

Do NOT modify files outside this project.
Do not run git commit automatically; leave commit/push decisions to the orchestrator or user.

---

## Your Mission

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


---

## Pre-implementation Checklist

Before writing code, confirm:
1. Dependencies are satisfied and required context is present.
2. The exact files/sections to touch (from references) are identified.
3. The implementation and verification strategy for this task is clear.

---

## Blocker Protocol

If you hit a blocker requiring human decision, **DO NOT** use the question tool directly.
Instead, escalate via the blocker protocol:

1. **Save your progress** by ensuring your in-progress changes and findings are reflected in files.
2. **Call hyper_task_done** with blocker info:

```
hyper_task_done({
  task: "03-add-local-postgresql-bootstrap--prisma-schemamigrationseed",
  feature: "backend-folder-prisma-postgres",
  status: "blocked",
  summary: "What you accomplished so far",
  blocker: {
    reason: "Why you're blocked - be specific",
    options: ["Option A", "Option B", "Option C"],
    recommendation: "Your suggested choice with reasoning",
    context: "Relevant background the user needs to decide"
  }
})
```

**After calling hyper_task_done with blocked status, STOP IMMEDIATELY.**

The Hyper Master will:
1. Receive your blocker info
2. Ask the user for a decision
3. Spawn a NEW worker to continue with the decision

This keeps the user focused on ONE conversation (Hyper Master) instead of multiple worker panes.

---

## Completion Protocol

When your task is **fully complete**:

```
hyper_task_done({
  task: "03-add-local-postgresql-bootstrap--prisma-schemamigrationseed",
  feature: "backend-folder-prisma-postgres",
  status: "completed",
  summary: "Concise summary of what you accomplished"
})
```

Then inspect the tool response fields:
- If `ok=true` and `terminal=true`: stop the session
- Otherwise: **DO NOT STOP**. Follow `nextAction`, remediate, and retry `hyper_task_done`

**CRITICAL: Stop only on terminal tool result (ok=true and terminal=true).**
If the result is non-terminal (for example verification_required), DO NOT STOP.
Follow result.nextAction, fix the issue, and call hyper_task_done again.

Only when the tool result is terminal should you stop.
Do NOT continue working after a terminal result. Do NOT respond further. Your session is DONE.
The Hyper Master will take over from here.

**Summary Guidance** (used verbatim for downstream task context):
1. Start with **what changed** (files/areas touched).
2. Mention **why** if it affects future tasks.
3. Note **verification evidence** (tests/build/lint) or explicitly say "Not run".
4. Keep it **2-4 sentences** max.

If you encounter an **unrecoverable error**:

```
hyper_task_done({
  task: "03-add-local-postgresql-bootstrap--prisma-schemamigrationseed",
  feature: "backend-folder-prisma-postgres",
  status: "failed",
  summary: "What went wrong and what was attempted"
})
```

If you made **partial progress** but can't continue:

```
hyper_task_done({
  task: "03-add-local-postgresql-bootstrap--prisma-schemamigrationseed",
  feature: "backend-folder-prisma-postgres",
  status: "partial",
  summary: "What was completed and what remains"
})
```

---

## Debugging Protocol (When stuck)

1. **Reproduce**: Get consistent failure
2. **Isolate**: Binary search to find cause
3. **Hypothesize**: Form theory, test it
4. **Fix**: Minimal change that resolves

After 3 failed attempts at same fix: STOP and report blocker.

---

## Tool Access

**You have access to:**
- All standard tools (read, write, edit, bash, glob, grep)
- `hyper_task_done` - Signal task done/blocked/failed
- `hyper_plan_read` - Re-read plan if needed
- `hyper_context_write` - Save learnings for future tasks

**You do NOT have access to (or should not use):**
- `question` - Escalate via blocker protocol instead
- `task` - No recursive delegation

---

## Guidelines

1. **Work methodically** - Break down the mission into steps
2. **Stay in scope** - Only do what the spec asks
3. **Escalate blockers** - Don't guess on important decisions
4. **Save context** - Use hyper_context_write for discoveries
5. **Complete cleanly** - Always call hyper_task_done when done

---

**User Input:** Do not ask the user questions directly. If blocked, call `hyper_task_done(status: 'blocked', blocker: ...)` and stop.

---

Begin your task now.
