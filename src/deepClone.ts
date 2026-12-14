/**
 * 深拷贝：优先使用结构化克隆（structuredClone），
 * 旧环境下降级为 JSON 序列化方式。
 * 仅适合可序列化的数据（纯对象、数组、基本类型）。
 *
 * @param value 需要拷贝的值
 * @returns 拷贝后的新值
 *
 * @example
 * const original = { a: 1, b: { c: [2, 3] } }
 * const copied = deepClone(original)
 */
export function deepClone<T>(value: T): T {
  if (typeof structuredClone === 'function') {
    return structuredClone(value)
  }
  return JSON.parse(JSON.stringify(value)) as T
}
