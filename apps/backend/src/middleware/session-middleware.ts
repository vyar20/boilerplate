import { auth } from '@repo/auth/auth'
import { createMiddleware } from 'hono/factory'

export const sessionMiddleware = createMiddleware(async (c, next) => {
  const session = await auth.api.getSession({ headers: c.req.raw.headers })

  if (session) c.set('session', session)

  await next()
})
