import { useEffect, useRef, useState } from 'react'
import { Header, Link, Title } from './common'
import { worksQuery, detailQuery } from './query'
import projects from './projects.json'

type Project = typeof projects[number]
const number = (id: number) => String(id).padStart(2, '0')
const preview = (p: Project) => `images/${p.image}-preview.jpg`

function Detail({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const back = () => location.replace('#works')

  useEffect(() => {
    const panel = dialog.current!
    panel.showModal()
    panel.scrollTop = 0
    return () => panel.close()
  }, [project])

  return <dialog ref={dialog} aria-label={project.title} onCancel={back}>
    <article>
      <Header back={back} />
      <Title key={project.id} text={project.title} />
      <div className="sql">{detailQuery(project.id)}<span>1 row returned.</span></div>
      <div className="columns">
        <div className="info">
          <h3>{project.name}</h3>
          <h4>프로젝트 개요</h4>
          <h5>[기획 배경]</h5>
          <p>{project.background}</p>
          <h5>[디자인 및 구현]</h5>
          {project.implementation.map(text => <p key={text}>{text}</p>)}
          {project.result && <>
            <h5>[적용 결과]</h5>
            <p>{project.result}</p>
          </>}
          <div className="details">
            <h4>작업 범위 및 기여도</h4><p>Design 100% / Publishing 100%</p>
            <h4>사용 기술 및 디자인 툴</h4><p>{project.skills.join(' / ')}</p>
            <Link href={project.url} label="실서버 바로가기" />
          </div>
        </div>
        <div className="gallery">
          {['main', 'sub', 'mobile'].map((view, i) => {
            const src = `images/${project.image}-${view}.jpg`
            return <a key={view} href={src} target="_blank" rel="noopener">
              <span>{view} ↗</span>
              <img src={src} alt={project.name + ' ' + ['메인', '서브', '모바일'][i] + ' 화면'} />
            </a>
          })}
        </div>
      </div>
      <button className="next" onClick={() => location.replace('#works/' + next.id)}>
        다음 프로젝트 <span className="arrow" aria-hidden="true">→</span> <span className="highlight">{next.title}</span>
      </button>
    </article>
  </dialog>
}

export function Works() {
  const [hash, setHash] = useState(location.hash)
  const [hover, setHover] = useState<Project>()
  const list = useRef<HTMLDivElement>(null)
  const project = projects.find(p => hash === '#works/' + p.id)
  const current = hover ?? projects[0]

  useEffect(() => {
    const change = () => setHash(location.hash)
    window.addEventListener('hashchange', change)
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('visible')
      observer.disconnect()
    })
    observer.observe(list.current!)
    return () => {
      window.removeEventListener('hashchange', change)
      observer.disconnect()
    }
  }, [])

  return <section id="works">
    <Header />
    <Title text="Works" />
    <div className="sql">
      {worksQuery}<span>{projects.length} rows returned.</span>
    </div>
    <div className="columns">
      <div ref={list} className="list" onMouseLeave={() => setHover(undefined)}>
        <div onMouseEnter={() => setHover(undefined)}>ID <span>PROJECT</span></div>
        {projects.map((p, i) =>
          <button key={p.id} style={{ animationDelay: i * 90 + 'ms' }}
            onMouseEnter={() => setHover(p)} onFocus={() => setHover(p)} onBlur={() => setHover(undefined)}
            onClick={() => { location.hash = 'works/' + p.id }}>
            {number(p.id)}<span>{p.title} ↗</span><img src={preview(p)} alt="" />
          </button>)}
      </div>
      <div className="preview">
        <p>PREVIEW / <span>{number(current.id)}</span></p>
        <img key={current.id} src={preview(current)} alt="" />
      </div>
    </div>
    {project && <Detail project={project} />}
  </section>
}
