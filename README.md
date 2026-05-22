# Bonnie's Study Guide

A friendly, self-contained revision web app for Year 10 **Edexcel IGCSE (9-1), Higher tier** —
built for Bonnie, who takes Triple (separate) Sciences.

## Subjects & topics
- **Biology** (4): Fundamentals of Life · Diet & the Digestive System · Plant Biology · Ecology & Environment
- **Chemistry** (8): Atomic Structure · Periodic Table · Groups 1 & 7 · States of Matter & Diffusion · Separation & Chromatography · Bonding · Organic Chemistry · Quantitative Chemistry
- **Physics** (4): Heat Transfers · Waves · Forces & Motion · Circuit Electricity
- **Maths** (8): Algebra · Proportional Reasoning · Indices & Surds · Length/Area/Volume · Solving Equations · Statistics · Graphs of Functions · Pythagoras & Trigonometry

> Computer Science and Psychology can be added later — drop their syllabi in and a new `data/<subject>.js` file follows the same shape.

## Every topic has six sections
Learn · Diagrams · Mnemonics · Where it's used · Exam traps · Flashcards.

## How it works
- Pure static site — plain HTML/CSS/JS, **no build step**.
- On first visit it asks for a name, then saves it.
- Progress (which topics are done) and "resume where you left off" are stored in the browser's `localStorage`.
  This is per-device: progress does not sync between, say, a phone and a laptop.

## Project layout
```
index.html      page shell + name gate
styles.css      all styling and theming
app.js          routing, progress, flashcards, rendering
data/*.js       one file per subject (the content)
```

## Run locally
Any static server works, e.g.:
```
python3 -m http.server 8011
```
then open http://localhost:8011

## Deploy
Deployed as a static site on Vercel (`npx vercel --prod`).

## Adding or editing content
Edit the relevant `data/<subject>.js`. Each topic object uses these fields:
`id, name, blurb, learn (HTML), diagram [{svg, caption}], mnemonics [{title, text}],
realWorld [{title, text}], mistakes [HTML], flashcards [{q, a}]`.
After editing, sanity-check it parses:
```
node -e "global.window={}; require('./data/biology.js'); console.log('ok')"
```
