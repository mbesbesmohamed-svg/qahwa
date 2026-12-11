# Contenus fictifs (textes à intégrer dans les pages)

> Toutes les personnes, adresses et numéros sont **fictifs**.

## Informations pratiques (pied de page + À propos)
- **Adresse** : 12, rue des Libraires, Médina, 1008 Tunis (fictive)
- **Téléphone** : +216 71 000 000 (fictif) — **E-mail** : bonjour@qahwa.example
- **Horaires** : lundi–samedi 8 h – 22 h ; dimanche 10 h – 20 h
- **Accès** : à 3 minutes à pied de la mosquée Zitouna ; métro léger « Place Barcelone » puis 10 min à pied.

## Accueil — sections après la bannière
1. **Nos spécialités** (3 cartes `"vedette": true` dans `data/menu.json`) : café turc, thé à la menthe et pignons, makroudh.
   Accroche : « Les classiques de la maison, préparés comme à la maison. »
2. **Prochains événements** (les 3 premiers de `data/evenements.json`) + lien « Tous les événements ».
3. **Un lieu pour lire** : « Plus de 1 000 livres en arabe, en français et en anglais, à lire sur place ou à acheter. Wi-Fi gratuit, prises à chaque table, coin calme à l'étage. »
4. **Avis clients** (fictifs) :
   - « Le meilleur café turc de la médina, et on peut rester lire des heures. » — Mariem, étudiante
   - « Ambiance parfaite pour travailler. Le makroudh est une tuerie. » — Karim, développeur
   - « J'ai découvert trois auteurs tunisiens grâce au club de lecture. » — Salma, enseignante

## Menu
- Filtres : Tous · Boissons chaudes · Boissons fraîches · Douceurs · Salé
- Badges : « Vegan », « Nouveau »
- Prix en dinars : `3,500 DT`

## Détail d'un plat (plat.html?id=…)
Photo, nom, prix, `details` (texte long), badges, + « Allergènes : … » (champ `allergenes` du JSON),
+ « Vous aimerez aussi » (2 autres plats de la même catégorie).

## Événements — programme hebdomadaire (`data/evenements.json`, 21 événements du 15/12/2026 au 30/01/2027)
| Jour | Type | Heure | Places | Prix |
|---|---|---|---|---|
| Chaque **mardi** | Lecture / club de lecture | 19 h 00 | 30 | gratuit |
| Chaque **jeudi** | Rencontre d'auteur + dédicaces | 18 h 30 | 40 | gratuit |
| Chaque **samedi** | Atelier (latte art, calligraphie, pâtisserie…) | 10 h 00 | 8 à 12 | 20 à 45 DT |

Chaque événement a : `places_restantes` et `complet` → afficher un badge « Complet » ou « Plus que 3 places ».
Filtres par type ; dates avec `<time datetime="2026-12-15T19:00">` ; bouton « Réserver » → reservation.html?evenement=id
(désactivé si complet). Les auteurs invités sont **fictifs** ; les livres des clubs de lecture sont réels.

## Réservation — champs du formulaire
| Champ | Type | Règle |
|---|---|---|
| Nom complet | text | obligatoire, 2 caractères min. |
| E-mail | email | obligatoire |
| Téléphone | tel | facultatif, format `+216 XX XXX XXX` |
| Date | date | obligatoire, pas dans le passé |
| Heure | select | 8 h – 21 h, par tranches de 30 min |
| Nombre de personnes | number | 1 à 8 |
| Motif | radio | Café / Travail / Événement |
| Message | textarea | facultatif, 300 caractères max (compteur) |
| J'accepte… | checkbox | obligatoire |

Données utiles :
- `data/disponibilites.json` : du 14/12/2026 au 31/01/2027 (49 jours, couvre tout le programme d'événements),
  créneaux de 30 min (dimanche 10 h–19 h, sinon 8 h–21 h), `tables_libres` par créneau (12 tables de 4 places)
  → créneaux complets grisés dans le select « Heure ». Les soirs d'événement, 4 tables max en bas (salle de l'étage prise).
- `data/reservations-exemples.json` : 10 réservations fictives (référence QHW-…, statut confirmée / en attente / annulée).
  Celles au motif « Événement » ont un champ `evenement` (id) et tombent à la date et à l'heure exactes de l'événement.
  → écran « Ma réservation » (ex. : QHW-20261201 + mariem.ayadi@exemple.tn).

Message de succès (aria-live) : « Merci Mariem ! Votre demande pour 2 personnes le 8 janvier à 19 h a bien été enregistrée. »
(Aucun envoi réel : pas de backend.)

## À propos
- **Notre histoire** : « En 2019, Sami, libraire depuis quinze ans, rachète une ancienne échoppe de tisserand dans la médina.
  Il garde les voûtes, les carreaux anciens et la porte bleue, installe des étagères du sol au plafond… et une machine à café.
  Qahwa est né : un endroit où l'on vient pour un café et où l'on repart avec un livre. »
- **L'équipe** : `data/equipe.json` (4 personnes).
- **Nos valeurs** : produits locaux · culture accessible · lieu calme et ouvert à tous.
- **Carte** : image statique du quartier (pas d'iframe Google Maps obligatoire).

## Images libres de droits (Unsplash / Pexels — noter l'auteur dans le rapport)
Mots-clés : `turkish coffee`, `mint tea glass`, `cozy bookstore cafe`, `latte art`, `arabic calligraphy`,
`tunis medina door`, `pastry dates`. Exporter chaque image en 3 tailles (400, 800, 1200 px) en AVIF + WebP + JPG
(outil gratuit : squoosh.app) → `assets/images/`.
