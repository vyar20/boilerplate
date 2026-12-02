import { format } from 'date-fns'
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

export const logger = winston.createLogger({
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
  logger.add(new winston.transports.Console({ format: logFormat }))

export const logType = {
  HTTP_REQUEST: 'HTTP_REQUEST'
} as const
