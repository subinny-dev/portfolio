export const worksQuery = 'SELECT * FROM works;'
export const resumeQuery = 'SELECT * FROM resume;'
export const detailQuery = (id: number) => `SELECT * FROM works WHERE id = ${id};`

// 허용한 조회만 해석한다. 입력 문자열을 실행하지 않는다.
export function parseQuery(input: string) {
  const sql = input.trim().replace(/;$/, '').trim().toLowerCase()
  if (sql === 'help' || sql === 'clear') return sql
  if (/^select\s*\*\s*from\s+resume$/.test(sql)) return 'resume'
  if (/^select\s*\*\s*from\s+works$/.test(sql)) return 'works'
  const match = sql.match(/^select\s*\*\s*from\s+works\s+where\s+id\s*=\s*(\d+)$/)
  if (match) return { id: Number(match[1]) }
}
