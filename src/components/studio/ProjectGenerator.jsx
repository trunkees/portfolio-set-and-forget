import { useState } from 'react'

export default function ProjectGenerator({ generating, genLog, onGenerate, projects, onSelectProject }) {
  const [code, setCode] = useState('')
  const Spinner = () => <div style={{ width:14, height:14, border:'2px solid rgba(163,240,107,0.2)', borderTopColor:'var(--accent)', borderRadius:'50%', animation:'spin 0.8s linear infinite', flexShrink:0 }} />

  return (
    <>
      <div style={{ marginBottom:'2.5rem' }}>
        <div style={{ fontFamily:'var(--font-m)', fontSize:'0.75rem', color:'var(--muted)', letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:'0.75rem' }}>Colle ton code ici</div>
        <textarea
          value={code} onChange={e => setCode(e.target.value)}
          placeholder={'// Colle ici le code de ton projet (plusieurs fichiers OK)\n// Claude va analyser l\'architecture et générer une page complète\n// avec emplacements d\'images commentés.'}
          style={{ width:'100%', background:'var(--bg2)', border:'1px solid var(--border)', borderRadius:4, color:'var(--text)', fontFamily:'var(--font-m)', fontSize:'0.82rem', padding:'1.25rem', resize:'vertical', minHeight:260, outline:'none', lineHeight:1.7 }}
        />
        <div style={{ fontSize:'0.8rem', color:'var(--muted)', margin:'0.5rem 0 1.5rem', lineHeight:1.5 }}>
          Tu peux coller plusieurs fichiers à la suite. Claude détectera les technologies et suggèrera des captures d'écran précises.
        </div>
        <button
          onClick={() => { onGenerate(code); setCode('') }}
          disabled={generating || !code.trim()}
          style={{ display:'inline-flex', alignItems:'center', gap:'0.75rem', background:'var(--accent)', color:'#050508', fontFamily:'var(--font-d)', fontWeight:700, fontSize:'0.9rem', border:'none', borderRadius:4, padding:'0.9rem 2rem', cursor: generating || !code.trim() ? 'not-allowed' : 'pointer', opacity: generating || !code.trim() ? 0.4 : 1 }}
        >
          {generating ? <><Spinner />Génération en cours…</> : '⚡ Générer la page projet'}
        </button>
        {genLog && (
          <div style={{ marginTop:'1rem', fontFamily:'var(--font-m)', fontSize:'0.8rem', color:'var(--accent)', display:'flex', alignItems:'center', gap:'0.75rem' }}>
            {generating && <Spinner />}{genLog}
          </div>
        )}
      </div>
      {projects.length > 0 && (
        <div>
          <div style={{ fontFamily:'var(--font-m)', fontSize:'0.75rem', color:'var(--muted)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'1rem', paddingBottom:'0.75rem', borderBottom:'1px solid var(--border)' }}>
            Pages générées ({projects.length})
          </div>
          {projects.map((p, i) => (
            <div key={p.id} onClick={() => onSelectProject(p)}
              style={{ display:'flex', alignItems:'center', gap:'1rem', padding:'1rem 0', borderBottom:'1px solid var(--border)', cursor:'pointer' }}>
              <div style={{ fontFamily:'var(--font-m)', fontSize:'0.7rem', color:'var(--muted)', minWidth:24 }}>{String(i+1).padStart(2,'0')}</div>
              <div style={{ fontFamily:'var(--font-d)', fontSize:'0.95rem', fontWeight:700, flex:1 }}>{p.title}</div>
              <div style={{ display:'flex', gap:'0.5rem' }}>{(p.tech||[]).slice(0,3).map(t => <span key={t} style={{ fontFamily:'var(--font-m)', fontSize:'0.65rem', color:'var(--accent)', background:'rgba(163,240,107,0.08)', border:'1px solid rgba(163,240,107,0.2)', borderRadius:2, padding:'0.15rem 0.4rem' }}>{t}</span>)}</div>
              <div style={{ fontFamily:'var(--font-m)', fontSize:'0.7rem', color:'var(--muted)' }}>{p.createdAt}</div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
