export const p = <T>(p: Promise<T>): Promise<[null, T] | [Error]> =>
  p.then((data) => [null, data] as [null, T]).catch((err) => [err])

export const isBrowser =
  typeof window !== 'undefined' || typeof document !== 'undefined'

const sensitiveKey = [
  'password',
  'email',
  'cookie',
  'authorization',
  'newPassword',
  'token'
]

export const maskSensitiveData = (data: object) => {
  for (const key of Object.keys(data)) {
    if (sensitiveKey.includes(key))
      data[key as keyof typeof data] =
        '***** CENCORED *****' as keyof typeof data
  }

  return data
}

export const HTTPText = {
  OK: 'OK',
  BAD_REQUEST: 'BAD_REQUEST',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR'
} as const

export const HTTPCode = {
  OK: 200,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500
} as const

export const protectedRoutes = ['/user/']
