import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { reducedMotion } from './common'
import { Intro } from './Terminal'
import { Works } from './Works'
import { Resume } from './Resume'

// 짧은 휠 입력도 한 화면씩 이동하고, 긴 섹션 안에서는 기본 스크롤을 유지한다.
function pageScroll() {
  const desktop = matchMedia('screen and (min-width: 768px) and (hover: hover)')
  const sections = Array.from(document.querySelectorAll('main > section'))
  const root = document.documentElement
  let frame = 0
  let distance = 0
  let locked = false
  let idle = 0

  function stop() {
    cancelAnimationFrame(frame)
    frame = 0
    root.classList.remove('scrolling')
  }

  function move(target: number) {
    if (reducedMotion.matches) return window.scrollTo({ top: target, behavior: 'instant' })
    const start = scrollY
    const time = performance.now()
    root.classList.add('scrolling')
    function step(now: number) {
      const t = Math.min(1, Math.max(0, (now - time) / 900))
      const ease = (1 - Math.cos(Math.PI * t)) / 2
      window.scrollTo({ top: start + (target - start) * ease, behavior: 'instant' })
      if (t < 1) frame = requestAnimationFrame(step)
      else stop()
    }
    frame = requestAnimationFrame(step)
  }

  function wheel(e: WheelEvent) {
    if (!desktop.matches || document.querySelector('dialog[open]')) return
    if (e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return
    if (frame) {
      e.preventDefault()
      return
    }

    const direction = Math.sign(e.deltaY)
    const index = sections.findIndex(section => {
      const rect = section.getBoundingClientRect()
      return Math.abs(direction > 0 ? rect.bottom - innerHeight : rect.top) <= 1
    })
    const next = sections[index + direction]
    if (!locked && (index < 0 || !next)) return

    e.preventDefault()
    clearTimeout(idle)
    idle = window.setTimeout(() => { locked = false; distance = 0 }, 200)
    if (locked) return
    distance += e.deltaMode === 0 ? e.deltaY : direction * 40
    if (Math.abs(distance) < 35) return
    locked = true
    const rect = next.getBoundingClientRect()
    move(scrollY + (direction > 0 ? rect.top : rect.bottom - innerHeight))
  }

  window.addEventListener('wheel', wheel, { passive: false })
  window.addEventListener('hashchange', stop)
  window.addEventListener('resize', stop)
  return () => {
    stop()
    clearTimeout(idle)
    window.removeEventListener('hashchange', stop)
    window.removeEventListener('resize', stop)
    window.removeEventListener('wheel', wheel)
  }
}

// 브라우저가 주소의 섹션을 찾을 때는 아직 렌더링 전이다. 새로고침은 읽던 위치를 유지하도록 제외한다.
function openLinkedSection() {
  const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  if (entry?.type !== 'navigate') return
  document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
}

function Portfolio() {
  useEffect(pageScroll, [])
  useEffect(openLinkedSection, [])
  return <>
    <Intro />
    <Works />
    <Resume />
  </>
}

createRoot(document.querySelector('main')!).render(<Portfolio />)
