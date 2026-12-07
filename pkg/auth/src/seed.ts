import { db } from '@repo/db'
import { auth } from './auth'
;(async () => {
  await db.account.deleteMany()
  await db.verification.deleteMany()
  await db.session.deleteMany()
  await db.user.deleteMany()
  await Promise.all(
    Array.from({ length: 1 }).map(async (_, i) => {
      await auth.api.signUpEmail({
        body: {
          name: `User-${i}`,
          email: `user-${i}@test.com`,
          password: 'Password1234!'
        }
      })
    })
  )

  await db.user.updateMany({ data: { emailVerified: true } })
})()
