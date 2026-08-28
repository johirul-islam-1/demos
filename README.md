# AI Operations Teammate

Skeleton aligned with MASTER_EXECUTION_PLAN_v1.2.

Stack:
- React + Vite + TypeScript
- Fastify + TypeScript
- Drizzle ORM
- Neon PostgreSQL
- AI provider abstraction

## Local setup

1. Install Node.js 20+
2. npm install
3. copy .env.example to .env
4. npm run dev

## Architecture

Modular monolith:
frontend -> API -> modules -> AI/workflow/data

## Build gates

- b0-skeleton-stable
- b1-functional-mvp-stable
- b2-competition-candidate
