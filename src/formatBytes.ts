/**
 * 将字节数格式化为可读的容量字符串（B / KB / MB / GB / TB）。
 *
 * @param bytes 字节数
 * @param precision 保留的小数位数，默认 1
 * @returns 带单位的可读字符串
 *
 * @example
 * formatBytes(2048)        // => '2.0 KB'
 * formatBytes(1536, 2)    // => '1.50 KB'
 * formatBytes(0)          // => '0 B'
 */
export function formatBytes(bytes: number, precision = 1): string {
  if (!Number.isFinite(bytes) || bytes < 0) {
    throw new RangeError('formatBytes: bytes 必须是非负有限数值')
  }
  if (bytes === 0) return '0 B'

  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  const factor = 1024
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(factor)), units.length - 1)
  const value = bytes / factor ** index

  return `${value.toFixed(precision)} ${units[index]}`
}
