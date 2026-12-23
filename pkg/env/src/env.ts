import z from 'zod'

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'testing'], {
    error: 'NODE_ENV should one of (development|production|testing).'
  }),
  PORT: z.coerce.number({ error: 'PORT is required.' }),
  DATABASE_URL: z
    .url({ error: 'DATABASE_URL is required.' })
    .regex(/^postgres(?:ql)?:\/\//, {
      error: 'DATABASE_URL should start with (postgres|postgresql)://.'
    }),
  BETTER_AUTH_BASE_URL: z.url({
    error: 'BETTER_AUTH_BASE_URL is required.'
  }),
  BETTER_AUTH_SECRET: z
    .string({ error: 'BETTER_AUTH_SECRET is required.' })
    .min(32, { error: 'BETTER_AUTH_SECRET min 32 chars.' }),
  GOOGLE_APP_USER: z.email({ error: 'GOOGLE_APP_USER is required' }),
  GOOGLE_APP_PASSWORD: z.string({ error: 'GOOGLE_APP_USER is required' })
})

type EnvSchema = z.infer<typeof envSchema>

declare module 'bun' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface Env extends EnvSchema {}
}

const getEnv = () => {
  const parsed = envSchema.safeParse(Bun.env)

  if (!parsed.success) {
    console.log(`Invalid environtment variable: ${parsed.error.message}`)

    process.exit(1)
  }

  return parsed.data
}

export const env = getEnv()
