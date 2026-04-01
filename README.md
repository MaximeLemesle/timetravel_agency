# TimeTravel Agency

---

### URL du site : https://timetravel-agency-flame.vercel.app/

### Repo git : https://github.com/MaximeLemesle/timetravel_agency.git

---

## Description du projet

TimeTravel Agency est une webapp front-end fictive realisee sous la forme d'une single-page application. Le projet presente une agence de voyage temporel et trois destinations: Paris 1889, le Cretace et Florence 1504.

L'application se concentre sur une interface de demonstration: page d'accueil, hero section, presentation de l'agence, section de destinations, cartes interactives, fiche detail et chatbot visible en bas a droite.

## Objectifs

- Proposer une landing page claire et responsive
- Mettre en avant trois destinations avec un contenu centralise
- Permettre la consultation d'un detail de destination sans changer de page
- Integrer un chatbot front-end simple, sans backend obligatoire
- Preparer un build statique deployable sur Vercel

## Stack technique

- React 19
- Vite 6
- Tailwind CSS 4 via `@tailwindcss/vite`
- JavaScript

Contrainte declaree dans le projet: Node.js `>=20`.

## Fonctionnalites implementees

- Landing page / page d'accueil en une seule vue
- Header avec navigation d'ancrage
- Hero section avec CTA et mise en avant d'une destination
- Presentation de l'agence
- Section des 3 destinations
- Cards interactives avec image, prix et resume
- Zone de detail mise a jour selon la destination selectionnee
- Chatbot flottant avec ouverture/fermeture et historique local
- Reponses simulees pour le chatbot selon quelques mots-cles
- Design responsive mobile / tablette / desktop
- Build statique et configuration Vercel

## Structure du projet

```text
site/
├── public/images/          # visuels utilises par les destinations
├── src/
│   ├── chat/               # prompt systeme et fallback de reponse
│   ├── components/         # Header, Hero, cards, detail, chatbot, footer
│   ├── data/               # donnees centralisees des destinations
│   ├── App.jsx             # composition de la page
│   ├── main.jsx            # point d'entree React
│   └── styles.css          # styles globaux et theming
├── .env.example
├── package.json
├── vercel.json
└── vite.config.js
```

## Installation

```bash
npm install
```

## Lancement en local

Scripts disponibles dans `package.json`:

- `npm run dev` : lance le serveur de developpement Vite
- `npm run build` : genere le build de production
- `npm run preview` : previsualise localement le build produit

Commande de demarrage:

```bash
npm run dev
```

## Build / production

```bash
npm run build
```

Le projet produit un site statique dans le dossier `dist/`. Le build a ete verifie localement.

## Deploiement

Le projet est prepare pour Vercel avec un fichier `vercel.json`:

- `framework`: `vite`
- `buildCommand`: `npm run build`
- `outputDirectory`: `dist`

Le deploiement attendu est donc celui d'une application front-end statique, sans backend custom.

## Outils IA utilises

Le repository contient une structure de chatbot dans `src/chat/`:

- `systemPrompt.js` : prompt systeme du chatbot
- `getChatResponse.js` : logique locale de reponse simulee

Aucune API IA externe n'est connectee a ce stade. La variable `VITE_LLM_API_URL` est presente dans `.env.example`, mais elle sert seulement de point de preparation pour une integration future.

## Limites ou pistes d'amelioration

- Le chatbot repose actuellement sur des reponses locales simulees
- Il n'y a ni backend, ni authentification, ni persistence
- Le projet ne contient pas de tests automatises
- L'application ne comporte pas de routage multi-pages

## Credits / cadre pedagogique

Projet front-end fictif realise dans un cadre pedagogique / universitaire, avec un objectif de presentation technique simple: structurer une webapp React propre, responsive et deployable autour d'un sujet de demonstration.
