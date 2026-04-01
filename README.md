# TimeTravel Agency

Experience front-end premium pour une agence fictive de voyage temporel.

## Description

TimeTravel Agency met en scene trois voyages signatures:
- Paris 1889
- Cretace
- Florence 1504

Le projet privilegie une landing page claire, un univers dark premium, une consultation fluide des destinations et un chatbot visible avec reponses locales.

## Stack technique

- React
- Vite
- Tailwind CSS
- JavaScript

## Features implementees

- Header, hero et footer
- Presentation de l'agence
- Trois cartes destinations interactives
- Zone de detail dynamique selon la destination selectionnee
- Widget chatbot flottant en bas a droite
- Fallback local pour reponses chatbot
- Placeholders d'images centralises
- Structure prete pour deploiement Vercel

## Outils IA utilises

- Assistant de generation de code pour la structure front-end
- Prompt system dedie au chatbot dans `src/chat/systemPrompt.js`
- Fallback conversationnel local dans `src/chat/getChatResponse.js`

## Installation

```bash
npm install
```

## Lancement

```bash
npm run dev
```

## Build production

```bash
npm run build
```

## Deploiement Vercel

Le projet est une application Vite statique et peut etre deploye directement sur Vercel, sans backend custom.

Configuration recommandee:
- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`

Le fichier `vercel.json` fournit deja cette configuration.

## Remplacement des assets

Les placeholders sont dans `public/images/`.
Remplacer ces fichiers ou mettre a jour les chemins dans `src/data/destinations.js`.

## Connexion future du chatbot

Le fallback local est dans `src/chat/getChatResponse.js`.
Pour connecter une vraie API, remplacer la logique TODO par un appel serverless ou une route API compatible avec votre fournisseur LLM.
