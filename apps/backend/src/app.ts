import { serveStatic } from '@hono/bun'
import { getRequestListener } from '@hono/node-server'
import { api } from '@repo/api/api'
import { auth } from '@repo/auth/auth'
import { env } from '@repo/env'
import { Hono } from 'hono'
import { requestId } from 'hono/request-id'
import { createServer } from 'http'
import path from 'path'
import { createServer as createViteServer } from 'vite'
import { loggerMiddlerware } from './middleware/logger-middleware'
import { sessionMiddleware } from './middleware/session-middleware'

const app = new Hono()
const frontendPath = path.resolve(
  import.meta.dirname,
  env.NODE_ENV !== 'production' ? '../../web' : '../../web/dist'
)

app.use(requestId())
app.use(loggerMiddlerware)
app.use(sessionMiddleware)
app.all('/api/auth/*', (c) => auth.handler(c.req.raw))
app.route('/api', api)

if (env.NODE_ENV !== 'production') {
  const vite = await createViteServer({
    server: {
      middlewareMode: true
    },
    mode: 'spa',
    root: frontendPath
  })

  const server = await createServer((req, res) => {
    const url = req.url
    const honoHandler = getRequestListener(app.fetch)

    if (url?.startsWith('/api')) return honoHandler(req, res)

    vite.middlewares(req, res, () => {
      res.statusCode = 404
      res.end('NOT_FOUND')
    })
  })

  server.listen(env.PORT, () =>
    console.log(`Server running on ${env.BETTER_AUTH_BASE_URL}`)
  )
} else {
  app.all(
    '/assets/*',
    serveStatic({
      root: frontendPath
    })
  )
  app.all(
    '/public/*',
    serveStatic({
      root: frontendPath
    })
  )
  app.all(
    '*',
    serveStatic({
      root: frontendPath,
      path: 'index.html'
    })
  )
}

export default {
  port: env.NODE_ENV !== 'production' ? null : env.PORT,
  fetch: env.NODE_ENV !== 'production' ? null : app.fetch
}
