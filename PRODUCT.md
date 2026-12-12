# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Apprenants francophones autodidactes qui apprennent ou reprennent l'allemand en autonomie, à raison de sessions quotidiennes de 15 à 30 minutes, sur ordinateur comme sur mobile.

## Product Purpose

Adapter en application web interactive la *Méthode 90 — L'allemand en 90 leçons et en 90 jours* d'Alphonse Jenny (Le Livre de Poche). Le produit permet de suivre une progression quotidienne structurée sur 90 leçons (+ 7 leçons *bis* de révision, soit 97 leçons réparties en 3 séries) combinant lecture de textes juxtalinéaires allemand/français, écoute de la prononciation allemande, mémorisation du vocabulaire par cartes mémoire, étude de règles de grammaire et validation dans une arène d'exercices gamifiée.

Le succès se mesure par la capacité de l'apprenant à compléter régulièrement ses leçons, comprendre la grammaire en contexte et progresser durablement jusqu'à la 90e leçon sans friction.

## Positioning

Fidélité intégrale à la pédagogie progressive et rigoureuse de la *Méthode 90* d'Alphonse Jenny (textes juxtalinéaires authentiques, notes de prononciation et d'accent tonique, dictons allemands, grammaire structurée et exercices ciblés), enrichie par l'interactivité numérique (synthèse vocale allemande, flashcards, arène d'exercices), sans la superficialité ni les détours des applications grand public purement gamifiées.

## Operating Context

- Utilisation quotidienne en sessions courtes (15–30 min) dans un navigateur web, sur desktop et mobile.
- Parcours d'une leçon en 3 étapes séquentielles : **1. Texte & Audio** → **2. Vocabulaire & Grammaire** → **3. Arène d'Exercices**, avec navigation rapide entre les 97 leçons dans la barre latérale (recherche par numéro/thème, filtres par série 1/2/3).
- Deux modes d'accès : progression guidée (déblocage séquentiel) et mode exploration libre.
- Progression, XP, rangs, série quotidienne, cœurs d'énergie et trophées conservés localement dans le navigateur (`localStorage`).

## Capabilities and Constraints

- **Architecture 100 % statique sur GitHub Pages** (`https://julienverkest06.github.io/90-deutschlektionen-in-90-tagen/`) : aucun backend, aucun compte utilisateur, aucune base de données distante ; toute la persistance repose sur `localStorage`.
- **Corpus pédagogique séparé du code UI** : 97 fichiers JSON dans `src/data/lessons/` (`01.json` à `90.json` + 7 leçons `*-bis.json`), métadonnées et ordre officiel dans `src/data/syllabus.ts`, badges et rangs dans `src/data/gamification.ts`.
- **Audio natif navigateur** : synthèse vocale allemande (`de-DE`) via l'API Web Speech (lecture paragraphe par paragraphe, mot par mot, ou leçon complète), sans fichiers audio hébergés.
- **Interface entièrement en français** pour l'apprentissage de l'allemand ; conserver la terminologie pédagogique française (leçons, séries 1/2/3, dicton, texte juxtalinéaire, arène d'exercices, trophées).
- **Déploiement** : build statique Astro (`base: '/90-deutschlektionen-in-90-tagen'`) vérifié par `astro check` et publié via GitHub Actions.

## Brand Commitments

- **Nom et filiation éditoriale** : *Méthode 90 — L'allemand en 90 leçons et en 90 jours* (Alphonse Jenny, Édition Le Livre de Poche).
- **Voix** : claire, cultivée, rigoureuse et encourageante — fidèle à un manuel de langue de référence plutôt qu'à un jeu arcade.

## Evidence on Hand

- `src/data/lessons/` : 97 fichiers JSON couvrant les 90 leçons et les 7 leçons *bis* (textes allemands/français, dictons, notes de prononciation, vocabulaire, grammaire et exercices).
- `src/data/syllabus.ts` : table des matières complète des 97 leçons et découpage en 3 séries.
- `src/data/gamification.ts` : catalogue réel des 8 trophées et des 6 rangs d'XP.
- `source-originale/` : matériel source original présent dans le dépôt.
- Aucune donnée analytique, aucun témoignage utilisateur et aucun score d'évaluation externe dans le dépôt (ne pas en fabriquer).

## Product Principles

1. **La pédagogie avant le gadget** : chaque interaction (audio, masquage de la traduction, flashcards, exercices) doit servir la compréhension active de l'allemand, jamais distraire du texte ou de la grammaire.
2. **Fidélité au corpus d'Alphonse Jenny** : préserver l'intégrité des 97 leçons, leur progression en 3 séries, leurs dictons et leurs explications grammaticales.
3. **Autonomie immédiate, zéro friction** : pas de création de compte, pas de serveur, chargement instantané et sauvegarde locale fiable pour permettre une session de 15 minutes n'importe quand.
4. **Confort de lecture et d'écoute sur tous les écrans** : l'application doit rester aussi fluide pour étudier un texte juxtalinéaire sur mobile que sur ordinateur.
