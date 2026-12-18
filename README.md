# Autoformation Core (`autoformation-core`)

Socle technique partagé pour les sites Jekyll d'autoformation (`N1`, `N2`, `N3`).
Ce dépôt regroupe les layouts (`_layouts/`), les styles (`assets/`), les scripts JS et les gabarits d'export CSV (`export/`).
Il est compatible avec GitHub Pages natif.

## Intégration dans un dépôt de niveau

Le socle est monté en sous-module Git dans le dossier `core/` (sans `_` initial pour que Jekyll publie `core/assets/` et `core/export/`).

### Variables attendues dans `_config.yml`

Chaque dépôt de niveau doit définir ces variables dans `_config.yml` :

- `filiere` : code court de la filière (ex. `"DWB"`, `"DMB"`).
- `filiere_nom` : nom complet de la filière (ex. `"Développeur Web"`).
- `niveau` : palier du dépôt (`"n1"`, `"n2"` ou `"n3"`).
- `production_url` : URL publique du site sans barre finale (ex. `https://solicode-web-mobile.github.io`).
- `baseurl` : chemin de base du site (ex. `/autoformations-web`).
- `layouts_dir` : chemin `core/_layouts`.
- `exclude` : inclure `core/README.md` pour ne pas le publier.

Exemple minimal :

```yaml
# _config.yml
filiere: "DWB"
filiere_nom: "Développeur Web"
niveau: "n1"
production_url: https://solicode-web-mobile.github.io
baseurl: /autoformations-web
layouts_dir: core/_layouts
exclude:
  - core/README.md
```

## Exports CSV pour le LMS (`core/export/`)

Le dossier `core/export/` contient les 7 gabarits Liquid qui génèrent les fichiers CSV lors du build Jekyll :

- `export/alignementUa.csv` : lien entre les sessions et les UAs (publié sur `/export/alignementUa.csv`).
- `export/chapitres.csv` : liste des tutoriels (publié sur `/export/chapitres.csv`).
- `export/competences.csv` : liste des compétences (publié sur `/export/competences.csv`).
- `export/metadata.csv` : métadonnées globales (publié sur `/metadata.csv`).
- `export/microCompetences.csv` : liste des domaines (publié sur `/export/microCompetences.csv`).
- `export/sessionFormation.csv` : liste des sessions de formation (publié sur `/export/sessionFormation.csv`).
- `export/uniteApprentissages.csv` : liste des unités d'apprentissage (publié sur `/export/uniteApprentissages.csv`).

Ces gabarits lisent `site.filiere`, `site.production_url` et `site.baseurl` pour construire les références et les liens publics.
