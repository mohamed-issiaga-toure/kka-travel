# Cahier des charges — Kkk Travel (version 2)

> Document de référence pour l'assistant IA de l'éditeur. **À lire avant chaque tâche.**
> Propriétaire du projet : Touré. Il relit et valide chaque modification.

## 1. Objectif

Transformer ce template (agence « Asgari Tour & Travels », Kashmir/Ladakh) en site bilingue **français / anglais** pour **Kkk Travel**, agence de voyage.

C'est une **adaptation**, pas une réécriture. Ne réécris pas ce qui fonctionne déjà.

**Principe directeur : rien n'est écrit en dur.**
- Le contenu métier (destinations, packages, activités, articles, témoignages, FAQ, informations de marque) vit dans `src/data/`.
- Les textes d'interface (boutons, libellés, titres de sections) vivent dans `src/data/messages/`.
- Un composant ne contient ni contenu métier, ni phrase visible par l'utilisateur.

## 2. Stack existante (ne rien changer sans accord)

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4, shadcn/ui (Radix), framer-motion, lucide-react, next-themes
- `next-intl` (déjà installé : à utiliser pour la langue)
- zod, react-hook-form, TanStack Query
- Prisma 6 : ne sert plus au contenu (voir section 4)
- Poste de développement : **Windows (PowerShell)**. Les scripts `seed*` et `start` utilisent bun.

## 3. Règles de travail (toujours valables)

1. Lis les fichiers concernés **avant** de les modifier. Ne devine pas leur contenu.
2. Reste strictement dans le périmètre de la tâche. Pas de refactoring « au passage ».
3. N'ajoute aucune dépendance sans me le demander.
4. TypeScript strict : aucun `any`. Utilise l'alias `@/` (qui pointe vers `src/`), pas de chemins relatifs `../../`.
5. Respecte les conventions déjà présentes dans le dossier concerné.
6. Commente en français les parties non évidentes : explique le **pourquoi**, pas le quoi.
7. **Ne jamais inventer** une information sur Kkk Travel : contacts, adresse, certifications, chiffres, avis, prix. Si une donnée manque, écris un marqueur visible `[À FOURNIR : description]` et signale-le dans ton rapport. Seule exception : les données marquées FICTIF dans `FICHE_DONNEES.md`.
8. **Ne jamais conserver** une affirmation de l'ancienne agence : « IATA Certified », « 15,000+ Happy Travellers », « 4.9★ — 347 Google reviews », « J&K Tourism Registered », « Award-Winning », « 15+ years ».
9. Ne lis, n'affiche et ne commite jamais le fichier `.env` ni aucun secret.
10. Si une tâche demande une décision qui n'est pas dans ce document, **pose la question** au lieu de choisir.
11. Pour toute fonctionnalité de `next-intl` ou de Next.js 16, **consulte la documentation officielle** avant d'écrire le code. Ne te fie pas à ta mémoire : ces API changent d'une version à l'autre.
12. **Une étape = une page ou une section.** Tout ce qui n'est pas cité dans l'étape reste intact, y compris les pages d'origine pas encore adaptées.
13. **Un composant client ne doit jamais importer `src/lib/queries.ts`** (il importe Prisma). Les données sont lues dans un composant serveur, puis passées en props.

## 4. Architecture cible

