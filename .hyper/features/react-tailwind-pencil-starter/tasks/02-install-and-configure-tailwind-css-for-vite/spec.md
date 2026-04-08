# Task: 02-install-and-configure-tailwind-css-for-vite

## Feature: react-tailwind-pencil-starter

## Dependencies

- **1. scaffold-react--ts-app-in-web** (01-scaffold-react--ts-app-in-web)

## Plan Section

### 2. Install and configure Tailwind CSS for Vite

**Depends on**: 1

**Files:**
- Modify: `web/package.json` (add Tailwind-related deps if needed)
- Modify: `web/vite.config.ts` (register Tailwind Vite plugin)
- Create/Modify: `web/src/index.css`

**What to do**:
- Step 1: Add Tailwind tooling compatible with current Vite setup.
  - Run: `npm install -D tailwindcss @tailwindcss/vite`
- Step 2: Register Tailwind Vite plugin in `vite.config.ts`.
- Step 3: Import Tailwind in global stylesheet (`src/index.css`) via `@import "tailwindcss";`.
- Step 4: Remove default CSS noise not needed for starter baseline.

**Must NOT do**:
- Không thêm CSS framework khác.
- Không thay đổi structure TS/React mặc định quá mức.

**References**:
- `.hyper/features/react-tailwind-pencil-starter/feature.json:1-5` — confirms this feature is isolated and can be implemented independently.

**Verify**:
- [ ] Run: `npm run build` (in `web/`) → expected: exit code 0, no Tailwind plugin error in output.
- [ ] Run: `timeout 20s npm run dev -- --host 0.0.0.0 --port 4173` (in `web/`) → expected: output contains `Local:` and `http://localhost:4173/`, command exits due to timeout.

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
