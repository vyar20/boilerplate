import { auth } from '@repo/auth/auth'
;(async () => {
  Promise.all(
    Array.from({ length: 100 }).map(async (_, i) => {
      await auth.api.signUpEmail({
        body: {
          name: `User-${i}`,
          email: `user-${i}@test.com`,
          password: 'Password1234!'
        }
      })
    })
  )
})()
