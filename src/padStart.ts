/**
 * 在字符串左侧填充指定字符，直到达到目标长度；支持直接传入数字。
 *
 * 当目标长度小于或等于原字符串长度时，原样返回；填充字符串会按需重复并截断。
 *
 * @param value 待填充的值（字符串或数字，数字会先转为字符串）
 * @param targetLength 填充后字符串的目标长度
 * @param padString 用于填充的字符串，默认一个空格；传空字符串时不填充
 * @returns 左填充后的字符串
 *
 * @example
 * padStart('7', 3, '0') // => '007'
 * padStart(42, 5, '0') // => '00042'
 * padStart('abc', 5) // => '  abc'
 * padStart('abc', 2, '0') // => 'abc'
 */
export function padStart(
  value: string | number,
  targetLength: number,
  padString = ' ',
): string {
  return String(value).padStart(targetLength, padString)
}
