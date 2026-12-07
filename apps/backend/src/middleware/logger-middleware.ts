import { logger, logType } from '@repo/utils/server-utils'
import { maskSensitiveData } from '@repo/utils/utils'
import { createMiddleware } from 'hono/factory'
export const loggerMiddlerware = createMiddleware(async (c, next) => {
  const startAt = performance.now()
  const method = c.req.method
  const pathname = c.req.path
  const clone = c.req.raw.clone()
  const contentType = c.req.header('Content-Type')

  await next()

  const status = c.res.status
  const payload =
    c.req.raw.body !== null
      ? contentType?.includes('json')
        ? maskSensitiveData((await clone.json()) as object)
        : contentType?.includes('text')
          ? await clone.text()
          : 'UNSUPORTED_FORMAT'
      : null
  const logStatus = status >= 500 ? 'error' : status >= 400 ? 'warn' : 'info'
  const endAt = performance.now()

  logger[logStatus]({
    type: logType.HTTP_REQUEST,
    method,
    duration: `${endAt - startAt}ms`,
    pathname,
    status,
    header: maskSensitiveData(c.req.header()),
    payload
  })
})
