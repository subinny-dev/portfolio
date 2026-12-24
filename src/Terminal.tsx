import { useRef, useState, type PointerEvent } from 'react'
import { parseQuery, worksQuery, resumeQuery, detailQuery } from './query'
import { Header, Title } from './common'
import projects from './projects.json'

function EnterKey() {
  const dragged = useRef(false)
  function drag(event: PointerEvent<HTMLButtonElement>) {
    const { currentTarget: key, clientX, clientY, pointerId } = event
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    dragged.current = false
    key.setPointerCapture(pointerId)
    key.onpointermove = move => {
      const x = move.clientX - clientX
      const y = move.clientY - clientY
      if (Math.hypot(x, y) > 5) dragged.current = true
      if (dragged.current) key.style.translate = `${x / rem}rem ${y / rem}rem`
    }
    key.onlostpointercapture = () => {
      key.onpointermove = null
      key.style.translate = ''
    }
  }
  return <button className="key" aria-label="쿼리 실행" onPointerDown={drag}
    onClick={e => { if (dragged.current && e.detail) e.preventDefault() }}>
    <span>ENTER</span>
  </button>
}

export function Intro() {
  const [replay, setReplay] = useState(0)
  const [message, setMessage] = useState('')
  const [help, setHelp] = useState(false)
  const examples = help ? [detailQuery(1)] : [worksQuery, resumeQuery]
  const input = useRef<HTMLInputElement>(null)
  const history = useRef<string[]>([])
  const cursor = useRef(0)
  const swipe = useRef<React.Touch | null>(null)

  function execute() {
    const field = input.current!
    const sql = field.value.trim()
    const command = parseQuery(sql)
    if (sql && history.current.at(-1) !== sql) history.current.push(sql)
    cursor.current = history.current.length
    field.focus()
    setMessage('')
    if (!command) return setMessage('쿼리를 확인해 주세요. HELP로 명령어 보기')
    if (command === 'clear') {
      setHelp(false)
      field.value = ''
      return
    }
    if (command === 'help') {
      setHelp(true)
      return
    }
    if (typeof command === 'object') {
      if (!projects.some(p => p.id === command.id)) return setMessage('해당 ID의 프로젝트가 없습니다.')
      location.hash = 'works/' + command.id
      return
    }
    location.hash = command
    document.querySelector<HTMLAnchorElement>(location.hash + ' a')?.focus({ preventScroll: true })
  }

  return <section id="desktop"
    onTouchStart={e => {
      const control = (e.target as Element).closest('input, button, a')
      const fits = e.currentTarget.offsetHeight <= innerHeight + 1
      swipe.current = !control && fits && e.touches.length === 1 ? e.touches[0] : null
    }}
    onTouchEnd={e => {
      const start = swipe.current
      swipe.current = null
      if (!start || e.touches.length) return
      const end = e.changedTouches[0]
      const dy = start.clientY - end.clientY
      if (dy > 45 && dy > Math.abs(end.clientX - start.clientX)) {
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
        <button type="button" className="help" aria-expanded={help}
          onClick={() => { setHelp(!help); setMessage('') }}>{help ? 'BACK' : 'HELP'}</button>
        <input ref={input} id="query" defaultValue={worksQuery} spellCheck={false} enterKeyHint="go"
          autoCapitalize="off" onKeyDown={e => {
            if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
            e.preventDefault()
            const i = cursor.current + (e.key === 'ArrowUp' ? -1 : 1)
            if (i < 0 || i > history.current.length) return
            cursor.current = i
            e.currentTarget.value = history.current[i] ?? ''
          }} />
        <div className="choices">
          {examples.map(sql =>
            <button key={sql} type="button" onClick={() => {
              const field = input.current!
              field.value = sql
              field.focus()
              if (help) field.setSelectionRange(sql.lastIndexOf(' ') + 1, sql.indexOf(';'))
              setMessage('')
            }}>{help ? sql.slice(sql.indexOf('WHERE')) : sql}</button>)}
        </div>
        <output aria-live="polite">
          {message || (help && <>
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
