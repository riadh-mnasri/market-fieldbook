# Stock Market Starter

**Comprendre la Bourse. Avant d’y investir.**

[Ouvrir Stock Market Starter](https://stock-market-starter.vercel.app)


Stock Market Starter est un carnet interactif en français pour acquérir les bases de l’investissement en bourse. Le parcours associe des explications courtes, des exemples chiffrés et des mises en situation. Il s’adresse aux personnes qui souhaitent comprendre ce qu’elles achètent, ce qu’elles paient et ce qu’elles risquent avant de placer leur argent.

## Le parcours

| Leçon | Compétence travaillée |
| --- | --- |
| Préparer son budget | Définir un objectif, une échéance et une réserve de précaution. |
| Comprendre le marché | Distinguer action, obligation et indice. Calculer un rendement total. |
| Mesurer risque et rendement | Comprendre la volatilité, les intérêts composés et le pouvoir d’achat. |
| Lire la fiche d’un ETF | Identifier l’indice, les concentrations, les frais et la réplication. |
| Évaluer une action | Lire les principaux éléments financiers et interpréter le PER. |
| Construire un portefeuille | Définir une allocation, repérer les doublons et rééquilibrer. |
| Choisir entre PEA et CTO | Comparer l’éligibilité, les usages et les frais dans le contexte français. |
| Passer un ordre | Comprendre la limite de prix, la liquidité et l’exécution partielle. |
| Tenir son plan | Définir des règles de suivi et repérer les offres frauduleuses. |

Chaque leçon se termine par une question corrigée et renvoie vers une source officielle.

## Pratiquer

- **Projection de capital** avec versements mensuels, rendement hypothétique, frais annuels et inflation. Le rendement net annuel est calculé par `(1 + rendement brut) × (1 − frais) − 1`. Les versements sont ajoutés en fin de mois. La projection exclut l’impôt et les frais ponctuels.
- **Ordres fictifs** sur un carnet à deux niveaux de prix. Comparez l’ordre au marché et l’ordre à cours limité. Examinez le prix moyen, les frais et le reliquat.
- **Cas pratique guidé** en six décisions, avec deux fiches ETF fictives, calcul des frais, ordre partiel et baisse simulée. Le bilan renvoie vers les leçons à revoir.
- **Carnet personnel** pour écrire un plan, parcourir une checklist et télécharger un fichier texte.
- **Lexique** avec recherche insensible aux accents.

Le site utilise une mise en page adaptative et des contrôles natifs. Le sommaire devient repliable sur petit écran. Les notes et la progression sont stockées dans le navigateur. Aucune inscription ni API de cotations n’est nécessaire.

## Lancer et vérifier

Node.js 22 ou ultérieur et Python 3 pour le serveur local.

```sh
npm run dev
npm test
npm run build
```

Le serveur de développement écoute sur `http://127.0.0.1:4173`. La compilation copie les ressources statiques dans `dist/`. Aucune dépendance npm à installer.

## Structure

| Fichier | Rôle |
| --- | --- |
| `index.html` et `style.css` | Interface adaptative et charte éditoriale |
| `content.js` | Leçons, quiz, sources, lexique et checklist |
| `practice.js` | Cas fil rouge et bilan corrigé |
| `app.js` | Navigation, progression, interactions et stockage local |
| `models.js` et `models.test.js` | Calculs pédagogiques et tests unitaires |
| `build.mjs` et `vercel.json` | Production du site statique et configuration Vercel |

## Déploiement

Importer le dépôt dans Vercel. La configuration versionnée utilise `npm run build` et publie `dist/`. Le projet ne requiert aucune variable d’environnement.

**Description GitHub**

French-language stock market investing course for beginners, with ETF and portfolio lessons, PEA and brokerage basics, trading simulations, quizzes and a personal investment plan.

**Topics**

`investing` · `stock-market` · `financial-literacy` · `personal-finance` · `etf` · `pea` · `french` · `javascript` · `financial-education`

## Sources et périmètre

Les exemples sont fictifs. Les simulations illustrent des hypothèses à rendement constant et ne prédisent aucun résultat. Le contenu fournit une formation générale. Le capital investi en bourse peut diminuer.

- [AMF — Comprendre les ETF](https://www.amf-france.org/fr/espace-epargnants/comprendre-les-produits-financiers/placements-collectifs/trackers-etf)
- [AMF — Diversifier ses placements](https://www.amf-france.org/fr/espace-epargnants/savoir-bien-investir/conseils-pratiques/diversifier-ses-placements)
- [AMF — Comprendre les frais](https://www.amf-france.org/fr/espace-epargnants/les-frais-des-placements-financiers/comprendre-les-frais-des-placements-financiers)
- [Service Public — Plan d’épargne en actions](https://www.service-public.gouv.fr/particuliers/vosdroits/F2385)
- [Service Public — Fiscalité des revenus de placement](https://www.service-public.gouv.fr/particuliers/vosdroits/F2613)

---

Copyright © 2026 Riadh MNASRI · Créateur de Stock Market Starter.
