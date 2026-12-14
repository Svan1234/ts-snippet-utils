/**
 * 延迟指定毫秒后 resolve，可在 async/await 中使用。
 *
 * @param ms 等待时长（毫秒）
 * @returns 一个在 ms 毫秒后完成的 Promise
 *
 * @example
 * await sleep(300)
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
