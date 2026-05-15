export default function ImagePlaceholder({ label, when, index }) {
  return (
    <div style={{ border:'1px dashed rgba(163,240,107,0.35)', borderRadius:4, background:'rgba(163,240,107,0.03)', padding:'3rem 2rem', textAlign:'center', margin:'2rem 0', position:'relative' }}>
      <div style={{ position:'absolute', top:-1, left:'1.5rem', background:'rgba(163,240,107,0.12)', border:'1px solid rgba(163,240,107,0.3)', borderTop:'none', color:'var(--accent)', fontFamily:'var(--font-m)', fontSize:'0.65rem', letterSpacing:'0.08em', textTransform:'uppercase', padding:'0.25rem 0.75rem', borderRadius:'0 0 4px 4px' }}>
        📸 Image à insérer
      </div>
      <div style={{ fontFamily:'var(--font-d)', fontSize:'1rem', fontWeight:700, color:'var(--text)', marginBottom:'0.5rem' }}>{label}</div>
      <div style={{ fontFamily:'var(--font-m)', fontSize:'0.8rem', color:'var(--muted)', lineHeight:1.5 }}>{when}</div>
      <div style={{ marginTop:'1rem', fontSize:'0.72rem', color:'var(--muted)', opacity:0.45, fontFamily:'var(--font-m)' }}>
        {'→ Remplacer par : <img src="./screens/img-'}{index+1}{'.png" alt="'}{label}{'" style="width:100%;border-radius:4px" />'}
      </div>
    </div>
  )
}
