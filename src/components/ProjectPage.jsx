import ImagePlaceholder from './ImagePlaceholder.jsx'

export default function ProjectPage({ project, onBack }) {
  return (
    <div className="anim-fade-up" style={{ minHeight:'100vh', paddingTop:'6rem' }}>
      <div onClick={onBack} style={{ display:'inline-flex', alignItems:'center', gap:'0.5rem', fontFamily:'var(--font-m)', fontSize:'0.8rem', color:'var(--muted)', cursor:'pointer', margin:'2rem 4vw', transition:'color 0.2s' }}>
        ← Retour au portfolio
      </div>
      <div style={{ padding:'3rem 4vw 4rem', borderBottom:'1px solid var(--border)' }}>
        <div style={{ fontFamily:'var(--font-m)', fontSize:'0.75rem', color:'var(--accent)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'1rem' }}>
          Projet · {project.createdAt}
        </div>
        <h1 style={{ fontFamily:'var(--font-d)', fontWeight:800, fontSize:'clamp(2.5rem,6vw,5rem)', letterSpacing:'-0.03em', lineHeight:1.05, marginBottom:'0.75rem' }}>{project.title}</h1>
        <div style={{ fontSize:'1.1rem', color:'var(--muted)', marginBottom:'2rem' }}>{project.subtitle}</div>
        <div style={{ display:'flex', flexWrap:'wrap', gap:'0.5rem' }}>
          {(project.tech||[]).map(t => (
            <span key={t} style={{ fontFamily:'var(--font-m)', fontSize:'0.7rem', color:'var(--accent)', background:'rgba(163,240,107,0.08)', border:'1px solid rgba(163,240,107,0.2)', borderRadius:3, padding:'0.25rem 0.75rem' }}>{t}</span>
          ))}
        </div>
      </div>

      <div style={{ padding:'4rem 4vw', maxWidth:860 }}>
        {(project.images||[])[0] && <ImagePlaceholder {...project.images[0]} index={0} />}

        <Section title="Description">
          <p style={{ fontSize:'1rem', lineHeight:1.75, opacity:0.9 }}>{project.description}</p>
        </Section>

        {(project.features||[]).length > 0 && (
          <Section title="Fonctionnalités">
            <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:'0.75rem' }}>
              {project.features.map((f,i) => (
                <li key={i} style={{ display:'flex', alignItems:'flex-start', gap:'0.75rem', fontSize:'0.95rem', lineHeight:1.5 }}>
                  <span style={{ color:'var(--accent)', flexShrink:0, marginTop:'0.15rem' }}>▸</span>{f}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {(project.images||[])[1] && <ImagePlaceholder {...project.images[1]} index={1} />}

        {project.methodology && <Section title="Architecture & Méthodologie"><p style={{ fontSize:'1rem', lineHeight:1.75, opacity:0.9 }}>{project.methodology}</p></Section>}
        {project.challenges && <Section title="Défis techniques"><p style={{ fontSize:'1rem', lineHeight:1.75, opacity:0.9 }}>{project.challenges}</p></Section>}

        {(project.images||[])[2] && <ImagePlaceholder {...project.images[2]} index={2} />}
      </div>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom:'3.5rem' }}>
      <div style={{ fontFamily:'var(--font-d)', fontSize:'0.875rem', fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', color:'var(--muted)', marginBottom:'1.25rem', borderBottom:'1px solid var(--border)', paddingBottom:'0.75rem' }}>{title}</div>
      {children}
    </div>
  )
}
