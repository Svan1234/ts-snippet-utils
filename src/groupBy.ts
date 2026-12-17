/**
 * 按取值函数生成的键将数组元素分组，返回以键为属性名的对象。
 *
 * @param array 待分组的数组
 * @param keyFn 生成分组键的函数
 * @returns 分组结果，每个键对应一个元素数组（不改变原数组）
 *
 * @example
 * groupBy(['apple', 'banana', 'avocado'], (item) => item[0])
 * // => { a: ['apple', 'avocado'], b: ['banana'] }
 */
export function groupBy<T, K extends string | number>(
  array: T[],
  keyFn: (item: T) => K,
): Record<K, T[]> {
  const result = {} as Record<K, T[]>

  for (const item of array) {
    const key = keyFn(item)
    if (!result[key]) {
      result[key] = []
    }
    result[key].push(item)
  }

  return result
}
