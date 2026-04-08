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