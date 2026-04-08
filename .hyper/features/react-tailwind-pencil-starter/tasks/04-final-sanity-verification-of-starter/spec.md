# Task: 04-final-sanity-verification-of-starter

## Feature: react-tailwind-pencil-starter

## Dependencies

- **3. add-pencil-ready-starter-ui-and-docs** (03-add-pencil-ready-starter-ui-and-docs)

## Plan Section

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
- 03-add-pencil-ready-starter-ui-and-docs: Replaced web/src/App.tsx with a minimal Tailwind-based starter screen including the Pencil Starter title and required subtitle. Updated web/src/index.css with small global resets and rewrote web/README.md with run/build/lint commands plus where-to-edit guidance. Verified: `npm run build`, `timeout 20s npm run dev -- --host 0.0.0.0 --port 4173`, and `npm run lint` in web/ all exited cleanly (dev output showed Local http://localhost:4173/).
