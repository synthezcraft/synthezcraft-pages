# Site client SYNTHEZCRAFT

Site statique (HTML, CSS, JS) servi tel quel. Il parle à Supabase avec la clé publique « anon » seulement.

## Mise en ligne
Choix d'alpha (2026-12-07) : GitHub Pages, pour que chaque modification poussée mette le site à jour. `.nojekyll` empêche GitHub de transformer les fichiers.

### Autre option : Netlify (glisser-déposer)
1. Se connecter sur https://app.netlify.com puis ouvrir https://app.netlify.com/drop
2. Glisser ce dossier entier.
3. Dans Supabase, Authentication > URL Configuration : mettre l'adresse Netlify en « Site URL » et ajouter `https://<adresse>.netlify.app/**` dans « Redirect URLs ».

## Voix
- Sur claude.ai : capacités `dictation` et `tts` de la page.
- Ailleurs : Web Speech API du navigateur (Chrome, Edge, Safari) et `speechSynthesis`. Firefox : clavier seulement.
- Le fichier `_headers` autorise le micro sur le site lui-même.
