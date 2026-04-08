# Backend

Fastify + TypeScript service for Daily Diary.

## Scripts

- `npm run -w backend dev`
- `npm run -w backend build`
- `npm run -w backend start`
- `npm run -w backend lint`
- `npm run -w backend test`
- `npm run -w backend prisma:generate`
- `npm run -w backend prisma:migrate`
- `npm run -w backend prisma:seed`
- `npm run -w backend prisma:studio`

## Environment

Copy `.env.example` to `.env` and adjust values as needed.

## Local PostgreSQL

1. Start the local database:
   - `bash backend/scripts/db-up.sh`
2. Wait until it is ready:
   - `bash backend/scripts/db-wait.sh`
3. Apply migrations:
   - `npm run -w backend prisma:migrate`
4. Seed data:
   - `npm run -w backend prisma:seed`
5. Stop the database:
   - `bash backend/scripts/db-down.sh`
