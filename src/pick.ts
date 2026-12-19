/**
 * 从对象中挑选指定的键，返回一个只包含这些属性的新对象（不改变原对象）。
 *
 * @param object 原始对象
 * @param keys 需要保留的键名数组
 * @returns 仅保留指定键后的新对象
 *
 * @example
 * pick({ a: 1, b: 2, c: 3 }, ['a', 'c'])
 * // => { a: 1, c: 3 }
 */
export function pick<T extends Record<string, unknown>, K extends keyof T>(
  object: T,
  keys: K[],
): Pick<T, K> {
  const result = {} as Pick<T, K>
  for (const key of keys) {
    result[key] = object[key]
  }
  return result
}
