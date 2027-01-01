# Shop T. Airforce

Vitrine Next.js avec export statique. Les annonces, le paiement et le suivi se font sur Opla, pas sur la vitrine.

## Tester sous Windows

Avec Node.js 24, depuis le dossier du projet dans PowerShell :

```powershell
npm.cmd ci
npm.cmd run dev
```

Ouvre [localhost:3000](http://localhost:3000). Depuis l'accueil, clique sur chaque modèle pour accéder à sa galerie. Vérifie que les captures de ventes sont visibles sans les ouvrir, puis agrandis-en une (flèches pour naviguer, Échap pour fermer). Dans « Comment commander », vérifie les liens d'installation, de profil et de contact. Répète ces vérifications avec l'affichage mobile des outils de développement du navigateur.

Pour tester exactement les fichiers qui seront hébergés, arrête le serveur de développement (`Ctrl+C`), puis lance :

```powershell
npm.cmd run build
npx.cmd --yes serve out --listen 3000
```

Le fond bleu nuit se prolonge sur toute la vitrine, sans modifier les photos. Les reflets et les points lumineux de l'accueil sont en CSS et inclus dans l'export statique. Vérifie qu'ils s'arrêtent avec « Mettre les animations en pause » et qu'ils reprennent quand tu décoches la commande. Ils restent fixes si la réduction des animations est activée sur l'appareil.

## Publier sur Cloudflare Pages

Deux possibilités :

- **Téléversement direct** : dans Cloudflare, crée un projet **Pages** par téléversement direct. Lance `npm.cmd run build` et téléverse le dossier `out` (pas le dossier du projet).
- **Déploiement depuis GitHub** : crée un projet **Pages** connecté au dépôt, avec le préréglage **Next.js (Static HTML Export)**, la commande `npm run build` et le répertoire de sortie `out`. Utilise Node.js 24 ; la version est indiquée dans `.node-version`.

Choisis `shoptairforce` comme nom de projet. Si le nom est disponible, Cloudflare attribue l'adresse `https://shoptairforce.pages.dev`.
