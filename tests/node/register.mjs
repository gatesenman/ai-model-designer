// 零依赖运行纯逻辑测试：node --import ./tests/node/register.mjs --test tests/node/*.node-test.mjs
// 解析 @shared / @renderer 别名与无扩展名的 .ts 相对导入，并为 nanoid 提供本地替身。
import { register } from 'node:module'
register('./hooks.mjs', import.meta.url)
