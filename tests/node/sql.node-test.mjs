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
