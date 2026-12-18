/**
 * 从对象中剔除指定的键，返回一个只保留其余属性的新对象（不改变原对象）。
 *
 * @param object 原始对象
 * @param keys 需要剔除的键名数组
 * @returns 剔除指定键后的新对象
 *
 * @example
 * omit({ a: 1, b: 2, c: 3 }, ['a', 'c'])
 * // => { b: 2 }
 */
export function omit<T extends Record<string, unknown>, K extends keyof T>(
  object: T,
  keys: K[],
): Omit<T, K> {
  const result = { ...object }
  for (const key of keys) {
    delete result[key]
  }
  return result
}
