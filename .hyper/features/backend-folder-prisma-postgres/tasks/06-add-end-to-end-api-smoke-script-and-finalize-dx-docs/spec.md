# Task: 06-add-end-to-end-api-smoke-script-and-finalize-dx-docs

## Feature: backend-folder-prisma-postgres

## Dependencies

- **5. Implement diary, mood, and AI summary REST modules** (05-implement-diary-mood-and-ai-summary-rest-modules)

## Plan Section

### 6. Add end-to-end API smoke script and finalize DX docs

**Depends on**: 5

**Files:**
- Create: `backend/scripts/smoke.sh`
- Create: `backend/src/plugins/error-handler.ts`
- Create: `backend/src/plugins/cors.ts`
- Modify: `backend/src/app.ts`
- Modify: `backend/README.md`
- Modify: `README.md` (root)

**What to do**:
- Step 1: Add centralized error handler and CORS for web dev origin.
- Step 2: Implement `backend/scripts/smoke.sh` full scenario:
  - register/login
  - create diary entry
  - attach mood
  - upsert AI summary
  - list diary by date range with pagination
- Step 3: Make script strict (`set -euo pipefail`) and fail fast on assertions.
- Step 4: Document full local runbook:
  - DB up/wait
  - migrate + seed
  - run backend + web
  - run smoke script

**Must NOT do**:
- Không để README mâu thuẫn với script thực tế.
- Không phụ thuộc thao tác manual không thể script hóa.

**References**:
- `web/package.json:1-33` for frontend dev command alignment.

**Verify**:
- [ ] Run: `npm run build` (root) → expected: web + backend build pass.
- [ ] Run: `npm run lint` (root) → expected: all workspace lint pass.
- [ ] Run: `bash backend/scripts/smoke.sh` → expected: prints `SMOKE_OK` and exits 0.
- [ ] Run: `bash backend/scripts/db-down.sh` → expected: local postgres container stops/removes cleanly.

## Task Type

modification
