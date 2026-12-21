import { createRoot } from 'react-dom/client'
import { profile as me, projects, experience, leadership } from './content'
import './style.css'

function Arrow({down=false}) {
  return <svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d={down ? 'M10 2v15m-6-6 6 6 6-6' : 'M4 16 16 4M5 4h11v11'}/>
  </svg>
}

function Socials() {
  return <>
    <a href={me.linkedin}>LinkedIn <Arrow/></a>
    {me.github && <a href={me.github}>GitHub <Arrow/></a>}
  </>
}

function Hero() {
  return <header id="top">
    <nav aria-label="Main">
      <a className="logo" href="#top" aria-label="Kathleen Carrasco home">K<i>C</i></a>
      <div><a href="#work">Work</a><a href="#experience">Experience</a><a href="#about">About</a></div>
      <a className="contact" href="#contact">Contact <Arrow/></a>
    </nav>
    <div className="portrait">
      <div className="orb" aria-hidden="true"><div className="orbit"><b/><b/></div></div>
      <h1>{me.first} <i>{me.last}</i></h1>
    </div>
    <p>{me.intro}</p>
    <div className="links"><a className="button" href={me.resume} download>Résumé <Arrow down/></a><Socials/></div>
    <a className="scroll" href="#work" aria-label="Scroll to selected work"><Arrow down/></a>
  </header>
}

function Work() {
  return <section id="work">
    <h2>Selected <i>work</i></h2>
    {projects.map(p=><details key={p.name}>
      <summary><img src={p.art} alt="" loading="lazy"/><span>{p.name}</span><span>{p.category}</span><small>{p.year}</small><b aria-hidden="true"/></summary>
      <div className="case">
        <div><h3>Problem</h3><p>{p.problem}</p><h3>My contribution</h3><p>{p.contribution}</p></div>
        <div><h3>Impact & scope</h3><p>{p.impact}</p><h3>Tools & methods</h3><p>{p.tech.join(' · ')}</p>
        <div className="project-links">
          {p.url && <a href={p.url}>Visit project <Arrow/></a>}
          {p.repo && <a href={p.repo}>View code <Arrow/></a>}
        </div></div>
        {p.images?.map(image=><a key={image.src} className="preview" href={image.src}><img {...image} loading="lazy"/></a>)}
      </div>
    </details>)}
  </section>
}

function Timeline() {
  return <section id="experience">
    <h2>Experience</h2>
    {experience.map(([date,org,role,body])=><article key={org}>
      <small>{date}</small><div><h3>{org}</h3>{role}<p>{body}</p></div>
    </article>)}
    <article><small>Leadership</small><div>{leadership.map(([org,role])=><div key={org}><h3>{org}</h3><p>{role}</p></div>)}</div></article>
  </section>
}

function App() {
  return <>
    <a className="skip" href="#work">Skip to work</a>
    <Hero/>
    <main>
      <Work/>
      <Timeline/>
      <section id="about"><h2>About <i>me</i></h2><div>
        {me.about.map(line=><p key={line}>{line}</p>)}
        <h3>{me.school}</h3>{me.education}
      </div></section>
    </main>
    <footer id="contact"><h2>Get in <i>touch</i></h2>
      <a href={'mailto:'+me.email}>{me.email} <Arrow/></a>
      <div className="links"><Socials/><a href="#top">Back to top ↑</a></div>
    </footer>
  </>
}

createRoot(document.getElementById('root')!).render(<App/>)
