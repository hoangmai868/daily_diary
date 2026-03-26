# AGENTS.md - Daily Diary Project

> Guidelines for AI coding agents working in this repository.

## Project Overview

Daily Diary is a Next.js 16 application for mood tracking and journaling with AI-powered empathy messages. Built with TypeScript, Prisma (PostgreSQL), Tailwind CSS 4, and deployed on Vercel.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5 (strict mode)
- **Database**: PostgreSQL via Prisma ORM
- **Styling**: Tailwind CSS 4
- **UI**: Framer Motion, Lucide React icons
- **AI**: Google Gemini API

## Build & Development Commands

```bash
npm install              # Install dependencies
npm run dev              # Development server
npm run build            # Production build
npm run start            # Start production server
npm run lint             # Linting

# Database
npx prisma generate      # Generate Prisma client
npx prisma db push       # Push schema to database
npx prisma migrate dev   # Create migration
```

## Testing

No test suite configured yet. When adding tests:

```bash
# Recommended: Vitest
npx vitest run path/to/file.test.ts     # Run single test
npx vitest run -t "pattern"             # Run by name pattern
npx vitest watch                        # Watch mode
```

## Project Structure

```
src/
├── app/
│   ├── actions/       # Server actions ("use server")
│   ├── api/           # API routes (route.ts files)
│   └── globals.css    # Global styles
├── components/        # React components
└── lib/               # Utility modules and clients
prisma/
└── schema.prisma      # Database schema
```

## Code Style Guidelines

### Imports

Order: React/Next.js → Third-party → Internal (`@/`) → Relative

```typescript
// Always use path aliases
import { prisma } from "@/lib/prisma";  // Good
import { prisma } from "../../lib/prisma";  // Bad
```

### TypeScript

- **Strict mode enabled** - handle all type errors
- **Explicit types** for function parameters and return types
- **Interfaces for objects**, type aliases for unions/primitives
- **Avoid `any`** - use `unknown` and narrow types

### Naming Conventions

| Element | Convention | Example |
|---------|------------|---------|
| Components | PascalCase | `DailyCheckIn.tsx` |
| Functions | camelCase | `fetchWeather()` |
| Constants | SCREAMING_SNAKE | `MOODS` |
| Types/Interfaces | PascalCase | `WeatherData` |
| Files (components) | PascalCase | `MoodTrackerZoom.tsx` |
| Files (utilities) | camelCase | `gemini.ts` |

### React Components

- Use function components with hooks
- Mark client components with `"use client"` at top
- Mark server actions with `"use server"` at top
- Default export for page components

### Server Actions

```typescript
"use server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function saveEntry(data: EntryInput) {
  const entry = await prisma.diaryEntry.create({ data });
  revalidatePath("/");
  return entry;
}
```

### API Routes

```typescript
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  // Handle request...
}
```

### Error Handling

- Use try-catch for async operations
- Provide fallback values for external API failures
- Log errors with `console.error()` for debugging
- Return user-friendly messages in Vietnamese

```typescript
try {
  return await externalApi.call();
} catch {
  console.error("API call failed");
  return "Có lỗi xảy ra, vui lòng thử lại.";
}
```

### Environment Variables

Never commit secrets. Required vars:
- `DATABASE_URL` - PostgreSQL connection
- `GEMINI_API_KEY` - Google Gemini API
- `OPENWEATHER_API_KEY` - Weather API
- `NEXT_PUBLIC_VAPID_PUBLIC_KEY` / `VAPID_PRIVATE_KEY` - Push notifications
- `UPLOADTHING_SECRET` / `UPLOADTHING_APP_ID` - File uploads
- `CRON_SECRET` - Cron job auth

### Prisma / Database

- Use singleton pattern (see `src/lib/prisma.ts`)
- Enable query logging only in development
- Use `cuid()` for IDs, `@updatedAt` for modifications

### Language

- UI text: **Vietnamese**
- Code comments: **English**
- Variable/function names: **English**

## Git Conventions

- **Commits**: conventional commits (feat, fix, chore, docs)
- **Branches**: `feature/`, `fix/`, `chore/` prefixes
- **Keep commits atomic**: one logical change per commit

## Common Patterns

### Geolocation with Error Handling
```typescript
const position = await new Promise<GeolocationPosition>((resolve, reject) =>
  navigator.geolocation.getCurrentPosition(resolve, reject)
);
```

### Conditional AI Messages
Only call AI API when user sentiment is negative - check keywords before making API calls.

### Blob URL Cleanup
Always clean up `URL.createObjectURL()` with `URL.revokeObjectURL()` in useEffect cleanup.
