/**
 * 将数组按指定大小拆分成若干块（二维数组），不改变原数组。
 *
 * @param array 待分块的数组
 * @param size 每块的元素个数，必须为大于 0 的整数
 * @returns 分块后的新数组；最后一块可能不足 size 个元素
 *
 * @example
 * chunk([1, 2, 3, 4, 5], 2)
 * // => [[1, 2], [3, 4], [5]]
 */
export function chunk<T>(array: T[], size: number): T[][] {
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError('size 必须是大于 0 的整数')
  }

  const result: T[][] = []
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size))
  }

  return result
}
