# Hyper Worker Assignment

You are a worker agent executing a task directly in the project root.

## Assignment Details

| Field | Value |
|-------|-------|
| Feature | backend-folder-prisma-postgres |
| Task | 02-scaffold-backend-fastify-typescript-app--linttest-baseline |
| Task # | 2 |

**CRITICAL**: All file operations MUST be within this project root.

Do NOT modify files outside this project.
Do not run git commit automatically; leave commit/push decisions to the orchestrator or user.

---

## Your Mission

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
  task: "02-scaffold-backend-fastify-typescript-app--linttest-baseline",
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
  task: "02-scaffold-backend-fastify-typescript-app--linttest-baseline",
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
  task: "02-scaffold-backend-fastify-typescript-app--linttest-baseline",
  feature: "backend-folder-prisma-postgres",
  status: "failed",
  summary: "What went wrong and what was attempted"
})
```

If you made **partial progress** but can't continue:

```
hyper_task_done({
  task: "02-scaffold-backend-fastify-typescript-app--linttest-baseline",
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
