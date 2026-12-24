import { useEffect, useRef, useState } from 'react'
import { Header, Link, Title } from './common'
import { worksQuery, detailQuery } from './query'
import projects from './projects.json'

type Project = typeof projects[number]
const formatId = (id: number) => String(id).padStart(2, '0')
const previewSrc = (project: Project) => `images/${project.image}-preview.jpg`
const views = { main: '메인', sub: '서브', mobile: '모바일' }

function Detail({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const back = () => location.replace('#works')

  useEffect(() => {
    const panel = dialog.current!
    panel.showModal()
    panel.scrollTop = 0
    panel.querySelector<HTMLElement>('.back')!.focus()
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
          <div className="project-meta">
            <h4>작업 범위 및 기여도</h4><p>Design 100% / Publishing 100%</p>
            <h4>사용 기술 및 디자인 툴</h4><p>{project.skills.join(' / ')}</p>
            <Link href={project.url} label="실서버 바로가기" />
          </div>
        </div>
        <div className="gallery">
          {Object.entries(views).map(([view, name]) => {
            const src = `images/${project.image}-${view}.jpg`
            return <a key={view} href={src} target="_blank" rel="noopener">
              <span>{view} ↗</span>
              <img src={src} alt={`${project.name} ${name} 화면`} />
            </a>
          })}
        </div>
      </div>
      <button className="next-project" onClick={() => location.replace('#works/' + next.id)}>
        다음 프로젝트 <span className="arrow" aria-hidden="true">→</span> <span className="highlight">{next.title}</span>
      </button>
    </article>
  </dialog>
}

export function Works() {
  const [hash, setHash] = useState(location.hash)
  const [hovered, setHovered] = useState<Project>()
  const list = useRef<HTMLDivElement>(null)
  const project = projects.find(p => hash === '#works/' + p.id)
  const current = hovered ?? projects[0]

  useEffect(() => {
    function change() {
      // 화면에서 제거되기 전에 닫아야 목록으로 포커스가 돌아간다.
      if (location.hash === '#works') document.querySelector('dialog')?.close()
      setHash(location.hash)
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('visible')
      observer.disconnect()
    })
    observer.observe(list.current!)
    return () => observer.disconnect()
  }, [])

  return <section id="works">
    <Header />
    <Title text="Works" />
    <div className="sql">
      {worksQuery}<span>{projects.length} rows returned.</span>
    </div>
    <div className="columns">
      <div ref={list} className="project-list" onMouseLeave={() => setHovered(undefined)}>
        <div onMouseEnter={() => setHovered(undefined)}>ID <span>PROJECT</span></div>
        {projects.map((p, i) =>
          <a key={p.id} href={'#works/' + p.id} style={{ animationDelay: i * 90 + 'ms' }}
            onMouseEnter={() => setHovered(p)} onFocus={() => setHovered(p)} onBlur={() => setHovered(undefined)}>
            {formatId(p.id)}<span>{p.title} ↗</span><img src={previewSrc(p)} alt="" />
          </a>)}
      </div>
      <div className="preview">
        <p>PREVIEW / <span>{formatId(current.id)}</span></p>
        <img key={current.id} src={previewSrc(current)} alt="" />
      </div>
    </div>
    {project && <Detail project={project} />}
  </section>
}
