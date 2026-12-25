/**
 * 转义字符串中的正则表达式特殊字符，使其可作为普通字面量安全地用于 `RegExp` 构造中。
 *
 * @param input 待转义的字符串
 * @returns 转义后的字符串
 *
 * @example
 * escapeRegExp('hello.world') // => 'hello\.world'
 * escapeRegExp('(foo)') // => '\(foo\)'
 * new RegExp(escapeRegExp('a.b')).test('a.b') // => true
 */
export function escapeRegExp(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
