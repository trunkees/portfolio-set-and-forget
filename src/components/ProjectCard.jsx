import { useState } from 'react'

export default function ProjectCard({ project, index, onClick }) {
  const [hover, setHover] = useState(false)
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ background: hover ? 'var(--surface)' : 'var(--bg)', padding:'2rem', cursor:'pointer', position:'relative', transition:'background 0.2s' }}
    >
      <div style={{ fontFamily:'var(--font-m)', fontSize:'0.75rem', color:'var(--muted)', marginBottom:'1.5rem' }}>{String(index+1).padStart(2,'0')}</div>
      <div style={{ fontFamily:'var(--font-d)', fontSize:'1.35rem', fontWeight:700, letterSpacing:'-0.01em', marginBottom:'0.5rem' }}>{project.title}</div>
      <div style={{ fontSize:'0.875rem', color:'var(--muted)', marginBottom:'1.5rem' }}>{project.subtitle}</div>
      <div style={{ display:'flex', flexWrap:'wrap', gap:'0.5rem' }}>
        {(project.tech||[]).slice(0,4).map(t => (
          <span key={t} style={{ fontFamily:'var(--font-m)', fontSize:'0.7rem', color:'var(--accent)', background:'rgba(163,240,107,0.08)', border:'1px solid rgba(163,240,107,0.2)', borderRadius:3, padding:'0.2rem 0.6rem' }}>{t}</span>
        ))}
      </div>
      {hover && <div style={{ position:'absolute', right:'1.5rem', top:'50%', transform:'translateY(-50%)', color:'var(--accent)', fontSize:'1.5rem' }}>→</div>}
    </div>
  )
}
