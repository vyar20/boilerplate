import { env } from '@repo/env'
import { defineConfig } from 'prisma/config'

export default defineConfig({
  datasource: {
    url: env!.DATABASE_URL
  },
  schema: './prisma',
  migrations: {
    seed: 'bun run ../auth/src/seed.ts'
  }
})
