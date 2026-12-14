export const p = <T>(p: Promise<T>): Promise<[null, T] | [Error]> =>
  p.then((data) => [null, data] as [null, T]).catch((err) => [err]);
