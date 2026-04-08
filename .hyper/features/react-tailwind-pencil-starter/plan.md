# React Tailwind Pencil Starter

## Discovery

### Original Request
- "Khởi tạo project React Tailwind để dùng với Pencil"

### Interview Summary
- Package manager: **Vite + npm**
- Project location: **`web/` subdirectory**
- Language: **TypeScript**
- Linting: **keep Vite default ESLint setup**

### Research Findings
- `skills-lock.json:1-40`: Repository currently has skills metadata only; no existing JS app/tooling baseline.
- `.hyper/features/react-tailwind-pencil-starter/feature.json:1-5`: Feature is in planning state.

---

## Non-Goals (What we're NOT building)
- Không cấu hình backend/API.
- Không thêm state management framework (Redux/Zustand).
- Không thêm UI library (MUI/Chakra/shadcn).
- Không cấu hình deployment pipeline.
- Không chỉnh sửa `diary.pen` hay các file diary hiện có.

---

## Ghost Diffs (Alternatives considered, rejected)
- **Tạo app ở root repo** → rejected để tránh trộn với file diary hiện có.
- **Dùng JavaScript template** → rejected theo quyết định dùng TypeScript.
- **Dùng Next.js thay Vite** → rejected vì yêu cầu starter nhẹ, nhanh cho Pencil.

---

## Tasks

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

### 4. Final sanity verification of starter

**Depends on**: 3

**Files:**
- Modify: none (verification only)

**What to do**:
- Step 1: Execute final lint/build sequence from `web/`.
- Step 2: Execute final dev-server smoke check using timeout.
- Step 3: Capture key command outputs in task summary for handoff.

**Must NOT do**:
- Không introduce new changes during verification unless fixing failing checks.

**References**:
- `web/package.json` scripts created in tasks 1-2.

**Verify**:
- [ ] Run: `npm run lint && npm run build` (in `web/`) → expected: both exit code 0.
- [ ] Run: `timeout 20s npm run dev -- --host 0.0.0.0 --port 4173` (in `web/`) → expected: output contains `Local:` and `http://localhost:4173/`, then timeout terminates process.