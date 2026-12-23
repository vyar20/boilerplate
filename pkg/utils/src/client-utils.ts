export const p = <T>(promise: Promise<T>): Promise<[null, T] | [Error]> =>
  promise.then((data) => [null, data] as [null, T]).catch((err) => [err])

export const HTTPStatus = {
  OK: 'OK',
  BAD_REQUEST: 'BAD_REQUEST',
  UNTAUTHORIZED: 'UNTAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR'
} as const

export const HTTPCode = {
  OK: 200,
  BAD_REQUEST: 400,
  UNTAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500
} as const

const sensitiveKeys = [
  'password',
  'newPassword',
  'token',
  'accessToken',
  'email',
  'cookie',
  'authorization'
]

export const maskSensitiveData = (data: object) => {
  for (const key of sensitiveKeys) {
    if (Object.hasOwn(data, key))
      data[key as keyof typeof data] = '***** CENCORED *****' as never
  }

  return data
}
