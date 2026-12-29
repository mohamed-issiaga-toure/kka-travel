# Fiche de données — KKA TRAVEL (source unique de vérité)

> **Légende**
>
> - **RÉEL** : confirmé par les documents/visuels officiels de KKA TRAVEL.
> - **FICTIF** : donnée de démonstration pour le développement (`"example": true` dans les JSON, à remplacer avant mise en ligne).
> - **[À FOURNIR]** / **[À CONFIRMER]** : donnée manquante ou à arbitrer. Ne rien inventer.

---

## 1. L'agence

- **Nom officiel** : KKA TRAVEL — RÉEL (orthographe confirmée sur les visuels officiels ; remplace « Kkk Travel »)
- **Slogan principal** : « Votre partenaire pour voyager, acheter et développer votre business ! » — RÉEL (extrait communication officielle)
- **Slogans secondaires** :
  - « Voyagez, Achetez, Développez ! » — RÉEL
  - « Votre partenaire pour des voyages assurés » — RÉEL
- **Présentation** : « KKA TRAVEL vous accompagne dans l’organisation de votre voyage d'affaires, vos achats de marchandises, vos séjours touristiques et vos démarches administratives depuis Conakry, de la préparation jusqu’au départ. » — RÉEL (adapté des communications officielles)
- **Logo** : Fichier officiel disponible (visuel circulaire bleu/or avec passeport, avion et globe) — RÉEL (à placer dans `public/images/logo-kka.png` ou format optimisé)
- **Année de création** : [À FOURNIR]
- **Langues parlées par l'équipe** : Français, Anglais — FICTIF
- **Chiffres / compteurs** : **Aucun** (ne pas afficher de compteurs chiffrés)
- **Licences ou certifications** : **Aucune** (ne rien afficher)

## 2. Contacts & Localisation

- **Téléphones & WhatsApp principaux** : `+224 610 55 25 87` / `+224 627 99 15 30` — RÉEL
- **Ancien numéro de fiche** : `666 75 98 77` — [À CONFIRMER] (garder en secondaire ou retirer ?)
- **E-mail principal** : `Kadyplus33@gmail.com` — RÉEL
- **Ancien e-mail de fiche** : `kkatravel@gmail.com` — [À CONFIRMER]
- **Adresse** : Gbessia Cité de l’Air, près de l’Aéroport – Conakry, Guinée — RÉEL
- **Horaires d'ouverture** : Lundi au samedi, 9h à 18h — FICTIF (note : les affiches mentionnent « Assistance 24h/24 - 7j/7 » pour le suivi voyage)
- **Réseaux sociaux** : Page Facebook officielle active (URL exacte : [À FOURNIR]) ; autres réseaux : [À FOURNIR]
- **Nom de domaine** : [À FOURNIR]

## 3. Tarification & Devise

- **Devise de démo** : EUR — FICTIF ([À DÉCIDER : GNF, EUR ou USD])
- **Mode d'affichage** : « Sur devis » pour les voyages d'affaires/achats et billetterie ; « À partir de » pour les packages de démonstration.

## 4. Services proposés (`src/data/services.json` ou `activities.json`) — RÉEL (issus des supports officiels)

1. **Billetterie & Réservation de vol** : Billets d'avion aux meilleurs tarifs vers toutes destinations.
2. **Assistance Visa** : Accompagnement et suivi complet pour vos demandes de visa.
3. **Réservation d'hôtel** : Sélection et réservation d'hôtels en Chine, à Dubaï, en Égypte et à l'international.
4. **Voyages d'affaires & Achats (Sourcing)** : Organisation de voyages pour acheter des marchandises, développer son activité et trouver de nouveaux fournisseurs.
5. **Accompagnement personnalisé** : Conseil et suivi sur mesure de la préparation jusqu'au départ et au retour.
6. **Tourisme & Loisirs** : Séjours touristiques, visites et découvertes.
7. **Assurance voyage** : Protection et assistance pour voyager en toute sécurité.
8. **Omrah** : Organisation et accompagnement dédié pour les voyages Omrah.

## 5. Destinations phares (`src/data/destinations.json`)

### Destinations Business & International — RÉEL (sur les supports officiels, détails/prix : FICTIF)

- **Chine** : Voyages d'affaires, achats de marchandises, recherche de fournisseurs — Tarif : Sur devis (`example: true` pour les détails descriptifs)
- **Dubaï (Émirats arabes unis)** : Achats, commerce, séjours et tourisme — Tarif : Sur devis (`example: true` pour les détails descriptifs)
- **Égypte** : Achats, séjours et voyages d'affaires — Tarif : Sur devis (`example: true` pour les détails descriptifs)

### Destinations Loisirs & Régionales — FICTIF (`"example": true`, issues de la base de démo)

- **Îles de Loos (Guinée)** : Plage, île — Nov. à mai — À partir de 120 €
- **Fouta Djallon (Guinée)** : Nature, randonnée — Nov. à avril — À partir de 180 €
- **Dakar (Sénégal)** : Ville, culture — Nov. à mai — À partir de 450 €
- **Marrakech (Maroc)** : Ville, culture — Mars à mai, oct. à nov. — À partir de 780 €
- **Istanbul (Turquie)** : Ville, culture — Avril à juin, sept. à oct. — À partir de 850 €

## 6. Packages — FICTIF (`"example": true`)

- **Week-end aux Îles de Loos** (3 jours — 150 €)
- **Randonnée au Fouta Djallon** (4 jours — 350 € — _corrigé : destination = Fouta Djallon_)
- **Escapade à Marrakech** (5 jours — 890 €)
- **Lune de miel à Dubaï** (6 jours — 1 450 €)
- _(Option démo business à valider)_ : **Pack Voyage d'Affaires Chine / Dubaï** (Vol + Hôtel + Assistance Visa + Accompagnement — Sur devis)

## 7. Témoignages, Blog & FAQ — FICTIF (`"example": true`)

- Conserver les 4 témoignages espaces réservés, les 3 articles de blog et les 8 questions/réponses de la FAQ d'origine marqués `"example": true` jusqu'à remplacement par les contenus validés du client.
