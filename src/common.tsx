import { useEffect, useRef, useState } from 'react'

export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

export function Header({ back, replay }: { back?: () => void; replay?: () => void }) {
  return <header>
    <a className="logo" href="#desktop" onClick={replay}>Subin</a>
    {back ? <button className="back" onClick={back}>← Back to Works</button>
      : !replay && <a href="#desktop">← Desktop</a>}
  </header>
}

export function Title({ text, intro = false }: { text: string; intro?: boolean }) {
  const Tag = intro ? 'h1' : 'h2'
  const heading = useRef<HTMLHeadingElement>(null)
  const [count, setCount] = useState(text.length)

  useEffect(() => {
    if (reducedMotion.matches) return
    let timer: number
    function type(i: number) {
      setCount(i)
      if (i < text.length) timer = window.setTimeout(() => type(i + 1), text[i] === '\n' ? 380 : intro ? 140 : 95)
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .3) return
      clearTimeout(timer)
      type(0)
    }, { threshold: .3 })
    function watch() {
      observer.disconnect()
      if (!document.hidden && heading.current) observer.observe(heading.current)
    }
    document.fonts.ready.then(watch)
    document.addEventListener('visibilitychange', watch)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
      document.removeEventListener('visibilitychange', watch)
    }
  }, [text, intro])

  return <Tag ref={heading} aria-label={text}>
    {count < text.length
      ? <><span className="typed">{text.slice(0, count)}</span><span>{text.slice(count)}</span></>
      : text}
  </Tag>
}

export function Link({ href, label }: { href: string; label: string }) {
  return <a href={href} target={href.startsWith('https:') ? '_blank' : undefined} rel="noopener">
    <span className="highlight">{label}</span> <span className="arrow" aria-hidden="true">↗</span>
  </a>
}
