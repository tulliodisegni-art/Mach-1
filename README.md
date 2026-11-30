# Mach – Mes cours de mécanique

Appli web installable (PWA) pour retrouver vite ses cours de génie mécanique sur le téléphone.

- **Cours** : rangés par matière puis par catégorie, avec passages en gras, surlignés, encadrés (astuce, à retenir, attention), formules, tableaux, schémas et exercices à réponse cachée.
- **Chercher** : mots-clés (même une partie de mot, sans se soucier des accents), résultats au paragraphe près avec les mots surlignés. Mode « Poser une question » : l'IA répond à partir des cours et indique d'où vient la réponse.
- **Ajouter** : écrire ou coller un texte, photographier des pages papier (lues par l'IA), ou importer un PDF (texte récupéré, ou pages scannées lues par l'IA). Bouton « Mettre en forme avec l'IA » et « Ajouter des exos (IA) » sur chaque cours.
- Les cours sont gardés sur le téléphone (IndexedDB, marche hors ligne). Avec un compte (Google ou e-mail), ils sont sauvegardés dans Supabase (table `rc_cours`, RLS : chacun ne voit que ses cours).
- Six cours d'exemple (`web/exemples.js`), masquables dans Mon compte.

## Installer
Ouvrir https://tulliodisegni-art.github.io/Rappel-de-cours/ dans Safari (iPhone) → Partager → « Sur l'écran d'accueil ». Sur Android : Chrome → menu → « Installer l'application ».

## Développement
`web/` est le site (index.html, app.js, app.css, exemples.js, sw.js). `python scripts/build.py` construit `_site/`, publié par GitHub Pages à chaque push sur `main`.
Base : `supabase/rc_cours.sql` (projet Supabase partagé). IA : fonction Edge partagée `ia` (Gemini).

## Format d'un cours
```
## Titre de partie        ### Sous-titre
**gras**   ==surligné==   $$ formule $$
> Astuce : …   > À retenir : …   > Attention : …   > Note : …
? Énoncé d'exercice
= Réponse (cachée jusqu'au toucher)
- liste     | tableau | à | colonnes |
[[image 1|légende]]  (photo jointe au cours)
```
