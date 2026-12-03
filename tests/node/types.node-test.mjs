import test from 'node:test'
import assert from 'node:assert'
import { generateCode } from '../../src/renderer/src/generate/generators.ts'

function colTypes(types, sqlDialect) {
  const doc = { id: 'm', name: 'd', kind: 'physical', nodes: [{ id: 'a', label: 'T', fields: types.map((t, i) => ({ id: 'f' + i, name: 'c' + i, type: t })) }], edges: [] }
  const lines = generateCode(doc, 'sql', { sqlDialect, naming: 'snake_case' }).split('\n').filter((l) => /^ {2}c\d+ /.test(l))
  return lines.map((l) => l.trim().replace(/^c\d+ /, '').replace(/,$/, ''))
}

test('用户写明的 DECIMAL/NUMERIC 精度与刻度被保留', () => {
  assert.deepStrictEqual(colTypes(['DECIMAL(10,2)', 'NUMERIC(8)', 'decimal(18, 4)', 'DECIMAL'], 'mysql'),
    ['DECIMAL(10,2)', 'DECIMAL(8,0)', 'DECIMAL(18,4)', 'DECIMAL(12,2)'])
  assert.deepStrictEqual(colTypes(['DECIMAL(10,2)'], 'postgres'), ['NUMERIC(10,2)'])
  assert.deepStrictEqual(colTypes(['DECIMAL(10,2)'], 'sqlserver'), ['DECIMAL(10,2)'])
  assert.deepStrictEqual(colTypes(['DECIMAL(10,2)'], 'oracle'), ['NUMBER(10,2)'])
})

test('非法的精度（刻度大于精度）回退到默认 (12,2)', () => {
  assert.deepStrictEqual(colTypes(['DECIMAL(2,5)'], 'mysql'), ['DECIMAL(12,2)'])
})

test('TINYINT(1) 与 BIT 是布尔，不是整数/字符串', () => {
  assert.deepStrictEqual(colTypes(['TINYINT(1)', 'BIT', 'BOOLEAN'], 'postgres'), ['BOOLEAN', 'BOOLEAN', 'BOOLEAN'])
  assert.deepStrictEqual(colTypes(['TINYINT(1)', 'BIT'], 'mysql'), ['TINYINT(1)', 'TINYINT(1)'])
})

test('POINT / INTERVAL / LONGBLOB 不再因包含 INT、LONG 子串被当成整数', () => {
  assert.deepStrictEqual(colTypes(['POINT', 'INTERVAL', 'LONGBLOB'], 'postgres'), ['VARCHAR(255)', 'VARCHAR(255)', 'VARCHAR(255)'])
})

test('真正的整数类型族与长整型仍然正确', () => {
  assert.deepStrictEqual(colTypes(['INT', 'INTEGER', 'SMALLINT', 'TINYINT', 'MEDIUMINT', 'INT(11)', 'BIGINT', 'LONG'], 'postgres'),
    ['INTEGER', 'INTEGER', 'INTEGER', 'INTEGER', 'INTEGER', 'INTEGER', 'BIGINT', 'BIGINT'])
})
