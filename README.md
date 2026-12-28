# Négesti Garcin

Carte de visite statique, sans compilation. Les fichiers publics sont dans `docs/`. Les trois polices et leurs licences sont incluses.

## Aperçu

Depuis la racine du dépôt, exécuter `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` puis ouvrir http://127.0.0.1:8000.

## Publication

Après validation et fusion sur `main`, sélectionner Settings → Pages → Deploy from a branch → `main` → `/docs`. Vérifier que Custom domain correspond à `ncg-digitalmerch.fr` comme dans `docs/CNAME`. Conserver les enregistrements DNS existants, y compris ceux de la messagerie et du sous-domaine app. Activer Enforce HTTPS une fois le certificat disponible. Contrôler ensuite la page et le PDF en HTTPS.

[Documentation GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## Actualiser le portfolio

Remplacer docs/portfolio.pdf en conservant exactement ce nom. Publier le changement sur main. Le QR reste valable à la même adresse. Le lien cliquable fonctionne aussi en local.
