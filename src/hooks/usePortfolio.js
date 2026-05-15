import { useState } from 'react'
import { generateProjectPage, generateVeilleArticle } from '../utils/api.js'

export function usePortfolio() {
  const [projects, setProjects]           = useState([])
  const [articles, setArticles]           = useState([])
  const [generating, setGenerating]       = useState(false)
  const [genLog, setGenLog]               = useState('')
  const [generatingVeille, setGenVeille]  = useState(false)
  const [veilleLog, setVeilleLog]         = useState('')

  async function addProject(code) {
    if (!code.trim()) return
    setGenerating(true)
    setGenLog('Analyse du code…')
    try {
      const data = await generateProjectPage(code)
      setProjects(prev => [{ id: Date.now(), ...data, createdAt: new Date().toLocaleDateString('fr-FR') }, ...prev])
      setGenLog('✓ Page projet générée !')
      setTimeout(() => { setGenerating(false); setGenLog('') }, 3000)
    } catch (e) {
      setGenLog(`Erreur : ${e.message}`)
      setGenerating(false)
    }
  }

  async function addArticle(topics) {
    if (!topics.trim()) return
    setGenVeille(true)
    setVeilleLog('Recherche en cours…')
    try {
      const data = await generateVeilleArticle(topics)
      setArticles(prev => [{ id: Date.now(), ...data, date: new Date().toLocaleDateString('fr-FR') }, ...prev])
      setVeilleLog('✓ Article de veille généré !')
      setTimeout(() => { setGenVeille(false); setVeilleLog('') }, 3000)
    } catch (e) {
      setVeilleLog(`Erreur : ${e.message}`)
      setGenVeille(false)
    }
  }

  return { projects, articles, generating, genLog, generatingVeille, veilleLog, addProject, addArticle }
}
