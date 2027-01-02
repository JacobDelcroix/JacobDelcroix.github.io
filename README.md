# jacobdelcroix.github.io

Mon site : qui je suis, mon parcours, mes liens, et une page par app avec tout ce que les stores
demandent (support, confidentialité, conditions d'utilisation).

Du HTML et du CSS, rien à compiler. Tailwind, les polices et le reste viennent de CDN.
On modifie un fichier, on pousse sur `main`, GitHub Pages publie.

## Où changer quoi

| Quoi | Où |
|---|---|
| Liens LinkedIn, GitHub, Malt, CV | `assets/site.js`, objet `SITE.links` (vide = caché) |
| Menu, pied de page, liste des apps | `assets/site.js` |
| Couleurs et polices (thème Tailwind) | `assets/site.js`, bloc `@theme` |
| Mise en forme des pages de texte | `assets/site.css` (classe `.doc`) |
| Accueil : apps par familles | `index.html` et `en/index.html`, section `#apps` |
| Table animée de Belote Royale | `assets/royale.js` et `assets/royale.css`, images dans `images/apps/belote-royale/scene/` |
| Une page | son `index.html` dans le dossier qui porte son URL |
| Images | `images/apps/{app}/` |

Chaque page déclare sa langue (`<html lang>`) et sa traduction (`<body data-alt="…">`) :
le bouton de langue du menu s'en sert.

## Pages

| Page | Français | Anglais |
|---|---|---|
| Accueil | `/` | `/en/` |
| Coach Basket | `/coach-basket/` | — (les pages légales sont sur coach-basket.com) |
| Hooparo | `/hooparo/` | `/en/hooparo/` |
| Hooparo support | `/hooparo/support/` | `/en/hooparo/support/` |
| Hooparo confidentialité | `/hooparo/confidentialite/` | `/en/hooparo/privacy/` |
| Hooparo conditions | `/hooparo/conditions/` | `/en/hooparo/terms/` |
| Atout Tarot | `/atout-tarot/` (+ `support/`, `confidentialite/`, `conditions/`) | `/en/atout-tarot/` (+ `support/`, `privacy/`, `terms/`) |
| Atout Belote | `/atout-belote/` (+ `support/`, `confidentialite/`, `conditions/`) | `/en/atout-belote/` (+ `support/`, `privacy/`, `terms/`) |
| Belote Royale | `/belote-royale/` (+ `support/`, `confidentialite/`, `conditions/`, `supprimer-mon-compte/`) | `/en/belote-royale/` (+ `support/`, `privacy/`, `terms/`, `delete-account/`) |
| Grillé ! / Busted! | `/busted/` (+ `support/`, `confidentialite/`, `conditions/`, `rejoindre/`) | `/en/busted/` (+ `support/`, `privacy/`, `terms/`, `join/`) |
| Mentions légales | `/mentions-legales/` | `/en/legal-notice/` |

## À ne pas casser

Ces adresses sont déclarées dans App Store Connect, Play Console ou AdMob :

- `/app-ads.txt` : lu par AdMob, doit rester à la racine du domaine.
- `/atout-tarot/confidentialite`, `/en/atout-tarot/privacy`, `/atout-tarot/support`,
  `/atout-tarot/conditions` (et leurs versions anglaises).
- `/atout-belote/confidentialite/`, `/en/atout-belote/privacy/`, `/atout-belote/support/`,
  `/atout-belote/conditions/` (et leurs versions anglaises).
- `/belote-royale/confidentialite/`, `/belote-royale/support/`, `/belote-royale/supprimer-mon-compte/`
  (et leurs versions anglaises) : à déclarer dans les stores et AdMob.
- `/busted/confidentialite/`, `/busted/support/` (et `/en/busted/privacy/`, `/en/busted/support/`) :
  ouvertes depuis les réglages de Grillé !, à déclarer dans les stores.
- `/busted/rejoindre/`, `/en/busted/join/`, `/.well-known/apple-app-site-association` (iPhone) et `/.well-known/assetlinks.json` (Android) : le QR code
  des parties en ligne de Grillé ! y mène, et ces deux fichiers permettent au téléphone d'ouvrir l'app directement.
- `/hooparo-site/`, `/hooparo-site/support.html`, `/hooparo-site/privacy.html` : anciennes adresses
  de Hooparo, elles redirigent vers `/hooparo/…` (`#en` mène à la version anglaise).
- `/apps.json` et `/apps/{app}.json` : la liste « Nos autres apps » lue par les apps.

## Ajouter une app

1. Copier le dossier `hooparo/` (et `en/hooparo/`) sous le nom de l'app, adapter les textes.
2. Mettre l'icône (512 px) et les captures dans `images/apps/{app}/`.
3. Ajouter l'app dans `SITE.apps` (`assets/site.js`), dans sa famille sur l'accueil (`index.html`, `en/index.html`)
   et dans `sitemap.xml`.

## En local

```bash
python3 -m http.server 8000
```

puis <http://localhost:8000>.
