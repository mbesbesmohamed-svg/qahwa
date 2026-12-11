# Travailler en groupe avec Git et GitHub

L'historique est évalué : il doit montrer une contribution **réelle** de chaque membre, étalée dans le temps.
Ne jamais tout pousser en un seul commit, ni committer pour quelqu'un d'autre.

## 1. Créer le dépôt (une seule personne)
```bash
cd qahwa
git init -b main
git add .
git commit -m "chore: squelette du projet Qahwa"
# Sur GitHub : New repository → « qahwa », Public, sans README
git remote add origin https://github.com/<compte>/qahwa.git
git push -u origin main
```
Puis sur GitHub : Settings → Collaborators → inviter les membres ;
Settings → Branches → règle sur `main` : « Require a pull request before merging » + 1 approbation.

## 2. Chaque tâche = une branche = une pull request
```bash
git switch main && git pull
git switch -c feat/menu-filtres          # nom : feat/…, fix/…, docs/…
# … travailler, tester dans le navigateur …
git add css/components/filter-bar.css js/modules/menu-list.js
git commit -m "feat(menu): filtres par catégorie avec aria-pressed"
git push -u origin feat/menu-filtres
```
Sur GitHub : « Compare & pull request » → décrire ce qui change et comment le tester →
demander la relecture d'**un autre membre** → il commente, approuve, puis fusionne.

## 3. Bonnes pratiques
- Petits commits clairs : `type(portée): description` (`feat`, `fix`, `docs`, `style`, `refactor`).
- Chacun configure SON identité : `git config user.name "Prénom Nom"` et `git config user.email "…"`.
- Toujours `git pull` sur `main` avant de créer une branche.
- Conflit : ouvrir le fichier, garder les bonnes lignes, supprimer `<<<<<<<`, `=======`, `>>>>>>>`, puis commit.
- Ne pas committer : `.vscode/`, `node_modules/`, fichiers personnels (déjà dans `.gitignore`).

## 4. Répartition proposée (voir README)
| Membre | Branches typiques |
|---|---|
| A | `feat/en-tete-nav`, `feat/accueil`, `feat/a-propos`, `docs/cahier-charges` |
| B | `feat/carte-plat`, `feat/menu-grille`, `feat/detail-plat`, `feat/images-picture` |
| C | `feat/formulaire`, `feat/validation-aria`, `feat/ma-reservation`, `docs/rapport-ia` |
| D | `feat/evenements`, `feat/theme-sombre`, `feat/pied-de-page`, `docs/checklist-tests` |
