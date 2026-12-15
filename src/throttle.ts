/**
 * 节流：在 wait 毫秒内，无论触发多少次，最多执行一次。
 * 首次调用立即执行；窗口期内的最后一次调用会在窗口结束后补执行一次。
 * 适用于滚动、拖拽、resize 等高频持续触发的场景。
 *
 * @param fn 需要节流的函数
 * @param wait 间隔时长（毫秒），默认 300
 * @returns 节流后的函数，附带 `cancel()` 取消待执行调用、`flush()` 立即执行待执行调用
 *
 * @example
 * const onScroll = throttle(() => console.log('scroll'), 200)
 * window.addEventListener('scroll', onScroll)
 */
export function throttle<Args extends unknown[]>(
  fn: (...args: Args) => void,
  wait = 300,
): ((...args: Args) => void) & { cancel: () => void; flush: () => void } {
  let lastTime = 0
  let timer: ReturnType<typeof setTimeout> | null = null
  let lastArgs: Args | null = null

  const throttled = (...args: Args): void => {
    const now = Date.now()
    const remaining = wait - (now - lastTime)
    lastArgs = args

    if (remaining <= 0) {
      if (timer !== null) {
        clearTimeout(timer)
        timer = null
      }
      lastTime = now
      lastArgs = null
      fn(...args)
      return
    }

    if (timer === null) {
      timer = setTimeout(() => {
        lastTime = Date.now()
        timer = null
        if (lastArgs) {
          const argsToRun = lastArgs
          lastArgs = null
          fn(...argsToRun)
        }
      }, remaining)
    }
  }

  throttled.cancel = (): void => {
    if (timer !== null) {
      clearTimeout(timer)
      timer = null
    }
    lastTime = 0
    lastArgs = null
  }

  throttled.flush = (): void => {
    if (timer !== null) {
      clearTimeout(timer)
      timer = null
    }
    if (lastArgs) {
      const argsToRun = lastArgs
      lastArgs = null
      lastTime = Date.now()
      fn(...argsToRun)
    }
  }

  return throttled
}
