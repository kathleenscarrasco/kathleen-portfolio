import { createRoot } from 'react-dom/client'
import { profile as me, projects, experience, leadership, toolkit, photos, journal, type Photo } from './content'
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
    <p><em>{me.headline}</em>{me.intro}</p>
    <div className="links"><a className="button" href={me.resume} download>Résumé <Arrow down/></a><Socials/></div>
    <a className="scroll" href="#work">Selected work <Arrow down/></a>
  </header>
}

// Illustrative screens only. Replace with approved Amario images when available.
function ClosetPreview() {
  return <figure className="mockup">
    <div className="phones" aria-hidden="true">
      <div className="phone">
        <strong>amario.</strong>
        <span>Friends’ closets</span>
        <div className="garments">
          <svg viewBox="0 0 80 100"><path d="M25 8h7q8 22 16 0h7l-3 31 18 49q-30 8-60 0l18-49Z"/></svg>
          <svg viewBox="0 0 80 100"><path d="M26 10q14 12 28 0l18 14 6 49-11 3-11-34 3 45H21l3-45-11 34-11-3 6-49Z"/></svg>
          <svg viewBox="0 0 80 100"><path d="M19 8h42l7 84H47l-7-56-7 56H12Z"/></svg>
          <svg viewBox="0 0 80 100"><path d="M23 43V29a17 17 0 0 1 34 0v14" fill="none" stroke="currentColor" strokeWidth="5"/><path d="M15 37h50l5 47H10Z"/></svg>
        </div>
      </div>
      <div className="phone">
        <strong>amario.</strong>
        <svg viewBox="0 0 80 100"><path d="M25 8h7q8 22 16 0h7l-3 31 18 49q-30 8-60 0l18-49Z"/></svg>
        <span>Olive midi dress</span><small>Request to borrow</small>
      </div>
    </div>
    <figcaption>Amario · Illustrated concept</figcaption>
  </figure>
}

function Work() {
  return <section id="work">
    <h2>Selected <i>work</i></h2>
    <div className="projects">
      {projects.map((p,index)=><article className="project" key={p.name}>
        {index===0 && !p.images?.length && <ClosetPreview/>}
        {p.images?.map(image=><a key={image.src} className="preview" href={image.src}><img {...image} loading="lazy"/></a>)}
        <div className="story">
          <div className="kicker">{index!==0 && <img src={p.art} alt="" loading="lazy"/>}{p.category} · {p.year}</div>
          <h3>{p.name}</h3>
          <p>{p.problem} {p.contribution}</p>
          <p className="result">{p.impact}</p>
          <p className="tools">{p.tech.join(' · ')}</p>
          <details>
            <summary aria-label={'Technical notes for '+p.name}>Technical notes</summary>
            <p>{p.detail}</p>
          </details>
          {p.url && <a href={p.url}>{p.linkLabel ?? 'Visit project'} <Arrow/></a>}
          {p.repo && <a href={p.repo}>View code <Arrow/></a>}
        </div>
      </article>)}
    </div>
  </section>
}

function Photograph({photo, portrait=false}:{photo:Photo; portrait?:boolean}) {
  const base=(photo.localPreview?'/photo-preview/':'/photos/')+(photo.filename ?? 'IMG_'+photo.id)
  const width=photo.id==='7473'?1200:800
  return <figure className={photo.contain?'uncropped':undefined}>
    <img src={base+'-400.webp'} srcSet={base+'-400.webp 400w, '+base+'-'+width+'.webp '+width+'w'}
      sizes={portrait?'(max-width:760px) 80vw, (max-width:1400px) 39vw, 540px':photo.landscape?'(max-width:760px) 90vw, 44vw':'(max-width:760px) 45vw, (max-width:1400px) 23vw, 330px'}
      width={width} height={Math.round(width*(photo.heightRatio ?? (photo.landscape?3/4:4/3)))}
      loading="lazy" decoding="async" alt={photo.alt}/>
    {photo.caption && <figcaption>{photo.caption}</figcaption>}
  </figure>
}

function About() {
  return <section id="about">
    <div className="bio">
      {photos[0] && <Photograph photo={photos[0]} portrait/>}
      <div>
        <span className="kicker">About me</span>
        <h2>A little bit of <i>everything.</i></h2>
        {me.about.map(line=><p key={line}>{line}</p>)}
        <h3>{me.school}</h3>{me.education}
      </div>
    </div>
    {photos.length>1 && <div className="album">
      {photos.slice(1).map(photo=><Photograph key={photo.id} photo={photo}/>)}
    </div>}
    {journal.length>0 && <details className="journal">
      <summary>More from my camera roll</summary>
      <div className="journal-rows">
        {journal.map((row,index)=>row.length>0 && <div className={index===1?'journal-row landscape-row':'journal-row portrait-row'} key={index}>
          {row.map(photo=><Photograph key={photo.id} photo={photo}/>)}
        </div>)}
      </div>
    </details>}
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
      <section className="toolkit">
        <h2>Technical <i>toolkit</i></h2>
        <dl>{toolkit.map(([title,tools])=><div key={title}><dt>{title}</dt><dd>{tools}</dd></div>)}</dl>
      </section>
      <About/>
    </main>
    <footer id="contact"><h2>Get in <i>touch</i></h2>
      <a href={'mailto:'+me.email}>{me.email} <Arrow/></a>
      <div className="links"><Socials/><a href="#top">Back to top ↑</a></div>
    </footer>
  </>
}

createRoot(document.getElementById('root')!).render(<App/>)
