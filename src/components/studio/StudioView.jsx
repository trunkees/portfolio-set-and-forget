import { useState } from 'react'
import ProjectGenerator from './ProjectGenerator.jsx'
import VeilleGenerator from './VeilleGenerator.jsx'

export default function StudioView({ onBack, portfolio }) {
  const [tab, setTab] = useState('project')
  const { projects, articles, generating, genLog, generatingVeille, veilleLog, addProject, addArticle } = portfolio

  return (
    <div className="anim-fade-up" style={{ minHeight:'100vh', paddingTop:'1rem' }}>
      <div style={{ padding:'2rem 4vw', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div style={{ display:'flex', alignItems:'center', gap:'1rem' }}>
          <h1 style={{ fontFamily:'var(--font-d)', fontSize:'1.75rem', fontWeight:800 }}>Studio</h1>
          <span style={{ fontFamily:'var(--font-m)', fontSize:'0.7rem', color:'var(--accent)', background:'rgba(163,240,107,0.1)', border:'1px solid rgba(163,240,107,0.25)', borderRadius:3, padding:'0.3rem 0.75rem', letterSpacing:'0.08em', textTransform:'uppercase' }}>IA</span>
        </div>
        <button onClick={onBack} style={{ background:'transparent', color:'var(--text)', fontFamily:'var(--font-m)', fontSize:'0.85rem', border:'1px solid var(--border)', borderRadius:4, padding:'0.6rem 1.25rem', cursor:'pointer' }}>← Retour</button>
      </div>

      <div style={{ display:'flex', borderBottom:'1px solid var(--border)', padding:'0 4vw' }}>
        {['project','veille'].map(t => (
          <div key={t} onClick={() => setTab(t)} style={{ fontFamily:'var(--font-m)', fontSize:'0.82rem', color: tab === t ? 'var(--text)' : 'var(--muted)', padding:'1rem 0', marginRight:'2.5rem', cursor:'pointer', borderBottom: tab === t ? '2px solid var(--accent)' : '2px solid transparent', transition:'all 0.2s' }}>
            {t === 'project' ? 'Générateur de Projet' : 'Générateur de Veille'}
          </div>
        ))}
      </div>

      <div style={{ padding:'3rem 4vw', maxWidth:900 }}>
        {tab === 'project'
          ? <ProjectGenerator generating={generating} genLog={genLog} onGenerate={addProject} projects={projects} onSelectProject={p => { portfolio.onSelect('project', p) }} />
          : <VeilleGenerator generatingVeille={generatingVeille} veilleLog={veilleLog} onGenerate={addArticle} articles={articles} onSelectArticle={a => { portfolio.onSelect('article', a) }} />
        }
      </div>
    </div>
  )
}
