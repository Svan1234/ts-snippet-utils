/**
 * 防抖：在事件停止触发 wait 毫秒后才执行最后一次调用。
 * 适用于输入搜索、窗口 resize 等高频场景。
 *
 * @param fn 需要防抖的函数
 * @param wait 等待时长（毫秒）
 * @returns 防抖后的函数，附带 cancel 方法可取消尚未执行的调用
 *
 * @example
 * const onSearch = debounce((q: string) => fetch(q), 300)
 * onSearch('keyword')
 */
export function debounce<Args extends unknown[]>(
  fn: (...args: Args) => void,
  wait = 300,
): ((...args: Args) => void) & { cancel: () => void } {
  let timer: ReturnType<typeof setTimeout> | null = null

  const cancelled = () => timer === null

  const debounced = (...args: Args): void => {
    if (timer !== null) clearTimeout(timer)
    timer = setTimeout(() => {
      timer = null
      fn(...args)
    }, wait)
  }

  debounced.cancel = (): void => {
    if (timer !== null) {
      clearTimeout(timer)
      timer = null
    }
  }

  // 保持 cancelled 引用语义，便于外部检查（按需扩展）
  void cancelled

  return debounced
}
