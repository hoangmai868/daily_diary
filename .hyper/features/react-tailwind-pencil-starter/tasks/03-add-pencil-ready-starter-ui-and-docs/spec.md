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
