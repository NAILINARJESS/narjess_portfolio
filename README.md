# Portfolio de Narjess Naili

Page unique, sans framework : HTML, CSS et un peu de JavaScript.

```
portfolio/
├── index.html
└── assets/
    ├── css/style.css        styles (thème clair / sombre, impression)
    ├── js/main.js           thème, langue FR/EN, filtres, chapitres vidéo, menu
    ├── img/                 portrait.jpg, images de couverture des vidéos
    ├── video/               vidéos de démonstration (mp4, sans son)
    └── docs/                CV en PDF (FR et EN)
```

## Tester en local

```bash
cd portfolio
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Mettre en ligne

- **GitHub Pages** : pousser le dossier dans un dépôt, puis Settings > Pages > branche `main`, dossier racine.
- **Netlify** : glisser-déposer le dossier `portfolio/` sur app.netlify.com/drop.

## Liens par offre

Ajouter un thème et/ou la langue à la fin de l'adresse :
`…/#vision` · `…/#mlops` · `…/#llm` · `…/#nlp` · `…/#data` · `…/#en` · `…/#llm-en`

## Ajouter une vidéo

1. Compresser : `ffmpeg -i demo.mp4 -vf "fps=20" -c:v libx264 -crf 29 -preset medium -pix_fmt yuv420p -movflags +faststart -an assets/video/ma-demo.mp4`
2. Image de couverture : `ffmpeg -ss 1 -i assets/video/ma-demo.mp4 -frames:v 1 -vf scale=1280:-2 -q:v 4 assets/img/ma-demo-poster.jpg`
3. Copier ce bloc dans `index.html`, sous la ligne `<p class="ctx">` du projet concerné :

```html
<figure class="demo">
  <video controls preload="none" playsinline
         poster="assets/img/ma-demo-poster.jpg" src="assets/video/ma-demo.mp4">
    Votre navigateur ne peut pas lire cette vidéo.
  </video>
  <figcaption data-en="Demo (no audio). Jump to:">Démonstration (vidéo sans son). Aller à :</figcaption>
  <div class="chap" role="group" aria-label="Chapitres de la vidéo">
    <button type="button" data-t="0" data-en="Live detection">Détection en direct</button>
    <button type="button" data-t="45" data-en="Dashboard">Dashboard</button>
  </div>
</figure>
```

`data-t` est l'instant (en secondes) où le bouton emmène ; `data-en` contient le texte anglais.
Le script gère automatiquement plusieurs vidéos.

## Avant de partager publiquement

- Les PDF de `assets/docs/` contiennent ton numéro de téléphone : supprime les liens « CV » de la section Contact si tu ne veux pas l'exposer.
- Vérifier avec ScaleX que la démonstration du PFE peut être rendue publique.
