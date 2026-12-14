/**
 * 根据取值函数返回的键对数组去重，保留首次出现的元素。
 *
 * @param array 待去重的数组
 * @param keyFn 生成唯一键的函数
 * @returns 去重后的新数组（不改变原数组）
 *
 * @example
 * uniqBy([{ id: 1 }, { id: 2 }, { id: 1 }], (item) => item.id)
 * // => [{ id: 1 }, { id: 2 }]
 */
export function uniqBy<T>(array: T[], keyFn: (item: T) => unknown): T[] {
  const seen = new Set<unknown>()
  const result: T[] = []

  for (const item of array) {
    const key = keyFn(item)
    if (!seen.has(key)) {
      seen.add(key)
      result.push(item)
    }
  }

  return result
}
