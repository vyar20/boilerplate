import { auth } from '@repo/auth/auth-server'
import { Hono } from 'hono'

const app = new Hono()

app.all('/api/auth/*', (c) => auth.handler(c.req.raw))

export default {
  port: 3000,
  fetch: app.fetch
}
