# Google Calendar Clone

A minimal Google Calendar clone built with Next.js (App Router), React, TypeScript, and Drizzle ORM using Neon (serverless Postgres). This repo demonstrates storing and querying events from a Neon database and serving pages via Next.js.

## Screenshot
![screenshot](./public/screenshot.png)

## Features
- Create, read, update, delete calendar events
- Drizzle ORM + Neon (serverless) for DB access
- Next.js App Router with server components
- Example database initialization script

## Prerequisites
- Node.js 18+ and npm
- A Neon (Postgres) database and connection URL
- Git (optional)

## Setup

1. Install dependencies
```powershell
npm install
```

2. Place environment file
- Create a `.env.local` in the project root (not inside `public/`) with:
```
DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require
```
- Do NOT commit `.env.local` to source control.

3. Initialize the database
- Option A: Run the provided Node script (ensure `.env.local` is in project root)
```powershell
node ./scripts/init-db.js
```
- Option B: Run SQL in Neon dashboard / psql:
```sql
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  start timestamptz NOT NULL,
  end timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
```

4. Start dev server
```powershell
npm run dev
```

## Common issues
- "'next' is not recognized": run `npm install` and retry.
- `No DATABASE_URL found`: move `.env.local` to project root or set environment variable.
- `relation "events" does not exist`: run the DB init script or create the `events` table manually.

## Scripts
- `npm run dev` — start dev server
- `node ./scripts/init-db.js` — create required DB table(s)

## License
MIT
