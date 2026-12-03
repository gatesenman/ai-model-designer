import test from 'node:test'
import assert from 'node:assert'
import { generateCode } from '../../src/renderer/src/generate/generators.ts'

const doc = (nodes, edges = []) => ({ id: 'm', name: 'demo', kind: 'physical', nodes, edges })
const f = (name, extra = {}) => ({ id: 'f-' + name, name, type: 'VARCHAR(20)', ...extra })
const opts = (sqlDialect) => ({ sqlDialect, naming: 'snake_case' })

const orderDoc = doc(
  [
    { id: 'a', label: 'Order', fields: [f('id', { type: 'BIGINT', primaryKey: true }), f('group'), f('user_id', { type: 'BIGINT', foreignKey: true })] },
    { id: 'b', label: 'User', fields: [f('id', { type: 'BIGINT', primaryKey: true })] }
  ],
  [{ id: 'e1', source: 'b', target: 'a', relation: 'oneToMany', targetField: 'user_id' }]
)

test('保留字表名/列名按方言加引号（MySQL 反引号）', () => {
  const sql = generateCode(orderDoc, 'sql', opts('mysql'))
  assert.match(sql, /CREATE TABLE `order` \(/)
  assert.match(sql, /CREATE TABLE `user` \(/)
  assert.match(sql, /^ {2}`group` VARCHAR\(20\),$/m)
  assert.match(sql, /ALTER TABLE `order` ADD CONSTRAINT fk_order_user_id FOREIGN KEY \(user_id\) REFERENCES `user`\(id\);/)
})

test('Postgres/SQLite 用双引号，SQL Server 用方括号', () => {
  assert.match(generateCode(orderDoc, 'sql', opts('postgres')), /CREATE TABLE "order" \(/)
  assert.match(generateCode(orderDoc, 'sql', opts('sqlite')), /CREATE TABLE "user" \(/)
  assert.match(generateCode(orderDoc, 'sql', opts('sqlserver')), /CREATE TABLE \[order\] \(/)
})

test('非保留字保持原样，不被多余引号污染', () => {
  const sql = generateCode(doc([{ id: 'a', label: 'Customer', fields: [f('id', { type: 'BIGINT', primaryKey: true }), f('email')] }]), 'sql', opts('mysql'))
  assert.match(sql, /CREATE TABLE customer \(/)
  assert.ok(!sql.includes('`'))
})

test('Postgres 列注释使用同样的带引号标识符', () => {
  const sql = generateCode(doc([{ id: 'a', label: 'Order', fields: [f('group', { comment: '分组' })] }]), 'sql', opts('postgres'))
  assert.match(sql, /COMMENT ON COLUMN "order"\."group" IS '分组';/)
})

test('SQLite：外键内联在 CREATE TABLE 中，不再输出不被支持的 ALTER ADD CONSTRAINT', () => {
  const sql = generateCode(orderDoc, 'sql', opts('sqlite'))
  assert.ok(!/ALTER TABLE/.test(sql), sql)
  assert.match(sql, /CREATE TABLE "order" \([\s\S]*FOREIGN KEY \(user_id\) REFERENCES "user"\(id\)\n\);/)
})

test('MySQL 仍用 ALTER 外键，且 FK 列/被引用列都存在', () => {
  const sql = generateCode(orderDoc, 'sql', opts('mysql'))
  assert.match(sql, /ALTER TABLE `order` ADD CONSTRAINT fk_order_user_id FOREIGN KEY \(user_id\) REFERENCES `user`\(id\);/)
  assert.ok(!sql.includes('已跳过外键'))
})

test('外键列在子表中不存在时跳过并写注释，而不是生成必然失败的 ALTER', () => {
  const d = doc(
    [
      { id: 'a', label: 'Line', fields: [f('id', { type: 'BIGINT', primaryKey: true })] },
      { id: 'b', label: 'Invoice', fields: [f('id', { type: 'BIGINT', primaryKey: true })] }
    ],
    [{ id: 'e', source: 'b', target: 'a', relation: 'oneToMany' }]
  )
  for (const dialect of ['mysql', 'postgres', 'sqlite']) {
    const sql = generateCode(d, 'sql', opts(dialect))
    assert.ok(!/ADD CONSTRAINT|FOREIGN KEY \(/.test(sql), dialect)
    assert.match(sql, /-- 已跳过外键：Line\.invoice_id → Invoice\.id/)
  }
})

test('同一子表同一外键列的多条边得到不同的约束名', () => {
  const d = doc(
    [
      { id: 'c', label: 'Ticket', fields: [f('id', { type: 'BIGINT', primaryKey: true }), f('owner_id', { type: 'BIGINT' })] },
      { id: 'p1', label: 'Staff', fields: [f('id', { type: 'BIGINT', primaryKey: true })] },
      { id: 'p2', label: 'Client', fields: [f('id', { type: 'BIGINT', primaryKey: true })] }
    ],
    [
      { id: 'e1', source: 'p1', target: 'c', relation: 'fk', targetField: 'owner_id' },
      { id: 'e2', source: 'p2', target: 'c', relation: 'fk', targetField: 'owner_id' }
    ]
  )
  const names = [...generateCode(d, 'sql', opts('postgres')).matchAll(/ADD CONSTRAINT (\w+)/g)].map((m) => m[1])
  assert.strictEqual(names.length, 2)
  assert.strictEqual(new Set(names).size, 2)
  assert.deepStrictEqual(names, ['fk_ticket_owner_id', 'fk_ticket_owner_id_2'])
})

test('超长约束名按方言截断并保持唯一（Oracle 30 / 其余 63）', () => {
  const longName = 'a_very_long_customer_relationship_reference_identifier_column'
  const d = doc(
    [
      { id: 'c', label: 'CustomerRelationshipHistoryRecord', fields: [f('id', { type: 'BIGINT', primaryKey: true }), f(longName, { type: 'BIGINT' }), f(longName + '_b', { type: 'BIGINT' })] },
      { id: 'p', label: 'Parent', fields: [f('id', { type: 'BIGINT', primaryKey: true })] }
    ],
    [
      { id: 'e1', source: 'p', target: 'c', relation: 'fk', targetField: longName },
      { id: 'e2', source: 'p', target: 'c', relation: 'fk', targetField: longName + '_b' }
    ]
  )
  for (const [dialect, max] of [['oracle', 30], ['postgres', 63]]) {
    const names = [...generateCode(d, 'sql', opts(dialect)).matchAll(/ADD CONSTRAINT (\w+)/g)].map((m) => m[1])
    assert.strictEqual(names.length, 2, dialect)
    assert.ok(names.every((n) => n.length <= max), `${dialect}: ${names.join(',')}`)
    assert.strictEqual(new Set(names).size, 2, dialect)
  }
})
