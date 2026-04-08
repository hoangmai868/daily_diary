# Task: 05-implement-diary-mood-and-ai-summary-rest-modules

## Feature: backend-folder-prisma-postgres

## Dependencies

- **4. Implement auth module (email/password + Google account link + JWT session)** (04-implement-auth-module-emailpassword--google-account-link--jwt-session)

## Plan Section

### 5. Implement diary, mood, and AI summary REST modules

**Depends on**: 4

**Files:**
- Create: `backend/src/modules/diary/diary.route.ts`
- Create: `backend/src/modules/diary/diary.service.ts`
- Create: `backend/src/modules/diary/diary.schema.ts`
- Create: `backend/src/modules/diary/diary.test.ts`
- Create: `backend/src/modules/mood/mood.route.ts`
- Create: `backend/src/modules/mood/mood.service.ts`
- Create: `backend/src/modules/mood/mood.schema.ts`
- Create: `backend/src/modules/analysis/analysis.route.ts`
- Create: `backend/src/modules/analysis/analysis.service.ts`
- Create: `backend/src/modules/analysis/analysis.schema.ts`
- Modify: `backend/src/app.ts`

**What to do**:
- Step 1: Diary endpoints (`/api/v1/diary`):
  - `POST /`, `GET /` (date range + pagination), `GET /:id`, `PATCH /:id`, `DELETE /:id`
- Step 2: Mood endpoints (`/api/v1/moods`):
  - upsert mood per diary entry, list mood timeline
- Step 3: Analysis endpoints (`/api/v1/analysis`):
  - upsert summary per entry, fetch by entry id
- Step 4: Enforce user ownership guard on all protected resources.

**Must NOT do**:
- Không cho phép truy cập/chỉnh sửa entry của user khác.
- Không thêm AI orchestration queue.

**References**:
- `backend/prisma/schema.prisma` (Task 3)
- auth guard plugin (Task 4)

**Verify**:
- [ ] Run: `npm run -w backend test` → expected: diary/mood/analysis tests pass.
- [ ] Run: `bash backend/scripts/auth-smoke.sh` → expected: still passes after module integration.

## Task Type

modification
