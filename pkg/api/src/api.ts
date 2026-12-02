import { type auth } from '@repo/auth/auth'
import { env } from '@repo/env'
import { HTTPText } from '@repo/utils/utils'
import { formatDistanceToNow } from 'date-fns'
import { Hono } from 'hono'
import { type RequestIdVariables } from 'hono/request-id'

export type HonoEnv = {
  Variables: {
    session: typeof auth.$Infer.Session
  } & RequestIdVariables
}

const globalAppStart = globalThis as unknown as {
  startAt: number
}
const appStart = globalAppStart.startAt ?? Date.now()

if (env.NODE_ENV !== 'production') globalAppStart.startAt = appStart

export const api = new Hono<HonoEnv>().get('/health', (c) => {
  return c.json({
    status: HTTPText.OK,
    upTime: formatDistanceToNow(appStart, {
      addSuffix: true,
      includeSeconds: true
    })
  })
})

export type ApiType = typeof api
