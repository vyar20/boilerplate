import { logger, logType } from '@repo/utils/server-utils'
import { maskSensitiveData } from '@repo/utils/utils'
import { createMiddleware } from 'hono/factory'
export const loggerMiddlerware = createMiddleware(async (c, next) => {
  const startAt = Date.now()
  const method = c.req.method
  const url = c.req.url
  const clone = c.req.raw.clone()
  console.log('----- Incoming Connection -----')

  await next()

  const status = c.res.status
  const payload =
    c.req.raw.body !== null
      ? maskSensitiveData((await clone.json()) as object)
      : null
  const logStatus = status === 200 ? 'info' : status <= 499 ? 'warn' : 'error'

  logger[logStatus](undefined as unknown as string, {
    type: logType.HTTP_REQUEST,
    method,
    url,
    status,
    header: maskSensitiveData(c.req.header()),
    payload
  })

  const endAt = Date.now()

  console.log(
    `----- Outgoing Connection (${((endAt - startAt) / 1000).toFixed(3)}s) -----`
  )
})
