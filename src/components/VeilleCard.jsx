import { useState } from 'react'
const TREND_COLOR = { hausse:'#a3f06b', stable:'var(--muted)', baisse:'#ff4d6d' }
const TREND_ARROW = { hausse:'↑', stable:'—', baisse:'↓' }

export default function VeilleCard({ article, onClick }) {
  const [hover, setHover] = useState(false)
  return (
    <div onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ background: hover ? 'var(--surface)' : 'var(--bg)', padding:'1.75rem 2rem', cursor:'pointer', display:'flex', alignItems:'flex-start', gap:'2rem', transition:'background 0.2s' }}>
      <div style={{ fontFamily:'var(--font-m)', fontSize:'0.75rem', color:'var(--muted)', minWidth:80, paddingTop:'0.25rem' }}>{article.date}</div>
      <div style={{ flex:1 }}>
        <div style={{ fontFamily:'var(--font-m)', fontSize:'0.7rem', color:'var(--accent)', letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:'0.4rem' }}>{article.category}</div>
        <div style={{ fontFamily:'var(--font-d)', fontSize:'1.15rem', fontWeight:700, marginBottom:'0.5rem' }}>{article.title}</div>
        <div style={{ fontSize:'0.875rem', color:'var(--muted)', lineHeight:1.5 }}>{article.summary}</div>
      </div>
      {article.trend && (
        <div style={{ alignSelf:'center', fontFamily:'var(--font-m)', fontSize:'0.75rem', color: TREND_COLOR[article.trend]||'var(--muted)' }}>
          {TREND_ARROW[article.trend]} {article.trend}
        </div>
      )}
      <div style={{ color: hover ? 'var(--accent)' : 'transparent', alignSelf:'center', transition:'color 0.2s', fontSize:'1.25rem' }}>→</div>
    </div>
  )
}
