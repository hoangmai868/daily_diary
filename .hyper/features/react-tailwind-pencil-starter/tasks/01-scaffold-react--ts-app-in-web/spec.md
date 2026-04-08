# Task: 01-scaffold-react--ts-app-in-web

## Feature: react-tailwind-pencil-starter

## Dependencies

_None_

## Plan Section

### 1. Scaffold React + TS app in `web/`

**Depends on**: none

**Files:**
- Create: `web/` (Vite scaffold files)
- Create: `web/package.json`
- Create: `web/vite.config.ts`
- Create: `web/tsconfig*.json`
- Create: `web/src/main.tsx`
- Create: `web/src/App.tsx`
- Create: `web/eslint.config.js` (or template-equivalent)

**What to do**:
- Step 1: Initialize Vite React TypeScript project in `web/` with npm.
  - Run: `npm create vite@latest web -- --template react-ts`
- Step 2: Install dependencies from generated `package.json`.
  - Run: `npm install` (in `web/`)
- Step 3: Ensure generated scripts exist (`dev`, `build`, `lint`, `preview`).

**Must NOT do**:
- Không tạo project ngoài `web/`.
- Không đổi package manager sang pnpm/yarn.

**References**:
- `skills-lock.json:1-40` — confirms repo has no existing frontend scaffold to integrate.

**Verify**:
- [ ] Run: `npm run build` (in `web/`) → expected: exit code 0.
- [ ] Run: `test -f dist/index.html` (in `web/`) → expected: exit code 0.
- [ ] Run: `npm run lint` (in `web/`) → expected: exit code 0.

## Task Type

greenfield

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
