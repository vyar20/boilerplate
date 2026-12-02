# Boilerplate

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

## Workspaces

- apps/*: Application
- pkg/*: Shared utility and config

## General Rules

- Follow existing project architecture.
- Prefer existing utilities over creating new ones.
- If needed to create utility create under pkg/utils/src/utils for client & pkg/utils/src/server-utils for server.
- If needed install library always priotize to install on the packages / apps it self, do not install on root if not gonna use on other package/apps.
- Avoid unnecessary dependencies.
- Avoid duplicated code.
- Keep implementations modular and reusable.
- Use TypeScript strict typing.
- Never use `any` unless absolutely necessary.
- Follow OWASP security recommendations.
- Always remove any claude meta data.

## apps/backend

Learn about hono on https://hono.dev/llms.txt.

## apps/frontend

rules for frontend:

- Always when call api used react query.
- Follow the example on @repo/react for query and mutation.
- Always used ShadCN Component. (Learn about shadcn on https://ui.shadcn.com/llms.txt.)

## Coding Convention

- Use kebab-case for filenames.
- Use camelCase for variables and functions.
- Use PascalCase for components and classes.
- Use named exports by default.
- Keep functions small and focused.

## Package Rules

- Use @repo/* aliases for internal packages.
- Shared configuration must come from @repo/config.
- Shared utilities must come from @repo/utils.
- Install dependencies in the package that uses them.

## Before Completing Tasks

- Run relevant lint checks.
- Run TypeScript checks.
- Run relevant tests.
- Verify that existing functionality is not broken.
- Report any checks that could not be completed.

## Pushing To Repo

- Make sure there's no Claude meta data before pushing anything to repo.
- Always create new branch based on feature / edit / anyhing related.
- Always create PR with testing task.
- Merge the branch with master branch
- Delete the branch after its merge

## Unclear prompt

If i gave you unclear prompt. Always create relevant Yes or No Question to help you understand anything i ask.
