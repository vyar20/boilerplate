import { env } from '@repo/env'
import nodemailer from 'nodemailer'
import path from 'path'
import pino from 'pino'

const logsLocation = path.resolve(import.meta.dirname, '../../../logs')

const levelLog = ['trace', 'debug', 'error', 'fatal', 'info', 'warn']

export const logger = pino({
  level: 'trace',
  timestamp: pino.stdTimeFunctions.epochTime,
  transport: {
    dedupe: true,
    targets: levelLog.map((level) => ({
      level,
      target: 'pino/file',
      options: {
        destination: path.join(logsLocation, `${level}.log`)
      }
    }))
  }
})

const transport = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: env.GOOGLE_APP_USER, pass: env.GOOGLE_APP_PASSWORD }
})

export const sendEmail = transport.sendMail
