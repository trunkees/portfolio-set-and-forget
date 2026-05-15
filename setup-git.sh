#!/bin/bash
# Lance ce script une seule fois après avoir cloné / décompressé le projet

echo "🚀 Initialisation du repo Git..."
git init
git add .
git commit -m "init: portfolio IA-powered"
git branch -M main

echo ""
echo "✅ Repo Git initialisé !"
echo ""
echo "Pour pousser sur GitHub :"
echo "  git remote add origin https://github.com/TON-USER/portfolio.git"
echo "  git push -u origin main"
echo ""
echo "Pour lancer en local :"
echo "  npm install && npm run dev"
