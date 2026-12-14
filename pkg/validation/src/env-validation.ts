import z from 'zod'

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'testing'], {
    error: 'NODE_ENV should one of (development|production|testing).'
  }),
  PORT: z.coerce.number({ error: 'PORT is required.' }),
  DATABASE_URL: z
    .url({ error: 'DATABASE_URL is required.' })
    .regex(/^postgres(?:ql)?:\/\//, {
      error: 'DATABASE_URL should start with (postgres|postgresql)://.'
    })
})

export type EnvSchema = z.infer<typeof envSchema>
