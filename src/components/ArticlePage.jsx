export default function ArticlePage({ article, onBack }) {
  const TREND_COLOR = { hausse:'#a3f06b', stable:'var(--muted)', baisse:'#ff4d6d' }
  return (
    <div className="anim-fade-up" style={{ minHeight:'100vh', paddingTop:'6rem' }}>
      <div onClick={onBack} style={{ display:'inline-flex', alignItems:'center', gap:'0.5rem', fontFamily:'var(--font-m)', fontSize:'0.8rem', color:'var(--muted)', cursor:'pointer', margin:'2rem 4vw' }}>
        ← Retour au portfolio
      </div>
      <div style={{ padding:'3rem 4vw', borderBottom:'1px solid var(--border)' }}>
        <div style={{ fontFamily:'var(--font-m)', fontSize:'0.75rem', color:'var(--accent)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'1rem' }}>
          Veille · {article.date}
        </div>
        <h1 style={{ fontFamily:'var(--font-d)', fontWeight:800, fontSize:'clamp(2rem,5vw,4rem)', letterSpacing:'-0.03em', lineHeight:1.05, marginBottom:'0.75rem' }}>{article.title}</h1>
        <div style={{ fontSize:'1.1rem', color:'var(--muted)', marginBottom:'2rem' }}>{article.summary}</div>
        <div style={{ display:'flex', gap:'0.5rem' }}>
          <Tag>{article.category}</Tag>
          {article.trend && <Tag style={{ color: TREND_COLOR[article.trend] }}>Tendance {article.trend}</Tag>}
        </div>
      </div>
      <div style={{ padding:'3.5rem 4vw', maxWidth:780 }}>
        {(article.sections||[]).map((s,i) => (
          <div key={i} style={{ marginBottom:'2.5rem' }}>
            <h2 style={{ fontFamily:'var(--font-d)', fontSize:'1.25rem', fontWeight:700, marginBottom:'1rem' }}>{s.heading}</h2>
            <p style={{ fontSize:'0.975rem', lineHeight:1.8, opacity:0.88 }}>{s.content}</p>
          </div>
        ))}
        {(article.keyPoints||[]).length > 0 && (
          <div style={{ marginBottom:'2.5rem' }}>
            <h2 style={{ fontFamily:'var(--font-d)', fontSize:'1.25rem', fontWeight:700, marginBottom:'1rem' }}>Points clés</h2>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:'1rem' }}>
              {article.keyPoints.map((k,i) => (
                <div key={i} style={{ background:'var(--surface)', border:'1px solid var(--border)', borderLeft:'3px solid var(--accent)', borderRadius:4, padding:'1rem 1.25rem', fontSize:'0.875rem', lineHeight:1.5 }}>{k}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function Tag({ children, style = {} }) {
  return (
    <span style={{ fontFamily:'var(--font-m)', fontSize:'0.7rem', color:'var(--accent)', background:'rgba(163,240,107,0.08)', border:'1px solid rgba(163,240,107,0.2)', borderRadius:3, padding:'0.25rem 0.75rem', ...style }}>
      {children}
    </span>
  )
}