### Données
- Dossier `src/data/` : un fichier **JSON** par type de contenu (`destinations.json`, `packages.json`, `activities.json`, `blog.json`, `testimonials.json`, `faq.json`) et `site.json` pour la marque, les contacts, les réseaux sociaux et le domaine. Le JSON (et non du TypeScript) permet de brancher plus tard un outil d'édition sans tout convertir.
- Chaque type de contenu est décrit par un **schéma zod** (emplacement à proposer à l'audit). Les types TypeScript en sont déduits avec `z.infer` : le schéma est la source unique de vérité.
- Les données sont validées au chargement : un champ manquant ou une traduction absente fait échouer la validation avant la mise en ligne.
- Chaque champ traduisible utilise le type `Localized`.

```ts
type Locale = "fr" | "en";
type Localized<T = string> = Record<Locale, T>;
```

- Les champs non traduisibles (identifiant, slug, prix, durée, chemin d'image, note) restent de simples valeurs.
- **Les fonctions d'accès aux données gardent leurs signatures actuelles** (`src/lib/queries.ts`). Seule leur implémentation change : elles lisent `src/data/` au lieu de la base. Les pages et composants qui les appellent doivent changer le moins possible.

### Réversibilité (back-office dynamique plus tard)

Le client pourrait vouloir modifier le contenu lui-même. Ce n'est pas dans le périmètre actuel, mais on prépare le terrain :

- Chaque entité a un `id` stable et un `slug` unique.
- `src/lib/queries.ts` reste le **seul** point d'accès aux données. Aucun composant ne lit `src/data/` directement.
- Les schémas zod serviront aussi à valider les formulaires d'un futur back-office (`react-hook-form` et `@hookform/resolvers` sont déjà installés).
- Avant de retirer `/admin` à l'étape I, **Touré crée un tag Git** `archive/admin-asgari` sur le commit d'origine qui le contient. Le code reste récupérable.
- Réactiver un back-office demandera plus tard : une base cloud avec des champs traduisibles, des formulaires bilingues, une version « base de données » de `queries.ts`, un script d'import JSON vers la base, et la revalidation du cache des pages. **Rien de cela n'est à faire maintenant.**

### Langue
- Deux langues : français (par défaut) et anglais.
- Routage par préfixe d'URL (`/fr/...`, `/en/...`) avec `next-intl`, pour que chaque langue ait ses propres pages indexables.
- Sélecteur de langue dans la **navbar**. Il conserve la page courante en changeant de langue.
- Textes d'interface dans `src/data/messages/fr.json` et `src/data/messages/en.json`, avec **exactement les mêmes clés** dans les deux fichiers.
- Les métadonnées (titre, description, Open Graph) et le `sitemap` sont aussi traduits.

### Base de données
- Prisma ne stocke plus de contenu. Il ne reste, pour l'instant, que les tables transactionnelles : demandes de devis (leads) et inscriptions newsletter. **Ne pas y toucher avant la phase de déploiement.**
- Le back-office `/admin` ne peut plus fonctionner tel quel : il écrit dans la base, alors que le contenu vit dans des fichiers. Il sera retiré de la branche principale à l'étape I, **après archivage dans Git** (voir « Réversibilité »).

## 5. Périmètre

**À garder et adapter**
- Les **6 pages de la navigation** : Accueil `/`, À propos `/about`, Services `/services` (nouvelle), Réservations `/booking` (nouvelle), Blog `/blog`, Contact `/contact`
- Les pages de détail (`/destinations/[slug]`, `/packages/[slug]`, `/blog/[slug]`) restent accessibles par des liens depuis ces pages, mais n'apparaissent pas dans la navigation. Leur sort final (garder, fusionner, retirer) est décidé page par page.
- Les autres pages d'origine (`/destinations`, `/packages`, `/things-to-do`, `/faq`, `/compare`, `/plan-your-trip`, `/guide`, `/ladakh`) ne sont pas touchées tant que leur étape n'est pas arrivée.
- Composants du site (`src/components/site/`), mode clair et sombre

**À retirer**
- `/admin`, `src/components/admin/`, `src/app/api/admin/*` : retrait après archivage Git. Les routes `hostinger` et `google` sont retirées définitivement.
- Pages propres à l'ancienne agence : `/ladakh`, `/guide` (sauf réécriture complète)
- Scripts `seed*`, `.zscripts`, `mini-services`, `tool-results` et autres restes d'outillage, **après audit**
- Dépendances inutiles, uniquement si l'audit confirme qu'elles ne sont pas utilisées

**À décider avec Touré (ne pas trancher seul)**
- Comparateur de packages, paiement en ligne, flux Instagram, calendrier de départs, destination des demandes de devis (base, e-mail ou WhatsApp)

## 6. Plan et suivi

Touré met à jour cette table après chaque validation. L'assistant ne coche rien lui-même.

| Étape | Objectif | État |
|---|---|---|
| A | Navigation : données, barre de navigation, 6 pages (Accueil, À propos, Services, Réservations, Blog, Contact) | [ ] |
| B | Internationalisation : routage `/fr` `/en`, sélecteur de langue dans la navbar | [ ] |
| C | Accueil, section par section | [ ] |
| D | À propos | [ ] |
| E | Services | [ ] |
| F | Réservations | [ ] |
| G | Blog | [ ] |
| H | Contact et Footer | [ ] |
| I | Retrait du back-office (après archivage Git), des tables de contenu, des pages et routes inutiles | [ ] |
| J | Identité visuelle (palette, polices, logo) | [ ] |
| K | Nettoyage, qualité (lint, build) et contrôle anti-données fictives | [ ] |
| L | Déploiement (bloqué tant qu'il reste des entrées `example: true`) | [ ] |
| M | Recette finale (accessibilité, SEO, mobile) | [ ] |

**Méthode : page par page.** Chaque étape fait une courte reconnaissance de ce dont elle a besoin, migre vers `src/data/` les données de **cette** page uniquement, et laisse le reste intact. Il n'y a plus d'audit global préalable.

## 7. Données d'exemple pendant le développement

- `FICHE_DONNEES.md` contient des données **fictives**, repérées par la mention FICTIF. Elles servent à développer. Dans chaque fichier JSON, toute entrée fictive porte le champ `"example": true` (déclaré dans le schéma zod). Seules les données marquées RÉEL (nom, adresse, téléphone, e-mail) sont vraies.
- **Ne recopie pas le contenu du Kashmir ou du Ladakh** dans `src/data/`. Il appartient à l'ancienne agence et ne doit pas être publié.
- Les faits sur Kkk Travel (contacts, prix, programmes, politique d'annulation, avis) viennent **uniquement** de `FICHE_DONNEES.md`. Tu peux rédiger des descriptions à partir de ces faits, mais tu n'ajoutes aucun fait nouveau (horaires, visas, tarifs, distances, certifications).
- Tu peux traduire du français vers l'anglais un texte fourni. Liste chaque traduction générée dans ton rapport, pour relecture par Touré. Si le texte source manque, écris `[À FOURNIR]`.
- Les témoignages définitifs sont réels et publiés avec l'accord de leur auteur. Les témoignages fictifs de la fiche sont de simples espaces réservés, marqués `"example": true`. Tu n'en inventes aucun autre.
- **Garde-fou** : le site ne doit jamais être déployé tant qu'une entrée `"example": true` subsiste. L'étape K ajoute un contrôle qui fait échouer le build dans ce cas.

## 8. Informations de marque (dans `src/data/site.json`)

| Donnée | État |
|---|---|
| Nom | **Kkk Travel** (confirmé) |
| Slogan | FICTIF |
| Logo | [À FOURNIR] |
| Téléphone, e-mail, adresse | RÉELS (voir `FICHE_DONNEES.md`) |
| WhatsApp | [À CONFIRMER] |
| Horaires | FICTIFS |
| Réseaux sociaux, nom de domaine | [À FOURNIR] : ne jamais inventer de liens |
| Devise des prix | EUR pour la démo, [À DÉCIDER : GNF, EUR ou USD] |
| Destinations, packages, témoignages, articles, FAQ | FICTIFS (champ `example`) |

## 9. Identité visuelle (étape J, la dernière)

**Ne pas la traiter avant l'étape J.** Elle est notée ici pour mémoire.

| Rôle | Mode clair | Mode sombre |
|---|---|---|
| Primaire | `#0F6BA8` | `#3B9FD8` |
| Secondaire | `#F4A261` | `#F2A65A` |
| Accent | `#2A9D8F` | `#4FC3B0` |
| Fond | `#FAFAF8` | `#0D1117` |
| Surface | `#FFFFFF` | `#161B22` |
| Texte | `#1E2328` | `#F0F2F5` |
| Texte atténué | `#6B7280` | `#8B949E` |
| Bordures | `#E5E7EB` | `#2D333B` |

Règles : on remplace les **valeurs** des variables shadcn existantes (`:root` et `.dark` dans `src/app/globals.css`) sans créer de second jeu de variables ; contraste minimum WCAG AA (4,5:1) ; l'identité d'origine est ambre/or (`#c8860b`) et doit disparaître partout.

## 10. Points de vigilance

- **Licence** : vérifier la présence d'un fichier `LICENSE` dans le dépôt d'origine avant tout usage commercial.
- **Secret public** : le README d'origine publie un token d'administration par défaut. Ne jamais le réutiliser.
- **Base livrée** : `db/custom.db` est suivi par Git et contient probablement des données de l'ancienne agence. Ne jamais lancer `db:push` ni un seed dessus. Elle sera retirée du dépôt avant toute publication.
- **Images** : les photos d'origine appartiennent à un autre client. Utiliser des images libres de droits ou fournies par Kkk Travel.
- **Doublons** : sur l'accueil d'origine, des sections semblent affichées deux fois (`LazySections.tsx`).
- **Windows** : les scripts `postbuild` et `start` utilisent des commandes Unix.

## 11. Définition de « terminé » pour chaque tâche

- `npx tsc --noEmit` et `npm run lint` ne montrent aucune nouvelle erreur liée à la tâche.
- Les pages concernées s'affichent en français **et** en anglais (à partir de l'étape B).
- Aucun texte visible ni contenu métier écrit en dur dans les composants.
- Aucune donnée inventée : tout ce qui manque porte un marqueur `[À FOURNIR]`.
- Rapport final : fichiers modifiés, ce qui a changé, ce qui reste, hypothèses retenues.
- Trois questions de compréhension pour Touré sur les concepts utilisés.
