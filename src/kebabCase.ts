/**
 * 将字符串转换为短横线命名（kebab-case），识别空格、短横线、下划线、点号以及驼峰大小写边界。
 *
 * @param input 原始字符串
 * @returns 转换后的短横线字符串
 *
 * @example
 * kebabCase('hello world') // => 'hello-world'
 * kebabCase('fooBarBaz') // => 'foo-bar-baz'
 * kebabCase('foo-bar_baz') // => 'foo-bar-baz'
 */
export function kebabCase(input: string): string {
  return input
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[_\-\s.]+/g, '-')
    .toLowerCase()
    .replace(/^-+|-+$/g, '')
}
