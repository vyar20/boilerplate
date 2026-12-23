import { db } from './db'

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
})()
