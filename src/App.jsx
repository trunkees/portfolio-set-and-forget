import { useState } from 'react'
import { OWNER, TICKER_ITEMS } from './config/owner.js'
import { usePortfolio } from './hooks/usePortfolio.js'
import Nav from './components/Nav.jsx'
import ProjectCard from './components/ProjectCard.jsx'
import VeilleCard from './components/VeilleCard.jsx'
import ProjectPage from './components/ProjectPage.jsx'
import ArticlePage from './components/ArticlePage.jsx'
import Footer from './components/Footer.jsx'
import StudioView from './components/studio/StudioView.jsx'

// ── Hero ──────────────────────────────────────────────────────────────────
function Hero({ onProjects, projectCount }) {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]
  return (
    <>
      <section style={{ padding:'14rem 4vw 8rem', position:'relative' }}>
        <div style={{ fontFamily:'var(--font-m)', fontSize:'0.8rem', color:'var(--accent)', letterSpacing:'0.12em', textTransform:'uppercase', marginBottom:'2rem', animation:'fadeUp 0.6s ease both' }}>
          — Portfolio développeur
        </div>
        <h1 style={{ fontFamily:'var(--font-d)', fontWeight:800, fontSize:'clamp(3.5rem,8vw,7rem)', lineHeight:1, letterSpacing:'-0.03em', marginBottom:'1.5rem', animation:'fadeUp 0.6s 0.1s ease both' }}>
          {OWNER.firstName}<br/><span style={{ color:'var(--accent)' }}>{OWNER.lastName}</span>
        </h1>
        <p style={{ fontSize:'1.15rem', color:'var(--muted)', maxWidth:520, marginBottom:'3rem', animation:'fadeUp 0.6s 0.2s ease both' }}>
          {OWNER.role} · {OWNER.bio}
        </p>
        <div style={{ display:'flex', gap:'1rem', animation:'fadeUp 0.6s 0.3s ease both' }}>
          <button onClick={onProjects} style={{ background:'var(--accent)', color:'#050508', fontFamily:'var(--font-d)', fontWeight:700, fontSize:'0.9rem', border:'none', borderRadius:4, padding:'0.8rem 2rem', cursor:'pointer' }}>
            Voir les projets →
          </button>
          <button onClick={() => document.getElementById('veille')?.scrollIntoView({ behavior:'smooth' })} style={{ background:'transparent', color:'var(--text)', fontFamily:'var(--font-m)', fontSize:'0.85rem', border:'1px solid var(--border)', borderRadius:4, padding:'0.75rem 1.5rem', cursor:'pointer' }}>
            Veille techno
          </button>
        </div>
        <div style={{ position:'absolute', right:'4vw', bottom:'8rem', textAlign:'right', animation:'fadeUp 0.6s 0.4s ease both' }}>
          <div style={{ fontFamily:'var(--font-d)', fontSize:'clamp(4rem,10vw,9rem)', fontWeight:800, lineHeight:1, color:'transparent', WebkitTextStroke:'1px var(--border)' }}>
            {String(projectCount).padStart(2,'0')}
          </div>
          <div style={{ fontFamily:'var(--font-m)', fontSize:'0.75rem', color:'var(--muted)', letterSpacing:'0.1em', textTransform:'uppercase' }}>Projets</div>
        </div>
      </section>
      <div style={{ overflow:'hidden', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)', padding:'1rem 0', whiteSpace:'nowrap' }}>
        <div style={{ display:'inline-flex', animation:'marquee 18s linear infinite' }}>
          {items.map((item, i) => (
            <span key={i} style={{ fontFamily:'var(--font-m)', fontSize:'0.8rem', color:'var(--muted)', padding:'0 3rem' }}>
              <span style={{ color:'var(--accent)', marginRight:'0.5rem' }}>✦</span>{item}
            </span>
          ))}
        </div>
      </div>
    </>
  )
}

