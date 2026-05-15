import { OWNER } from '../config/owner.js'

export default function Footer() {
  return (
    <footer style={{ padding:'5rem 4vw 3rem', borderTop:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexWrap:'wrap', gap:'2rem' }}>
      <div style={{ fontFamily:'var(--font-d)', fontSize:'clamp(2rem,6vw,5.5rem)', fontWeight:800, letterSpacing:'-0.03em', lineHeight:1 }}>
        {OWNER.firstName}<br/><span style={{ color:'var(--accent)' }}>{OWNER.lastName}</span>
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:'0.5rem', textAlign:'right' }}>
        <span style={{ fontFamily:'var(--font-m)', fontSize:'0.8rem', color:'var(--muted)' }}>{OWNER.email}</span>
        <span style={{ fontFamily:'var(--font-m)', fontSize:'0.8rem', color:'var(--muted)' }}>{OWNER.github}</span>
        <span style={{ fontFamily:'var(--font-m)', fontSize:'0.8rem', color:'var(--muted)' }}>{OWNER.linkedin}</span>
      </div>
      <div style={{ width:'100%', fontFamily:'var(--font-m)', fontSize:'0.7rem', color:'var(--muted)', paddingTop:'2rem', borderTop:'1px solid var(--border)', display:'flex', justifyContent:'space-between' }}>
        <span>© {new Date().getFullYear()} {OWNER.firstName} {OWNER.lastName}</span>
        <span>Généré avec Claude AI</span>
      </div>
    </footer>
  )
}
