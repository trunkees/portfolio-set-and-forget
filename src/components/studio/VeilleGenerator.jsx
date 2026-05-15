import { useState } from 'react'
import { DEFAULT_VEILLE_TOPICS } from '../../config/owner.js'

export default function VeilleGenerator({ generatingVeille, veilleLog, onGenerate, articles, onSelectArticle }) {
  const [topics, setTopics] = useState(DEFAULT_VEILLE_TOPICS)
  const Spinner = () => <div style={{ width:14, height:14, border:'2px solid rgba(163,240,107,0.2)', borderTopColor:'var(--accent)', borderRadius:'50%', animation:'spin 0.8s linear infinite', flexShrink:0 }} />

  return (
    <>
      <div style={{ marginBottom:'2.5rem' }}>
        <div style={{ fontFamily:'var(--font-m)', fontSize:'0.75rem', color:'var(--muted)', letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:'0.75rem' }}>Sujets de veille</div>
        <input
          value={topics} onChange={e => setTopics(e.target.value)}
          placeholder="Java, JavaScript, Spring Boot, React, architecture logicielle..."
          style={{ width:'100%', background:'var(--bg2)', border:'1px solid var(--border)', borderRadius:4, color:'var(--text)', fontFamily:'var(--font-m)', fontSize:'0.85rem', padding:'0.85rem 1rem', outline:'none' }}
        />
        <div style={{ fontSize:'0.8rem', color:'var(--muted)', margin:'0.5rem 0 1.5rem', lineHeight:1.5 }}>
          Claude recherche les dernières actualités et génère un article structuré avec tendances, exemples et points clés.
        </div>
        <button
          onClick={() => onGenerate(topics)}
          disabled={generatingVeille || !topics.trim()}
          style={{ display:'inline-flex', alignItems:'center', gap:'0.75rem', background:'var(--accent)', color:'#050508', fontFamily:'var(--font-d)', fontWeight:700, fontSize:'0.9rem', border:'none', borderRadius:4, padding:'0.9rem 2rem', cursor: generatingVeille || !topics.trim() ? 'not-allowed' : 'pointer', opacity: generatingVeille || !topics.trim() ? 0.4 : 1 }}
        >
          {generatingVeille ? <><Spinner />Recherche en cours…</> : '🔍 Générer un article de veille'}
        </button>
        {veilleLog && (
          <div style={{ marginTop:'1rem', fontFamily:'var(--font-m)', fontSize:'0.8rem', color:'var(--accent)', display:'flex', alignItems:'center', gap:'0.75rem' }}>
            {generatingVeille && <Spinner />}{veilleLog}
          </div>
        )}
      </div>
      {articles.length > 0 && (
        <div>
          <div style={{ fontFamily:'var(--font-m)', fontSize:'0.75rem', color:'var(--muted)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'1rem', paddingBottom:'0.75rem', borderBottom:'1px solid var(--border)' }}>
            Articles générés ({articles.length})
          </div>
          {articles.map((a, i) => (
            <div key={a.id} onClick={() => onSelectArticle(a)}
              style={{ display:'flex', alignItems:'center', gap:'1rem', padding:'1rem 0', borderBottom:'1px solid var(--border)', cursor:'pointer' }}>
              <div style={{ fontFamily:'var(--font-m)', fontSize:'0.7rem', color:'var(--muted)', minWidth:24 }}>{String(i+1).padStart(2,'0')}</div>
              <div style={{ fontFamily:'var(--font-d)', fontSize:'0.95rem', fontWeight:700, flex:1 }}>{a.title}</div>
              <span style={{ fontFamily:'var(--font-m)', fontSize:'0.65rem', color:'var(--accent)', background:'rgba(163,240,107,0.08)', border:'1px solid rgba(163,240,107,0.2)', borderRadius:2, padding:'0.15rem 0.4rem' }}>{a.category}</span>
              <div style={{ fontFamily:'var(--font-m)', fontSize:'0.7rem', color:'var(--muted)' }}>{a.date}</div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
