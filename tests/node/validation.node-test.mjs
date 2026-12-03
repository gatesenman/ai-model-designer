import test from 'node:test'
import assert from 'node:assert'
import { validateModel } from '../../src/renderer/src/validation/validationEngine.ts'

const doc = (fields) => ({
  id: 'm', name: 'd', kind: 'logical',
  nodes: [{ id: 'n', label: 'Account', fields: fields.map((name, i) => ({ id: 'f' + i, name, type: 'int', primaryKey: i === 0 })) }],
  edges: []
})
const naming = (d) => validateModel(d).filter((i) => i.rule === 'naming')

test('多个未命名字段只给出“未命名”提示，不误报字段重名', () => {
  const issues = naming(doc(['id', '', '  ']))
  assert.strictEqual(issues.filter((i) => i.message.includes('未命名字段')).length, 2)
  assert.strictEqual(issues.filter((i) => i.message.includes('重名') || i.message.includes('同一个标识符')).length, 0)
})

test('userName 与 user_name 生成后是同一标识符，应报错', () => {
  const issues = naming(doc(['id', 'userName', 'user_name']))
  assert.strictEqual(issues.length, 1)
  assert.strictEqual(issues[0].severity, 'error')
  assert.match(issues[0].message, /userName.*user_name.*同一个标识符/)
})

test('完全同名（含大小写差异）仍然报重名/冲突', () => {
  assert.match(naming(doc(['id', 'email', 'email']))[0].message, /字段重名：email/)
  assert.strictEqual(naming(doc(['id', 'Email', 'email'])).length, 1)
})

test('不同字段不产生误报', () => {
  assert.deepStrictEqual(naming(doc(['id', 'userName', 'userEmail', 'created_at'])), [])
})
