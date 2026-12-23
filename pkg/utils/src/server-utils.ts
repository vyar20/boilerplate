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
