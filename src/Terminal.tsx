import { useRef, useState, type PointerEvent } from 'react'
import { parseQuery, worksQuery, resumeQuery, detailQuery } from './query'
import { Header, Title } from './common'
import projects from './projects.json'

function EnterKey() {
  const start = useRef({ x: 0, y: 0 })
  const dragged = useRef(false)

  function startDrag(e: PointerEvent<HTMLButtonElement>) {
    start.current = { x: e.clientX, y: e.clientY }
    dragged.current = false
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function drag(e: PointerEvent<HTMLButtonElement>) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const x = e.clientX - start.current.x
    const y = e.clientY - start.current.y
    if (Math.hypot(x, y) > 5) dragged.current = true
    if (dragged.current) e.currentTarget.style.translate = `${x}px ${y}px`
  }

  return <button className="enter-key" aria-label="쿼리 실행"
    onPointerDown={startDrag} onPointerMove={drag}
    onLostPointerCapture={e => { e.currentTarget.style.translate = '' }}
    onClick={e => { if (dragged.current && e.detail) e.preventDefault() }}>
    <span>ENTER</span>
  </button>
}

export function Intro() {
  const [replay, setReplay] = useState(0)
  const [message, setMessage] = useState('')
  const [help, setHelp] = useState<'works' | 'resume' | null>(null)
  const examples = help ? [detailQuery(1)] : [worksQuery, resumeQuery]
  const input = useRef<HTMLInputElement>(null)
  const history = useRef<string[]>([])
  const historyIndex = useRef(0)
  const swipeStart = useRef<{ x: number; y: number } | null>(null)

  function showHelp(sql: string) {
    setMessage('')
    setHelp(parseQuery(sql) === 'resume' ? 'resume' : 'works')
  }

  function execute() {
    const field = input.current!
    const sql = field.value.trim()
    const command = parseQuery(sql)
    if (sql && history.current.at(-1) !== sql) history.current.push(sql)
    historyIndex.current = history.current.length
    field.focus()
    setMessage('')
    if (!command) return setMessage('쿼리를 확인해 주세요. HELP로 명령어 보기')
    if (command === 'clear') {
      setHelp(null)
      field.value = ''
      return
    }
    if (command === 'help') {
      setHelp('works')
      return
    }
    if (typeof command === 'object') {
      if (!projects.some(p => p.id === command.id)) return setMessage('해당 ID의 프로젝트가 없습니다.')
      location.hash = 'works/' + command.id
      return
    }
    location.hash = command
    document.getElementById(command)!.scrollIntoView() // 주소가 이미 같으면 브라우저가 이동하지 않는다.
    document.querySelector<HTMLAnchorElement>(location.hash + ' a')?.focus({ preventScroll: true })
  }

  return <section id="desktop"
    onTouchStart={e => {
      const control = (e.target as Element).closest('input, button, a')
      const fits = e.currentTarget.offsetHeight <= innerHeight + 1
      const { clientX: x, clientY: y } = e.touches[0]
      swipeStart.current = !control && fits && e.touches.length === 1 ? { x, y } : null
    }}
    onTouchEnd={e => {
      const start = swipeStart.current
      swipeStart.current = null
      if (!start || e.touches.length) return
      const end = e.changedTouches[0]
      const dy = start.y - end.clientY
      if (dy > 45 && dy > Math.abs(end.clientX - start.x)) {
        requestAnimationFrame(() => document.getElementById('works')?.scrollIntoView())
      }
    }}>
    <Header replay={() => setReplay(replay + 1)} />
    <div className="intro">
      <div>
        <Title intro key={replay} text={'Hello,\nWorld!'} />
        <p>디자인으로 시작해 코드로 완성합니다.</p>
        <nav><a href="#works">Works</a><a href="#resume">Resume</a></nav>
      </div>
      <form className="terminal" autoComplete="off" onSubmit={e => { e.preventDefault(); execute() }}>
        <label htmlFor="query">subin@portfolio</label>
        <button type="button" className="help" aria-expanded={!!help}
          onClick={() => {
            if (help) {
              setHelp(null)
              setMessage('')
            } else {
              showHelp(input.current!.value)
              input.current!.focus({ preventScroll: true })
            }
          }}>{help ? 'BACK' : 'HELP'}</button>
        <input ref={input} id="query" defaultValue={worksQuery} spellCheck={false} enterKeyHint="go"
          onChange={e => { if (help) showHelp(e.currentTarget.value) }}
          autoCapitalize="off" onKeyDown={e => {
            if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
            e.preventDefault()
            const index = historyIndex.current + (e.key === 'ArrowUp' ? -1 : 1)
            if (index < 0 || index > history.current.length) return
            historyIndex.current = index
            e.currentTarget.value = history.current[index] ?? ''
            if (help) showHelp(e.currentTarget.value)
          }} />
        {help !== 'resume' && <div className="choices">
          {examples.map(sql =>
            <button key={sql} type="button" onClick={() => {
              const field = input.current!
              field.value = sql
              field.focus()
              if (help) field.setSelectionRange(sql.lastIndexOf(' ') + 1, sql.indexOf(';'))
              setMessage('')
            }}>{help ? sql.slice(sql.indexOf('WHERE')) : sql}</button>)}
        </div>}
        <output aria-live="polite">
          {message || (help === 'resume' ? '이력서 페이지로 이동합니다.' : help && <>
            예시 선택 후 1~{projects.length} 중 하나를 입력하고 Enter를 누르면 해당 프로젝트가 열립니다.
            <small>↑↓ 기록 · CLEAR</small>
          </>)}
        </output>
        <EnterKey />
      </form>
    </div>
    <a className="explore" href="#works">↓ Explore works</a>
  </section>
}
