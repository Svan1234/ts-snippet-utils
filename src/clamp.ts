/**
 * 将数值限制在 [min, max] 区间内。
 *
 * @param value 待限制的数值
 * @param min 下限
 * @param max 上限
 * @returns 介于 min 与 max 之间的值
 *
 * @example
 * clamp(12, 0, 10) // => 10
 * clamp(-3, 0, 10) // => 0
 * clamp(5, 0, 10)  // => 5
 */
export function clamp(value: number, min: number, max: number): number {
  if (min > max) {
    throw new RangeError('clamp: min 不能大于 max')
  }
  return Math.min(Math.max(value, min), max)
}
