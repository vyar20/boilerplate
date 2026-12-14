/// <reference types="bun" />

import { envSchema, type EnvSchema } from '@repo/validation/env-validation'

declare module 'bun' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface Env extends EnvSchema {}
}

export const env = (() => {
  const parsed = envSchema.safeParse(Bun.env)

  if (!parsed.success)
    throw new Error(`Invalid Environtment: ${parsed.error.issues[0].message}`)

  return parsed.data
})()
