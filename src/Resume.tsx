import { useEffect, useState } from 'react'
import { Header, Link, Title } from './common'
import { resumeQuery } from './query'

const user = 'yang-subin-dev'

function GitHub() {
  const [status, setStatus] = useState('GitHub 불러오는 중…')
  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 8000)
    async function load(path: string) {
      const response = await fetch(`https://api.github.com/users/${user}${path}`, { signal: controller.signal })
      if (!response.ok) throw new Error('GitHub')
      return response.json()
    }
    Promise.all([load(''), load('/repos?sort=updated&per_page=1')])
      .then(([profile, repos]) => {
        const date = repos[0] && new Date(repos[0].updated_at).toLocaleDateString('ko-KR')
        setStatus(`공개 저장소 ${profile.public_repos}개` + (date ? ' · 최근 업데이트 ' + date : ''))
      })
      .catch(() => setStatus('저장소 정보는 GitHub에서 확인해 주세요.'))
      .finally(() => clearTimeout(timer))
    return () => { clearTimeout(timer); controller.abort() }
  }, [])
  return <>
    <Link href={'https://github.com/' + user} label="GitHub" />
    <div className="github" role="status">{status}</div>
  </>
}

export function Resume() {
  return <section id="resume">
    <Header />
    <Title text="Resume" />
    <div className="sql">{resumeQuery}</div>
    <div className="columns">
      <div className="profile">
        <h3>Subin Yang</h3>
        <p className="role">Web Publisher</p>
        <p className="bio" lang="la">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
          nostrud exercitation ullamco laboris.
        </p>
        <Link href="mailto:ydm7920@naver.com" label="ydm7920@naver.com" /><br />
        <GitHub />
      </div>
      <div className="career">
        <h4>근무 이력</h4>
        <dl className="jobs">
          <dt>에스이코리아<small>2021.12 – Now</small></dt>
          <dd>다양한 SI 프로젝트에서 UI/UX 기획과 디자인, 마크업 개발을 담당하며 홈페이지 유지보수도 맡고 있습니다.</dd>
          <dt>카페봄봄<small>2019.07 – 2021.08</small></dt>
          <dd>기획관리팀으로 근무하면서 마케팅 자료를 디자인하여 배포했고 직영점 및 가맹점을 위한 행사를 기획하고 지원했으며 자사 홈페이지의 유지보수를 담당했습니다. </dd>
        </dl>
        <h4>보유 자격</h4>
        <ul>
          <li>정보처리기사<small>2026.09 | 한국산업인력공단</small></li>
          <li>웹디자인개발기능사<small>2020.12 | 한국산업인력공단</small></li>
          <li>GTQ포토샵 2급<small>2017.09 | 한국생산성본부(KPC)</small></li>
        </ul>
        <dl className="skills">
          <dt>Skills</dt><dd>HTML / CSS / JavaScript / TypeScript / React</dd>
          <dt>Tools</dt><dd>Figma / Vite</dd>
          <dt>Scope</dt><dd>Web Publishing / Front-end Development</dd>
        </dl>
      </div>
    </div>
  </section>
}
