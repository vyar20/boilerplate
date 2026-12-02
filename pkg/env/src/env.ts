import { isBrowser } from '@repo/utils/utils'
import { envSchema } from '@repo/validation/env-validation'

export const env = (() => {
  const parsed = envSchema.safeParse(Bun.env)

  if (isBrowser) throw new Error('@repo/env only available on server.')

  if (!parsed.success) {
    console.error('Invalid environtment variable(s).')
    console.error(parsed.error.issues)
    process.exit(1)
  }

  return parsed.data!
})()
