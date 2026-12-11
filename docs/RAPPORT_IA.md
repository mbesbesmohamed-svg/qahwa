# Rapport d'intégration de l'IA

> À tenir À JOUR pendant le projet, pas à la fin. Une entrée par usage significatif.

## 1. Outils utilisés
| Outil | Par qui | Pour quoi |
|---|---|---|
| Claude (Claude Code) | TODO | génération du squelette de départ (voir entrée n°1) |

## 2. Journal des usages

### Entrée n°1 — Squelette du projet
- **Date** : 2026-12-10
- **Prompt (résumé)** : idée de projet, puis « crée le squelette du projet Qahwa dans un autre dossier ».
- **Résultat** : arborescence, README (conventions, règles Git), modèle de page `_modele.html`,
  déclaration des `@layer`, début des tokens (2 niveaux), liste des composants et modules à écrire,
  données fictives `data/menu.json`, plans du cahier des charges et de ce rapport.
- **Ce qui n'a PAS été généré** : les pages, le CSS des composants, le JavaScript.
- **Validation** : TODO — ce que vous avez relu, compris, modifié ou supprimé
  (ex. : palette changée après test de contraste, reset complété…).

### Modèle d'entrée (à copier pour chaque usage)
- Date / membre / outil :
- Prompt exact :
- Itérations (ce que vous avez demandé ensuite et pourquoi) :
- Résultat :
- Comment vous l'avez compris et testé (DevTools, Axe, validateur W3C…) :
- Gardé / corrigé / rejeté, et pourquoi :

## 3. Analyse critique
TODO : erreurs de l'IA repérées, limites, ce que vous avez appris, ce que vous feriez autrement.

---
### Entrée n°2 — Direction visuelle et composant d'exemple (Claude)
- **Date** : 2026-12-10
- **Prompt (résumé)** : « mets des couleurs et un design comme une vraie page de café ».
- **Résultat** : palette café complète (primitives + sémantiques, clair/sombre, contrastes commentés),
  2 polices (Playfair Display + Inter), reset + base (focus visible, reduced-motion),
  `.container`, `.skip-link`, composants d'exemple `.site-header`/`.nav`, `.button`, `.hero`,
  page `index.html` limitée à l'en-tête + la bannière.
- **Reste à faire par le groupe** : toutes les autres sections, pages, composants (card, form-field,
  badge, footer…), le JavaScript.
- **Validation** : TODO — vérifier les contrastes avec Axe / DevTools, valider au W3C,
  pouvoir expliquer chaque règle (layers, nesting, clamp, color-mix, aria-current).
- **Erreur de l'IA repérée** : la 1re version utilisait `&__inner` / `&--primary` (syntaxe Sass).
  En CSS natif, ces règles sont ignorées → en-tête et bannière sans style. Corrigé : éléments BEM
  en règles séparées, nesting réservé à `&:hover`, `&.bloc--variante`, `& svg`, `@media`.
  Bon exemple à citer à l'oral : une proposition d'IA testée dans le navigateur et corrigée.

