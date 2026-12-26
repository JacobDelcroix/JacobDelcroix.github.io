# jacobdelcroix.github.io

Site public, en HTML et CSS, sans compilation. Le [README](README.md) dit où changer quoi, liste les pages et les adresses à ne pas casser : le lire avant toute modification.

**Pousser sur `main` publie immédiatement**, et tout fichier du dépôt est public, celui-ci compris. Ne pousser que sur demande, et n'y mettre ni secret ni information interne à un projet.

## Règles

- Une page qui existe en français et en anglais se modifie dans les deux langues. Garder `<html lang>` et `<body data-alt>` justes.
- Ne jamais renommer ni supprimer une adresse de la section « À ne pas casser » : les stores, AdMob et des apps déjà installées les utilisent.
- Menu, pied de page, liens et thème sont partagés dans `assets/site.js` : les changer là, pas page par page.
- Page ajoutée ou supprimée : mettre à jour `sitemap.xml` et le tableau du README.
- Page légale modifiée : mettre à jour sa date, si elle en affiche une, dans les deux langues. Décrire ce que l'app fait vraiment, vérifié dans son code, sans rien inventer.
- Images dans `images/apps/{app}/`, allégées avant ajout.

## Venir d'un autre projet

Ne toucher qu'aux pages de ce projet. Faire `git status` et `git pull --ff-only` avant de commencer : plusieurs projets écrivent ici.

## Vérifier

`python3 -m http.server 8000`, puis ouvrir les pages modifiées en largeur mobile et bureau, dans les deux langues.
