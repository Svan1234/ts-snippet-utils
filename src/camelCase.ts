/**
 * 将字符串转换为驼峰命名（camelCase），识别空格、短横线、下划线、点号等分隔符。
 *
 * @param input 原始字符串
 * @returns 转换后的驼峰字符串
 *
 * @example
 * camelCase('hello world') // => 'helloWorld'
 * camelCase('foo-bar_baz') // => 'fooBarBaz'
 */
export function camelCase(input: string): string {
  return input
    .replace(/[_\-\s.]+(.)?/g, (_, char) => (char ? char.toUpperCase() : ''))
    .replace(/^[A-Z]/, (char) => char.toLowerCase())
}
