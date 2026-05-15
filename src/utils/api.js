const API_URL = 'https://api.anthropic.com/v1/messages'
const MODEL   = 'claude-sonnet-4-20250514'

export function extractText(data) {
  return (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('')
}
export function parseJSON(text) {
  return JSON.parse(text.replace(/```json|```/g, '').trim())
}

export async function generateProjectPage(code) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL, max_tokens: 1000,
      system: `Expert portfolio dev. Retourne UNIQUEMENT un JSON valide :
{"title":"nom (3-5 mots)","subtitle":"tagline (6-10 mots)","tech":["t1","t2"],"description":"150-200 mots","features":["f1","f2","f3","f4"],"methodology":"100 mots","challenges":"80 mots","images":[{"label":"Vue principale","when":"Lancer l'app et screenshot accueil"},{"label":"Fonctionnalité clé en action","when":"Déclencher la feature principale"},{"label":"Vue technique","when":"Console / logs / architecture"}]}`,
      messages: [{ role: 'user', content: `Code :\n\n${code.slice(0, 10000)}` }],
    }),
  })
  return parseJSON(extractText(await res.json()))
}

export async function generateVeilleArticle(topics) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL, max_tokens: 1000,
      tools: [{ type: 'web_search_20250305', name: 'web_search' }],
      system: `Expert veille techno francophone. UNIQUEMENT JSON valide :
{"title":"titre","category":"catégorie","summary":"2 phrases","sections":[{"heading":"H","content":"120-150 mots"},{"heading":"H","content":"120-150 mots"},{"heading":"H","content":"120-150 mots"}],"keyPoints":["p1","p2","p3","p4"],"trend":"hausse|stable|baisse"}`,
      messages: [{ role: 'user', content: `Veille : ${topics} | Date : ${new Date().toLocaleDateString('fr-FR')}` }],
    }),
  })
  return parseJSON(extractText(await res.json()))
}
