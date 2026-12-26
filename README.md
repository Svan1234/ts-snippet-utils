# ts-snippet-utils

一个轻量级、零依赖的 TypeScript 前端工具函数集合，收录日常开发中高频复用的小段逻辑，类型定义完整，可直接在 Node 与浏览器环境使用。

## 特性

- 零运行时依赖
- 严格 TypeScript 类型标注
- 每个函数独立导出，按需引入
- 附带可读的注释与使用示例

## 安装

```bash
npm install ts-snippet-utils
```

## 使用

```ts
import { sleep, clamp, debounce, throttle, formatBytes, deepClone, uniqBy, chunk, groupBy, omit, pick, camelCase, kebabCase, isPlainObject, round, sum, escapeRegExp, padStart } from 'ts-snippet-utils'

// 延迟 300ms
await sleep(300)

// 限制数值区间
clamp(12, 0, 10) // => 10

// 输入防抖
const onSearch = debounce((q: string) => console.log(q), 300)

// 滚动节流
const onScroll = throttle(() => console.log('scroll'), 200)

// 格式化文件大小
formatBytes(2048) // => '2.0 KB'

// 深拷贝
const copied = deepClone({ a: { b: 1 } })

// 按字段去重
uniqBy([{ id: 1 }, { id: 2 }, { id: 1 }], (item) => item.id)

// 数组分块
chunk([1, 2, 3, 4, 5], 2) // => [[1, 2], [3, 4], [5]]

// 按键分组
groupBy(['apple', 'banana', 'avocado'], (item) => item[0])
// => { a: ['apple', 'avocado'], b: ['banana'] }

// 剔除指定键
omit({ a: 1, b: 2, c: 3 }, ['a', 'c']) // => { b: 2 }

// 挑选指定键
pick({ a: 1, b: 2, c: 3 }, ['a', 'c']) // => { a: 1, c: 3 }

// 转驼峰命名
camelCase('hello world') // => 'helloWorld'

// 转短横线命名
kebabCase('fooBarBaz') // => 'foo-bar-baz'

// 判断是否为纯对象
isPlainObject({ a: 1 }) // => true

// 四舍五入到指定小数位
round(3.14159, 2) // => 3.14

// 数组求和
sum([1, 2, 3]) // => 6

// 转义正则特殊字符
escapeRegExp('hello.world') // => 'hello\.world'

// 左侧补零 / 补齐长度
padStart(7, 3, '0') // => '007'
```

## API

| 函数 | 说明 |
| --- | --- |
| `sleep(ms)` | 返回一个在指定毫秒后完成的 Promise |
| `clamp(value, min, max)` | 将数值限制在 `[min, max]` 区间内 |
| `debounce(fn, wait)` | 防抖函数，附带 `cancel()` 方法 |
| `throttle(fn, wait)` | 节流函数，附带 `cancel()` 与 `flush()` 方法 |
| `formatBytes(bytes, precision?)` | 字节数格式化为可读容量字符串 |
| `deepClone(value)` | 深拷贝可序列化数据 |
| `uniqBy(array, keyFn)` | 按取值函数生成的键对数组去重 |
| `chunk(array, size)` | 将数组按指定大小拆分为若干块 |
| `groupBy(array, keyFn)` | 按取值函数生成的键对数组分组 |
| `omit(object, keys)` | 剔除对象中指定的键，返回剩余属性的新对象 |
| `pick(object, keys)` | 保留对象中指定的键，返回新对象 |
| `camelCase(input)` | 将字符串转换为 camelCase 驼峰命名 |
| `kebabCase(input)` | 将字符串转换为 kebab-case 短横线命名 |
| `isPlainObject(value)` | 判断值是否为纯普通对象（排除数组、内置类型等） |
| `round(value, precision?)` | 四舍五入到指定小数位数，规避浮点误差 |
| `sum(items, valueOf?)` | 计算数组元素总和，可按取值函数对对象字段求和 |
| `escapeRegExp(input)` | 转义字符串中的正则特殊字符，使其可作为字面量用于 `RegExp` |
| `padStart(value, targetLength, padString?)` | 在字符串左侧填充字符至目标长度，支持直接传入数字 |

## 本地开发

```bash
# 安装依赖
npm install

# 编译 TypeScript 到 dist/
npm run build
```

## License

[MIT](./LICENSE)

## Maintainer

- [@Svan1234](https://github.com/Svan1234)
