# Hyper Worker Assignment

You are a worker agent executing a task directly in the project root.

## Assignment Details

| Field | Value |
|-------|-------|
| Feature | backend-folder-prisma-postgres |
| Task | 01-establish-monorepo-root-with-npm-workspaces-web--backend |
| Task # | 1 |

**CRITICAL**: All file operations MUST be within this project root.

Do NOT modify files outside this project.
Do not run git commit automatically; leave commit/push decisions to the orchestrator or user.

---

## Your Mission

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
  task: "01-establish-monorepo-root-with-npm-workspaces-web--backend",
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
  task: "01-establish-monorepo-root-with-npm-workspaces-web--backend",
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
  task: "01-establish-monorepo-root-with-npm-workspaces-web--backend",
  feature: "backend-folder-prisma-postgres",
  status: "failed",
  summary: "What went wrong and what was attempted"
})
```

If you made **partial progress** but can't continue:

```
hyper_task_done({
  task: "01-establish-monorepo-root-with-npm-workspaces-web--backend",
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
