/**
 * 判断值是否为纯对象（普通键值对对象）。
 *
 * 排除数组、`Date`、`RegExp`、`Function`、`Map`、`Set` 等内置类型；
 * 由 `Object.create(null)` 创建、无原型的对象也视为纯对象。
 *
 * @param value 待判断的值
 * @returns 若是纯对象返回 `true`，并把类型收窄为对象
 *
 * @example
 * isPlainObject({ a: 1 }) // => true
 * isPlainObject([1, 2]) // => false
 * isPlainObject(null) // => false
 * isPlainObject(Object.create(null)) // => true
 */
export function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null) return false
  if (Array.isArray(value)) return false
  const proto = Object.getPrototypeOf(value)
  return proto === null || proto === Object.prototype
}
