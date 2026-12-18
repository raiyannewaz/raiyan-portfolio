// Assembles src/partials into index.html + project.html, then compiles Tailwind.
import fs from 'node:fs';
import { execSync } from 'node:child_process';

const read = (f) => fs.readFileSync(new URL(f, import.meta.url), 'utf8');
const P = (n) => read(`./src/partials/${n}.html`);

const head = (title, desc) => `<!DOCTYPE html>
<html lang="en" class="dark scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#080B0B">
  <meta name="description" content="${desc}">
  <title>${title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Press+Start+2P&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
  <link rel="stylesheet" href="css/edit.css">
</head>
<body class="bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary min-h-screen overflow-x-hidden">
`;
const scripts = (list) => list.map((s) => `  <script src="js/${s}.js"></script>`).join('\n') + '\n</body>\n</html>\n';

const home = head('raiyan.dev — Retro-Futuristic Developer Portfolio',
  'Raiyan — Computer Science student, developer, and aspiring researcher.') +
  P('cursor') + P('header') + '\n<main>\n' +
  ['hero', 'about', 'academics', 'projects', 'research', 'syslog', 'tools', 'contact'].map(P).join('\n') +
  '</main>\n' + P('footer') + scripts(['nav', 'terminal', 'particles', 'reveal', 'cursor', 'edit']);

// On the sub-page, in-page anchors in the shared header/footer must point back to the home page.
const toHome = (h) => h.replace(/href="#/g, 'href="index.html#');
const project = head('Under Construction — raiyan.dev', 'Project page under construction.') +
  P('cursor') + toHome(P('header')) + read('./src/pages/project.html') + toHome(P('footer')) +
  scripts(['nav', 'cursor', 'project']);

fs.writeFileSync(new URL('./index.html', import.meta.url), home);
fs.writeFileSync(new URL('./project.html', import.meta.url), project);
execSync('npx tailwindcss -c tailwind.config.js -i src/input.css -o css/styles.css --minify', { stdio: 'inherit' });
console.log('Built index.html, project.html, css/styles.css');
