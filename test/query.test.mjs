import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseQuery, worksQuery, resumeQuery, detailQuery } from '../src/query.ts'

test('허용한 명령을 해석한다', () => {
  assert.equal(parseQuery(worksQuery), 'works')
  assert.equal(parseQuery(resumeQuery), 'resume')
  assert.deepEqual(parseQuery(detailQuery(2)), { id: 2 })
  assert.equal(parseQuery('  select*from works  '), 'works')
  assert.equal(parseQuery('HELP;'), 'help')
  assert.equal(parseQuery('clear'), 'clear')
})

test('그 밖의 입력은 거부한다', () => {
  for (const sql of ['', 'works', 'SELECT * FROM users;', 'SELECT * FROM works; DROP', 'SELECT * FROM works WHERE id = -1;', 'SELECT * FROM resume WHERE id = 1;']) {
    assert.equal(parseQuery(sql), undefined, sql)
  }
})
