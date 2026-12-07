import { env } from '@repo/env'
import { format } from 'date-fns'
import nodemailer from 'nodemailer'
import path from 'path'
import winston from 'winston'

const workDir = path.resolve(import.meta.dirname)

const { combine, timestamp, colorize, errors, printf } = winston.format
const logFormat = combine(
  errors({ stack: true }),
  timestamp({ format: () => Date.now() as unknown as string }),
  colorize({ level: true }),
  printf(({ timestamp, level, ...meta }) => {
    const metadata = Object.keys(meta).length
      ? `\n${JSON.stringify(meta, null, 2)}`
      : ''

    return `[${format(timestamp as unknown as number, 'PPP HH:mm')}] ${level} ${metadata}`
  })
)

const log = winston.createLogger({
  format: logFormat,
  transports: [
    new winston.transports.File({
      level: 'info',
      filename: path.join(workDir, '../../../logs/info.log')
    }),
    new winston.transports.File({
      level: 'warn',
      filename: path.join(workDir, '../../../logs/warn.log')
    }),
    new winston.transports.File({
      level: 'error',
      filename: path.join(workDir, '../../../logs/error.log')
    })
  ]
})

if (Bun.env.NODE_ENV !== 'production')
  log.add(new winston.transports.Console({ format: logFormat }))

export const logger = {
  info: (obj: object) => log.info(undefined as unknown as string, obj),
  warn: (obj: object) => log.warn(undefined as unknown as string, obj),
  error: (obj: object) => log.error(undefined as unknown as string, obj)
}

export const logType = {
  HTTP_REQUEST: 'HTTP_REQUEST',
  SEND_EMAIL_VERIFICATION_FAILED: 'SEND_EMAIL_VERIFICATION_FAILED',
  SEND_EMAIL_VERIFICATION_SENT: 'SEND_EMAIL_VERIFICATION_SENT',
  SEND_EMAIL_RESET_PASSWORD_FAILED: 'SEND_EMAIL_RESET_PASSWORD_FAILED',
  SEND_EMAIL_RESET_PASSWORD_SENT: 'SEND_EMAIL_RESET_PASSWORD_SENT',
  RESET_PASSWORD_SUCCESS: 'RESET_PASSWORD_SUCCESS'
} as const

const trasnporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: env.GOOGLE_APP_ACCOUNT,
    pass: env.GOOGLE_APP_PASSWORD
  }
})

export const sendMail = trasnporter.sendMail.bind(trasnporter)
