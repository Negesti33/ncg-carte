# Négesti Garcin

Carte de visite statique, sans compilation. Les fichiers publics sont dans `docs/`. Les trois polices et leurs licences sont incluses.

## Aperçu

Depuis la racine du dépôt, exécuter `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` puis ouvrir http://127.0.0.1:8000.

## Publication

Dans Settings → Pages, sélectionner Deploy from a branch, main, /docs. Tester la page puis enregistrer ncg-digitalmerch.fr dans Custom domain avant tout changement DNS. Synchroniser le fichier CNAME ajouté par GitHub avec `git pull --ff-only`. Conserver les entrées de messagerie et le sous-domaine app. Activer Enforce HTTPS une fois le certificat disponible.

[Documentation GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## Actualiser le portfolio

Remplacer docs/portfolio.pdf en conservant exactement ce nom. Publier le changement sur main. Le QR reste valable à la même adresse. Le lien cliquable fonctionne aussi en local.
