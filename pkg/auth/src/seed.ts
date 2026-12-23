import { db } from '@repo/db'
import { auth } from './auth-server'

const user = {
  name: 'user',
  email: 'user@mail.com',
  password: 'Password1234!'
}

const admin = {
  name: 'admin',
  email: 'admin@mail.com',
  password: 'Password1234!'
}

;(async () => {
  await db.session.deleteMany()
  await db.account.deleteMany()
  await db.verification.deleteMany()
  await db.user.deleteMany()

  await auth.api.signUpEmail({ body: user })
  await auth.api.signUpEmail({ body: admin })
})()
