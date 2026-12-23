/**
 * 将数值四舍五入到指定小数位数，避免直接使用 `Math.round` 时的浮点误差。
 *
 * @param value 待处理的数值
 * @param precision 保留的小数位数，默认 `0`（取整），不得为负数
 * @returns 四舍五入后的数值
 *
 * @example
 * round(3.14159) // => 3
 * round(3.14159, 2) // => 3.14
 * round(1.005, 2) // => 1.01
 */
export function round(value: number, precision = 0): number {
  const factor = 10 ** precision
  return Math.round((value + Number.EPSILON) * factor) / factor
}
