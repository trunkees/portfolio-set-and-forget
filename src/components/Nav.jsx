import { OWNER } from '../config/owner.js'

export default function Nav({ onHome, onStudio, projectCount }) {
  const scroll = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <nav style={{ position:'fixed', top:0, left:0, right:0, zIndex:100, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'1.25rem 4vw', borderBottom:'1px solid var(--border)', background:'rgba(5,5,12,0.85)', backdropFilter:'blur(16px)' }}>
      <div onClick={onHome} style={{ fontFamily:'var(--font-d)', fontWeight:800, fontSize:'1.05rem', letterSpacing:'-0.02em', cursor:'pointer' }}>
        {OWNER.firstName} <span style={{ color:'var(--accent)' }}>{OWNER.lastName.charAt(0)}.</span>
      </div>
      <div style={{ display:'flex', gap:'2rem', alignItems:'center' }}>
        <span onClick={() => scroll('projects')} style={{ color:'var(--muted)', fontSize:'0.875rem', fontFamily:'var(--font-m)', cursor:'pointer' }}>
          Projets ({projectCount})
        </span>
        <span onClick={() => scroll('veille')} style={{ color:'var(--muted)', fontSize:'0.875rem', fontFamily:'var(--font-m)', cursor:'pointer' }}>
          Veille
        </span>
        <button onClick={onStudio} style={{ background:'var(--accent)', color:'#050508', fontFamily:'var(--font-m)', fontSize:'0.8rem', fontWeight:500, border:'none', borderRadius:4, padding:'0.45rem 1rem', cursor:'pointer' }}>
          ⌨ Studio
        </button>
      </div>
    </nav>
  )
}