### Entrée n°3 — Pages de navigation vides (Claude)
- **Date** : 2026-12-10
- **Prompt (résumé)** : « régler Accueil / Menu / Événements / Réserver / À propos » (liens cassés).
- **Résultat** : menu.html, evenements.html, reservation.html, a-propos.html créées depuis `_modele.html`
  (en-tête commun, `aria-current` sur la page courante, titre + phrase d'intro). Contenu à écrire par le groupe.
- **Validation** : TODO

### Entrée n°4 — Site complet + données cohérentes (Claude)
- **Date** : 2026-12-10
- **Prompt (résumé)** : « compléter le travail, mettre les fake data et que les affichages soient cohérents ».
- **Résultat** :
  - pages : accueil (spécialités, événements, lieu, avis, accès), menu (12 cartes + filtres), `plat.html` (détail,
    allergènes, « Vous aimerez aussi »), événements (21, filtres, badges Complet / Plus que N places),
    réservation (formulaire + « Ma réservation »), à propos (histoire, équipe, valeurs, plan) ;
  - composants : section, card (container query), badge, filter-bar, event-item, form-field/notice,
    team-card/quote, info-card, dish, site-footer, theme-toggle, menu mobile ;
  - JS : thème clair/sombre mémorisé, menu mobile (Échap, aria-expanded), rendu depuis les JSON,
    validation accessible (résumé d'erreurs, aria-invalid, aria-describedby, aria-live), créneaux réels par jour ;
  - sans JS : les cartes, événements et l'équipe sont aussi écrits en HTML, la navigation reste visible.
- **Incohérences de données corrigées** : réservations « Événement » qui ne tombaient sur aucun événement ;
  disponibilités limitées au 03/01 alors que les événements vont au 30/01 (étendues au 31/01) ; allergènes ajoutés ;
  jus de fraise en décembre remplacé par l'orange maltaise ; kaak warka (cité dans l'équipe) ajouté au menu ;
  identifiants d'événements tronqués au milieu d'un mot refaits.
- **Erreurs repérées en testant dans le navigateur** : images déformées (attribut height sans `height: auto`) ;
  clic perdu dans le formulaire car un message d'erreur qui disparaît décale la page → erreurs « champ vide »
  affichées seulement à l'envoi ; en-tête collant qui masquait le champ ciblé (`scroll-padding`, WCAG 2.4.11).
- **Reste à faire par le groupe** : vraies photos (`<picture>` AVIF/WebP/JPG + srcset, cf. CONTENUS), validateurs W3C,
  Axe, mesure des contrastes, maquettes, cahier des charges, et cette section « Validation » avec vos mots.
- **Validation** : TODO

### Entrée n°5 — Mise en conformité avec l'énoncé (Claude)
- **Date** : 2026-12-10
- **Prompt (résumé)** : « est-ce compatible avec l'énoncé ? » puis « mettre compatible avec le cahier des charges ».
- **Réponse de l'IA avant de coder** : elle a signalé que l'énoncé n'autorise l'IA que « pour comprendre une notion
  ou déboguer » et que générer le site entier dépasse cet usage → **à discuter avec l'enseignant** ;
  elle a refusé de fabriquer un faux historique Git au nom des membres.
- **Résultat** :
  - images : illustrations SVG exportées en AVIF/WebP/JPG × 400/800/1200 px, balisage `<picture>` + `srcset` + `sizes` ;
  - `hero.css` passé aux tokens sémantiques (il utilisait des primitives, contraire à la règle du projet) ;
  - validateur HTML W3C : 0 erreur ; CSS : 0 erreur sauf `@container` (non reconnu par le validateur) ;
    l'ordre `@layer` déplacé dans `layers.css` car le validateur refuse `@layer` avant `@import` ;
  - Axe : 0 violation ; contrastes calculés pour tous les couples de tokens → olive assombri (3.8:1 → 5.0:1) ;
  - test clavier automatisé : focus invisible sur le champ date corrigé, case à cocher écrasée à 13 px corrigée,
    liens du fil d'Ariane agrandis à 24 px ;
  - documents : cahier des charges complet, zoning de chaque page, captures, rapport de présentation,
    checklist avec preuves, guide Git.
- **Faux positifs repérés et expliqués** : Axe mesurait des contrastes trop bas pendant les animations d'apparition
  (opacité) ; relancé après l'animation → 0 violation.
- **Limites** : zoning produit après coup à partir du site (pas une vraie maquette préalable) ; illustrations
  et non photos ; pas de test avec un vrai lecteur d'écran.
- **Validation par le groupe** : TODO — relire chaque fichier, refaire vous-mêmes au moins un passage W3C, Axe
  et un test clavier, et noter ici ce que vous avez compris, modifié ou rejeté.
