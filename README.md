# Portfolio IA-Powered

Portfolio de développeur auto-généré avec Claude AI.

## Démarrage rapide

```bash
npm install
npm run dev
```

## Structure

```
src/
├── config/
│   └── owner.js          ← MODIFIE ICI ton nom, stack, liens
├── components/
│   ├── Nav.jsx
│   ├── Hero.jsx
│   ├── ProjectCard.jsx
│   ├── ProjectPage.jsx   ← pages générées avec placeholders image
│   ├── VeilleCard.jsx
│   ├── ArticlePage.jsx
│   ├── Footer.jsx
│   └── studio/
│       ├── StudioView.jsx
│       ├── ProjectGenerator.jsx
│       └── VeilleGenerator.jsx
├── hooks/
│   └── usePortfolio.js   ← logique état + appels API
├── utils/
│   └── api.js            ← appels Claude API
└── styles/
    └── globals.css       ← tokens design

public/
└── screens/              ← mets tes screenshots ici
```

## Workflow

1. **Modifier** `src/config/owner.js` avec tes infos
2. **Lancer** le Studio (bouton en haut à droite)
3. **Coller** ton code → Claude génère la page projet
4. **Ajouter** tes screenshots dans `public/screens/`
5. **Remplacer** les placeholders dans le JSX généré

## Initialiser Git

```bash
git init
git add .
git commit -m "init: portfolio IA-powered"
git branch -M main
git remote add origin https://github.com/TON-USER/portfolio.git
git push -u origin main
```

## Déploiement (Vercel)

```bash
npm run build
# Drag & drop le dossier dist/ sur vercel.com
# ou : vercel --prod
```
