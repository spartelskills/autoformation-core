# Autoformation Core (`autoformation-core`)

Socle technique partagé (layouts Jekyll, feuilles de style CSS et scripts Vanilla JS) pour les dépôts d'autoformation multi-niveaux de Spartel Academy / Solicode (`N1`, `N2`, `N3`), compatible avec GitHub Pages natif.

## Intégration dans un dépôt de niveau
Monté en sous-module Git dans le dossier `core/` (sans `_` initial afin que Jekyll publie `core/assets/`) :

```yaml
# _config.yml
niveau: "n3"
layouts_dir: core/_layouts
exclude:
  - core/README.md
```
