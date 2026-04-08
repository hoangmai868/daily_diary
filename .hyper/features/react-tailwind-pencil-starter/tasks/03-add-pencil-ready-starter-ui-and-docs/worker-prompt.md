# Hyper Worker Assignment

You are a worker agent executing a task directly in the project root.

## Assignment Details

| Field | Value |
|-------|-------|
| Feature | react-tailwind-pencil-starter |
| Task | 03-add-pencil-ready-starter-ui-and-docs |
| Task # | 3 |

**CRITICAL**: All file operations MUST be within this project root.

Do NOT modify files outside this project.
Do not run git commit automatically; leave commit/push decisions to the orchestrator or user.

---

## Your Mission

# Task: 03-add-pencil-ready-starter-ui-and-docs

## Feature: react-tailwind-pencil-starter

## Dependencies

- **2. install-and-configure-tailwind-css-for-vite** (02-install-and-configure-tailwind-css-for-vite)

## Plan Section

### 3. Add Pencil-ready starter UI and docs

**Depends on**: 2

**Files:**
- Modify: `web/src/App.tsx`
- Modify: `web/src/index.css`
- Create: `web/README.md`

**What to do**:
- Step 1: Replace default Vite content with minimal Tailwind-based starter screen.
- Step 2: UI text must include:
  - Title: `Pencil Starter`
  - Subtitle: `React + Tailwind setup is ready for Pencil workflows.`
- Step 3: Keep component surface simple (single `App` component, no extra abstractions/YAGNI).
- Step 4: Add `web/README.md` with run/build commands and brief note on where to start editing.

**Must NOT do**:
- Không thêm routing, API calls, hoặc state management.
- Không tạo nhiều component không cần thiết.

**References**:
- `skills-lock.json:1-40` — repo currently has no frontend docs; starter README is needed for quick onboarding.

**Verify**:
- [ ] Run: `npm run build` (in `web/`) → expected: exit code 0.
- [ ] Run: `timeout 20s npm run dev -- --host 0.0.0.0 --port 4173` (in `web/`) → expected: output contains `Local:` and `http://localhost:4173/`.
- [ ] Run: `npm run lint` (in `web/`) → expected: exit code 0.

## Task Type

modification

## Context

## discovery-notes

# Discovery Notes

## Original Request
- "Khởi tạo project React Tailwind để dùng với Pencil"

## Interview Summary
- Package manager: Vite + npm
- Project location: create under `web/` subdirectory
- Language: TypeScript
- Linting: keep Vite default ESLint setup

## Research Findings
- `./` currently contains only `diary/`, `diary.pen`, `skills-lock.json` (no existing React app scaffold).
- `skills-lock.json:1-40` confirms repo currently stores skill metadata only, no JS runtime/tooling config.
- `.hyper/features/react-tailwind-pencil-starter/feature.json:1-5` feature is in planning state.

## Constraints / Assumptions
- No existing frontend architecture to preserve.
- We should keep current files untouched and create isolated scaffold in `web/`.
- Use latest stable Vite React+TS template and current Tailwind setup compatible with Vite.

## Completed Tasks

- 01-scaffold-react--ts-app-in-web: Scaffolded a Vite React TypeScript app under web/ using npm create vite and installed dependencies, adding the generated Vite config, tsconfigs, src/App.tsx, src/main.tsx, and eslint config. Verified build output and dist/index.html existence, and ran lint in web/. Commands run: npm run build, test -f dist/index.html, npm run lint.
- 02-install-and-configure-tailwind-css-for-vite: Installed Tailwind tooling (tailwindcss and @tailwindcss/vite), wired Tailwind Vite plugin in web/vite.config.ts, and replaced default Vite CSS with Tailwind import in web/src/index.css to remove starter noise. Verification: `npm run build` and `timeout 20s npm run dev -- --host 0.0.0.0 --port 4173` (both in web/) ran successfully with expected output.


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
  task: "03-add-pencil-ready-starter-ui-and-docs",
  feature: "react-tailwind-pencil-starter",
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
  task: "03-add-pencil-ready-starter-ui-and-docs",
  feature: "react-tailwind-pencil-starter",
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
  task: "03-add-pencil-ready-starter-ui-and-docs",
  feature: "react-tailwind-pencil-starter",
  status: "failed",
  summary: "What went wrong and what was attempted"
})
```

If you made **partial progress** but can't continue:

```
hyper_task_done({
  task: "03-add-pencil-ready-starter-ui-and-docs",
  feature: "react-tailwind-pencil-starter",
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