// ── Sections ──────────────────────────────────────────────────────────────
function Empty({ label }) {
  return (
    <div style={{ padding:'5rem 2rem', textAlign:'center', border:'1px dashed var(--border)', borderRadius:4 }}>
      <div style={{ fontFamily:'var(--font-d)', fontSize:'1.1rem', color:'var(--muted)', marginBottom:'0.5rem' }}>Aucun contenu encore</div>
      <div style={{ fontSize:'0.875rem', color:'var(--muted)', opacity:0.6 }}>Lance le Studio → {label}</div>
    </div>
  )
}

function ProjectsSection({ projects, onSelect }) {
  return (
    <section style={{ padding:'6rem 4vw' }} id="projects">
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom:'3rem' }}>
        <h2 style={{ fontFamily:'var(--font-d)', fontSize:'clamp(1.5rem,3vw,2.25rem)', fontWeight:800, letterSpacing:'-0.02em' }}>
          Mes <span style={{ color:'var(--accent)' }}>projets</span>
        </h2>
        <span style={{ fontFamily:'var(--font-m)', fontSize:'0.8rem', color:'var(--muted)' }}>{projects.length} projet{projects.length !== 1 ? 's' : ''}</span>
      </div>
      {projects.length === 0
        ? <Empty label="Générateur de Projet" />
        : <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(340px,1fr))', gap:1, background:'var(--border)', border:'1px solid var(--border)' }}>
            {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} onClick={() => onSelect(p)} />)}
          </div>
      }
    </section>
  )
}

function VeilleSection({ articles, onSelect }) {
  return (
    <section style={{ padding:'6rem 4vw' }} id="veille">
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom:'3rem' }}>
        <h2 style={{ fontFamily:'var(--font-d)', fontSize:'clamp(1.5rem,3vw,2.25rem)', fontWeight:800, letterSpacing:'-0.02em' }}>
          Veille <span style={{ color:'var(--accent)' }}>technologique</span>
        </h2>
        <span style={{ fontFamily:'var(--font-m)', fontSize:'0.8rem', color:'var(--muted)' }}>{articles.length} article{articles.length !== 1 ? 's' : ''}</span>
      </div>
      {articles.length === 0
        ? <Empty label="Générateur de Veille" />
        : <div style={{ display:'flex', flexDirection:'column', gap:1, background:'var(--border)', border:'1px solid var(--border)' }}>
            {articles.map(a => <VeilleCard key={a.id} article={a} onClick={() => onSelect(a)} />)}
          </div>
      }
    </section>
  )
}

// ── Root App ──────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView]                     = useState('home')
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedArticle, setSelectedArticle] = useState(null)
  const portfolio                           = usePortfolio()

  const go = (v, data = null) => {
    if (v === 'project') setSelectedProject(data)
    if (v === 'article') setSelectedArticle(data)
    setView(v)
    window.scrollTo(0, 0)
  }

  // Expose select handler to StudioView
  portfolio.onSelect = go

  return (
    <div>
      {view !== 'studio' && (
        <Nav onHome={() => go('home')} onStudio={() => go('studio')} projectCount={portfolio.projects.length} />
      )}

      {view === 'home' && (
        <>
          <Hero onProjects={() => document.getElementById('projects')?.scrollIntoView({ behavior:'smooth' })} projectCount={portfolio.projects.length} />
          <hr style={{ border:'none', borderTop:'1px solid var(--border)', margin:'0 4vw' }} />
          <ProjectsSection projects={portfolio.projects} onSelect={p => go('project', p)} />
          <hr style={{ border:'none', borderTop:'1px solid var(--border)', margin:'0 4vw' }} />
          <VeilleSection articles={portfolio.articles} onSelect={a => go('article', a)} />
          <hr style={{ border:'none', borderTop:'1px solid var(--border)', margin:'0 4vw' }} />
          <Footer />
        </>
      )}

      {view === 'project'  && selectedProject && <ProjectPage project={selectedProject} onBack={() => go('home')} />}
      {view === 'article'  && selectedArticle && <ArticlePage article={selectedArticle}  onBack={() => go('home')} />}
      {view === 'studio'   && <StudioView onBack={() => go('home')} portfolio={portfolio} />}
    </div>
  )
}
