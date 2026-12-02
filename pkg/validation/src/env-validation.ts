import { z } from 'zod'

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production'], {
    error: 'NODE_ENV should one of (development|production).'
  }),
  PORT: z.coerce.number({ error: 'PORT is required.' }),
  DATABASE_URL: z
    .url({ error: 'DATABASE_URL is required.' })
    .regex(/^postgres(:?ql)?:\/\//, {
      error: 'DATABASE_URL should start with (postgres|postgresql)://.'
    }),
  BETTER_AUTH_BASE_URL: z
    .url({ error: 'BETTER_AUTH_BASE_URL is required.' })
    .regex(/^https?:\/\//, {
      error: 'BETTER_AUTH_BASE_URL should start with http(s)://'
    }),
  BETTER_AUTH_SECRET: z
    .string({ error: 'BETTER_AUTH_SECRET is required.' })
    .min(32, { error: 'BETTER_AUTH_SECRET should have at least 32 char(s).' })
})

type EnvSchema = z.infer<typeof envSchema>

declare module 'bun' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface Env extends EnvSchema {}
}
