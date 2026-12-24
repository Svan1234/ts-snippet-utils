/**
 * 计算数组元素的总和。可直接对数值数组求和，也可传入取值函数对对象数组按指定字段求和。
 *
 * @param items 待求和的数组
 * @param valueOf 可选的取值函数，返回每个元素参与求和的数值；缺省时直接取元素本身
 * @returns 元素数值之和，空数组返回 `0`
 *
 * @example
 * sum([1, 2, 3]) // => 6
 * sum([{ n: 1 }, { n: 2 }], (item) => item.n) // => 3
 */
export function sum<T>(items: readonly T[], valueOf?: (item: T) => number): number {
  const get = valueOf ?? ((item: T) => Number(item))
  return items.reduce((acc, item) => acc + get(item), 0)
}
