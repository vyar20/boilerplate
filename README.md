# Boilerplate

A Fullstack boilerplate built with [Bun](https://bun.com/) + [Hono](https://hono.dev/) + [Vite + React](https://vite.dev/).  
This repo provides reuseable foundation to build modern application without setting up authentication, database, shared utilities, etc.  
You can focus on build something instead of spent your time on build everything from scratch.  
Feel free to fork or clone this repo.

## Table Of Content

- [Architecture](#architecture)
- [Folder Structure](#folder-structure)
- [Feature](#feature)
- [Environtment Variables](#environtment-variables)
- [Prerequisite](#prerequisite)
- [How To Guide](#how-to-guide)
- [License](#license)

## Folder Structure

```
root/
|-  apps/
|   |-  backend/
|   |-  web/
|-  pkg/
|   |-  api/
|   |-  auth/
|   |-  config/
|   |-  db/
|   |-  env/
|   |-  react/
|   |-  utils/
|   |-  validation/
|-  .env.example
|-  .gitignore
|-  bun.lock
|-  package.json
|-  README.md
```

## Architecture

| Area          | Description                                                                  |
| ------------- | ---------------------------------------------------------------------------- |
| Runtime       | [Bun](https://bun.com/)                                                      |
| Backend       | [Hono](https://hono.dev/)                                                    |
| Frontend(Web) | [Vite + React](https://vite.dev/)                                            |
| Auth          | [Better-Auth](https://better-auth.com/)                                      |
| Database      | [Postgresql](https://www.postgresql.org/)                                    |
| Database ORM  | [Prisma](https://www.prisma.io/orm)                                          |
| Validation    | [Zod](https://zod.dev/)                                                      |
| UI(Web)       | [Tailwindcss](https://tailwindcss.com/) + [ShadcnUI](https://ui.shadcn.com/) |
| Fetching      | [@Tanstack/React-Query](https://tanstack.com/query/latest)                   |
| Table         | [@Tanstack/React-Table](https://tanstack.com/table/latest)                   |

## Feature

- `Single PORT Backend & Frontend`: Develop your app on single PORT on development and production.
- `Authorization🔒`: Built on top Better-Auth with Email + Password + Social Provider (Google, Twitter/X, Github, etc).
- `Modular Utility⚙️`: Ready to used utility accrossed multiple application.
- `RPC🔗`: End-to-end Type Safe APIs.
- `Environtment Guard🛡️`: Environtment Guard built with [Zod](https://zod.dev/) that will stop the app if environtment requirement not met.

## Environtment Variables

```dotenv
PORT=3000
DATABASE_URL=postgresql://postgres@localhost:5432/<your-database-name>
BETTER_AUTH_BASE_URL=http://localhost:$PORT
BETTER_AUTH_SECRET=some-secret-with-min-32-chars-length
```

## Prerequisite

- [Bun](https://bun.com/)
- [Postgresql](https://www.postgresql.org/)

## How To Guide

### 1. Clone Or Fork Repo

Clone or fork this repo.

```bash
git clone https://github.com/vyar20/boilerplate.git
git fork https://github.com/vyar20/boilerplate.git
```

### 2. Setup Environtment Variable

Setup Environtment Variable by following example [Environtment Variable](#environtment-variables).

```bash
cp .env.example .env
```

### 3. Install dependency

```bash
bun install --frozen-lockfile
```

### 4. Push & Generate Prisma Schema

```bash
bun run db:push
bun run db:gen
```

### 5. Start Development Mode

```bash
bun run dev
```

### 6. Testing, Linting, And TypeCheck Your Codebase

```bash
bun run lint
bun run test
bun run typecheck
```

### 7. Build Your App

```bash
bun run build
```

### 8. Start Production Mode

```bash
bun run start
```

## License
