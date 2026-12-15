# Documentation détaillée des fonctions — Châtaignes Clicker

Ce document décrit l'ensemble des fichiers JavaScript (et les scripts PHP associés), l'ordre de chargement, les données globales, ainsi que le fonctionnement détaillé de chaque fonction.

---

## Vue d'ensemble et ordre de chargement

Les scripts sont chargés dans `index.php` dans l'ordre suivant :

1. `js/data.js` — données statiques et état global du jeu
2. `js/calculs.js` — calculs mathématiques, production, prix et formatage
3. `js/planetes.js` — sélection et navigation entre les planètes
4. `js/prestige.js` — système de nouvelles saisons (Graines d'Or)
5. `js/succes.js` — gestion et déblocage des trophées
6. `js/upgrades.js` — affichage et achat des améliorations
7. `js/boutique.js` — affichage et achat des bâtiments
8. `js/animations.js` — animations au clic et pluie en arrière-plan
9. `js/news.js` — bandeau de phrases aléatoires
10. `js/clairiere.js` — canvas 2D animé au centre
11. `js/save.js` — sauvegarde et chargement de la partie via `save.php`
12. `js/classement.js` — affichage du top 5 via `classement.php`
13. `js/interface.js` — mise à jour globale de l'affichage et gestion des panneaux
14. `js/main.js` — clic principal, triche, reset, écouteurs de boutons et boucles du jeu

---

## 1. `js/data.js` — Données et état global

Ce fichier ne contient pas de fonctions nommées, mais déclare toutes les structures de données partagées entre les scripts :

- `IMG_CHATAIGNE`, `IMG_FEUILLE` : chemins vers les images SVG de base.
- `listePlanetes` : tableau des 6 planètes (`terre`, `lune`, `mars`, `venus`, `jupiter`, `nebuleuse`) avec leur nom, nom de monnaie, image de châtaigne, coût en Graines d'Or et palette de couleurs pour le canvas.
- `listeBatiments` : tableau des 120 bâtiments (20 par planète) avec leur clé unique (`cle`), leur type (`"clic"` ou `"sec"`), leur gain unitaire (`gain`), leur prix de base (`base`), leur multiplicateur de prix (`mult`, `1.15`) et leur image SVG (`img`, générée automatiquement dans `images/items/<cle>.svg`).
- `game` : objet représentant la sauvegarde du joueur :
  - `chataignes` : solde actuel.
  - `totalChataignes` : cumul total récolté pendant la saison en cours.
  - `totalClics` : nombre total de clics effectués.
  - `grainesOr` : monnaie de prestige permanente.
  - `batiments` : dictionnaire `{ cle: quantite }` initialisé à `0` pour chaque bâtiment.
  - `upgrades` : tableau des identifiants d'améliorations achetées.
- Variables d'état temporaires : `planeteActive`, `modeAchat` (`1`, `10` ou `100`).
- `listeUpgrades` : génère 3 paliers d'améliorations (`x2`) pour chaque bâtiment (débloqués à `1`, `10` et `25` exemplaires) + 6 améliorations globales de clic et de synergie.
- `listeSucces` : tableau des 74 trophées, chacun ayant un `nom`, une `desc`, un booléen `debloque` et une fonction `test()` qui renvoie `true` quand la condition est remplie.
- `phrasesNews` : liste des phrases affichées dans le bandeau en bas à gauche.

---

## 2. `js/calculs.js` — Calculs de production, prix et formatage

### `aUpgrade(id)`
- **Paramètre** : `id` (`string`) — identifiant d'une amélioration (ex. `"gants_0"`, `"clic_x2"`).
- **Retour** : `boolean`.
- **Détail** : Vérifie avec `indexOf` si `id` est présent dans `game.upgrades`.

### `getMultBatiment(cle)`
- **Paramètre** : `cle` (`string`) — clé d'un bâtiment (ex. `"sangliers"`).
- **Retour** : `number` (`1`, `2`, `4` ou `8`).
- **Détail** : Parcourt les 3 paliers (`cle + "_0"`, `"_1"`, `"_2"`). Chaque palier possédé multiplie `m` par `2`.

### `getTotalBatiments()`
- **Retour** : `number`.
- **Détail** : Additionne la quantité possédée de tous les bâtiments dans `game.batiments` (toutes planètes confondues). Utilisé pour les succès.

### `getMultiplicateurGlobal()`
- **Retour** : `number`.
- **Détail** : Calcule le bonus global appliqué à la production :
  - Base `1`
  - `+2%` par succès débloqué (`nbSuccesDebloques() * 0.02`)
  - `+10%` par Graine d'Or (`game.grainesOr * 0.10`)

### `getParSec()`
- **Retour** : `number`.
- **Détail** : Parcourt `listeBatiments`, ne garde que ceux dont `type === "sec"`, ajoute `quantité * gain * getMultBatiment(cle)`, puis multiplie le total par `getMultiplicateurGlobal()`.

### `getParClic()`
- **Retour** : `number` (arrondi à l'entier inférieur via `Math.floor`).
- **Détail** :
  1. Part d'une base de `1` et ajoute la contribution de tous les bâtiments de type `"clic"` (avec leur multiplicateur propre).
  2. Applique les multiplicateurs d'upgrades de clic (`clic_x2`, `clic_x2_b`, `clic_x2_c`, chacun `×2`).
  3. Calcule le pourcentage de synergie (`syn_1` = +1%, `syn_2` = +2%, `syn_3` = +5%) qui ajoute une fraction de `getParSec()` à chaque clic.
  4. Multiplie la base par `getMultiplicateurGlobal()` et ajoute le bonus de synergie.

### `calculerPrix(base, mult, nbActuel)`
- **Paramètres** : `base` (prix initial), `mult` (multiplicateur, ex. `1.15`), `nbActuel` (nombre déjà possédé).
- **Retour** : `number`.
- **Détail** : Somme le prix des `modeAchat` prochains bâtiments (`1`, `10` ou `100`) avec la formule géométrique `Math.floor(base * Math.pow(mult, nbActuel + i))`.

### `formater(n)`
- **Paramètre** : `n` (`number`).
- **Retour** : `string`.
- **Détail** :
  - En dessous de `1 000 000`, affiche l'entier formaté à la française (`toLocaleString("fr-FR")`).
  - À partir du million, divise successivement pour afficher 2 décimales avec virgule suivies d'une unité courte (`M`, `Md`, `B`, `Bd`, `T`, `Td`, `Q`, `Qd`, `Qi`, `Sx`, `Sp`).

---

## 3. `js/planetes.js` — Gestion des planètes

### `getIndexPlaneteMax()`
- **Retour** : `number` (index dans `listePlanetes`).
- **Détail** : Parcourt `listePlanetes` et retourne l'index de la planète la plus avancée dont le seuil en `graines` est atteint par `game.grainesOr`.

### `getPlaneteActuelle()`
- **Retour** : objet planète issu de `listePlanetes`.
- **Détail** : Recherche dans `listePlanetes` celle dont l'`id` correspond à `planeteActive` (retourne la Terre par défaut).

### `afficherBarrePlanetes()`
- **Détail** : Construit les cases de la barre en haut du panneau central (`#barrePlanetes`).
  - Utilise `dernierEtatPlanetes` pour éviter de reconstruire le DOM si rien n'a changé.
  - Affiche la planète active en surbrillance (`.actuelle`), les planètes débloquées comme boutons cliquables (`.debloquee` → appelle `changerPlanete(p.id)`), la prochaine planète avec son coût en Graines d'Or dès que le joueur a 10 000 châtaignes ou 1 graine, et des cases vides pour les suivantes.

### `changerPlanete(id)`
- **Paramètre** : `id` (`string`) — identifiant de la planète choisie.
- **Détail** :
  1. Met à jour `planeteActive` et vide les caches d'affichage (`dernierEtatPlanetes`, `dernierEtatBatiments`, `dernierEtatBonus`).
  2. Met à jour l'image principale de la châtaigne (`#imgChataignePrincipale`), le nom de la monnaie (`#nomMonnaie`) et le titre de la boutique (`#titreBoutique`).
  3. Appelle `afficherForet()` et `majAffichage()`.

---

## 4. `js/prestige.js` — Nouvelles saisons et Graines d'Or

### `getGainPrestige()`
- **Retour** : `number`.
- **Détail** : Renvoie `0` si `game.totalChataignes < 100000`, sinon calcule `Math.floor(Math.cbrt(game.totalChataignes / 100000))` (racine cubique).

### `fairePrestige()`
- **Détail** :
  1. Vérifie que `getGainPrestige() >= 1` et demande confirmation au joueur via `confirm()`.
  2. Ajoute les Graines d'Or gagnées à `game.grainesOr`.
  3. Remet à zéro `chataignes`, `totalChataignes`, `totalClics`, `upgrades` et tous les bâtiments dans `game.batiments` (les succès et Graines d'Or sont conservés).
  4. Appelle `verifierSucces()`, `majAffichage()`, `afficherForet()` et `sauvegarder()`.

---

## 5. `js/succes.js` — Gestion des trophées

### `nbSuccesDebloques()`
- **Retour** : `number`.
- **Détail** : Compte combien d'objets dans `listeSucces` ont `debloque === true`.

### `afficherSucces()`
- **Détail** : Vide `#listeSucces` et crée une carte pour chacun des 74 trophées (avec la classe `.debloque` s'il est obtenu), puis met à jour le compteur `#compteurSucces` (ex. `12/74`).

### `verifierSucces()`
- **Détail** : Parcourt `listeSucces`. Pour chaque succès pas encore débloqué, exécute `s.test()`. Si au moins un succès passe à `true`, rafraîchit la grille (`afficherSucces()`) et l'interface (`majAffichage()`, car chaque succès donne `+2%` de bonus global).

---

## 6. `js/upgrades.js` — Améliorations (bonus)

### `upgradeDebloque(u)`
- **Paramètre** : `u` (objet upgrade de `listeUpgrades`).
- **Retour** : `boolean`.
- **Détail** : Vérifie si la condition de déblocage est remplie :
  - Si l'upgrade cible un bâtiment (`u.cible`), vérifie `game.batiments[u.cible] >= u.seuil`.
  - Si elle dépend des clics (`u.seuilClics`), vérifie `game.totalClics >= u.seuilClics`.

### `afficherBonus()`
- **Détail** :
  1. Filtre les améliorations de la planète active (ou `"toutes"`), non encore achetées et débloquées, puis les trie par prix croissant.
  2. Compare l'état courant avec `dernierEtatBonus` pour ne reconstruire `#zoneBonus` que si la liste ou la solvabilité a changé.
  3. Crée un bouton carré par amélioration :
     - Au survol (`mouseenter` / `mouseleave`), affiche/masque la description et le prix dans `#infoBonus`.
     - Au clic, déduit le prix, ajoute `u.id` dans `game.upgrades`, masque `#infoBonus` et appelle `majAffichage()`.

### `toutAcheterBonus()`
- **Détail** : Boucle tant qu'au moins une amélioration débloquée et achetable existe : sélectionne à chaque tour la moins chère, l'achète, l'ajoute à `game.upgrades`, puis met à jour l'affichage via `majAffichage()`.

---

## 7. `js/boutique.js` — Bâtiments de la boutique

### `afficherBatiments()`
- **Détail** :
  1. Filtre `listeBatiments` pour ne garder que ceux de `planeteActive`.
  2. Vérifie via `dernierEtatBatiments` s'il est nécessaire de redessiner `#listeBatiments`.
  3. Pour chaque bâtiment, considère qu'il est débloqué s'il fait partie des 2 premiers, s'il est déjà possédé, ou si `game.totalChataignes >= b.base * 0.5`.
  4. Affiche au maximum 2 bâtiments verrouillés en silhouette (`???`), puis crée pour chaque bâtiment débloqué un bouton affichant son image, son nom, son gain unitaire (`gain * getMultBatiment`), son prix pour `modeAchat` exemplaires et la quantité possédée.
  5. Branche le clic sur `gererBatiment(b.cle, prix)`.

### `gererBatiment(cle, prix)`
- **Paramètres** : `cle` (clé du bâtiment), `prix` (coût calculé pour `modeAchat`).
- **Détail** : Si le joueur a assez de châtaignes, retire `prix` de `game.chataignes`, ajoute `modeAchat` au compteur du bâtiment, puis appelle `majAffichage()`, `afficherForet()` et `verifierSucces()`.

### `changerMode(qte)`
- **Paramètre** : `qte` (`1`, `10` ou `100`).
- **Détail** : Met à jour `modeAchat`, active la classe `.actif` sur le bon bouton (`#btnMode1`, `#btnMode10`, `#btnMode100`) et rafraîchit les prix via `majAffichage()`.

---

## 8. `js/animations.js` — Effets visuels

### `animerGain(event, montant)`
- **Paramètres** : `event` (événement de clic souris), `montant` (gain à afficher).
- **Détail** :
  1. Calcule la position du clic relative à `#zoneClic`.
  2. Crée un `<span>` `+montant` qui monte progressivement et s'efface en 18 étapes (`setInterval` toutes les `25 ms`), puis est supprimé du DOM.
  3. Crée 2 petites images de châtaignes (`.mini-particule`) qui jaillissent avec une vitesse aléatoire et une gravité simulée (`dy += 0.4`) avant d'être supprimées.

### `faireTomberPluie()`
- **Détail** : Crée une image de châtaigne (ou de feuille sur Terre dans 40% des cas) en haut du panneau gauche (`#pluieChataignes`), puis la fait tomber et tourner via un `setInterval` toutes les `30 ms` jusqu'à ce qu'elle sorte en bas du conteneur, où elle est retirée du DOM.

---

## 10. `js/news.js` — Bandeau d'actualités

### `changerNews()`
- **Détail** : Copie `phrasesNews`, y ajoute des phrases dynamiques si le joueur possède des sangliers, des usines ou des machines temporelles, en choisit une au hasard et l'affiche dans `#newsTicker`.

---

## 11. `js/clairiere.js` — Canvas animé

### `getImg(src)`
- **Paramètre** : `src` (chemin d'image).
- **Retour** : objet `Image`.
- **Détail** : Charge l'image à la première demande et la stocke dans `cacheImgs` pour éviter de la recharger à chaque frame.

### `majEntitesClairiere()`
- **Détail** : Vide le tableau `mobiles` et le remplit avec les bâtiments possédés sur `planeteActive` qui appartiennent aux listes `clesMobilesSol` (au sol) ou `clesVolants` (dans le ciel), jusqu'à 4 entités par type, chacune avec une position, une direction, une vitesse et une phase aléatoires.

### `afficherForet()`
- **Détail** : Point d'entrée appelé par les autres scripts pour synchroniser le canvas après un achat, un changement de planète ou un chargement (appelle `majEntitesClairiere()`).

### `dessinerDecor()`
- **Détail** : Dessine l'arrière-plan de la planète active :
  - Dégradé du ciel (`ciel1` → `ciel2`).
  - Détails propres à la planète : halo violet sur Nébuleuse, bandes et tache rouge sur Jupiter, étoiles scintillantes + Terre (sur Lune) ou Lune (autres planètes spatiales), ou Soleil + nuages défilants sur les planètes atmosphériques.
  - Collines de fond, sol principal, puis cratères (Lune/Mars) ou chemin (autres planètes).

### `dessinerOmbre(x, y, rx)`
- **Paramètres** : `x`, `y` (centre), `rx` (rayon horizontal).
- **Détail** : Dessine une ellipse noire semi-transparente pour simuler l'ombre au sol sous un bâtiment ou un animal.

### `dessinerDecorsFixes()`
- **Détail** : Rassemble les bâtiments fixes possédés sur la planète active (ni de type `"clic"`, ni mobiles) — plus 2 arbres de base sur Terre — les répartit horizontalement sur la ligne de sol, dessine leur ombre et leur image, et ajoute des ailes tournantes animées pour les moulins.

### `dessinerMobiles()`
- **Détail** : Met à jour la position `x` de chaque entité de `mobiles` (avec rebond sur les bords gauche/droite du canvas), calcule un mouvement vertical sinusoïdal (ondulation en vol ou petit sautillement au sol), dessine son ombre au sol, retourne l'image horizontalement selon la direction (`ctx.scale(-1, 1)`) et la dessine.

### `boucleClairiere()`
- **Détail** : Boucle principale exécutée via `requestAnimationFrame`. Redimensionne le canvas si sa taille CSS change, incrémente `tempsCanvas`, appelle `dessinerDecor()`, `dessinerDecorsFixes()` et `dessinerMobiles()`, puis se reprogramme pour la frame suivante.

---

## 12. `js/save.js` — Sauvegarde et chargement

### `chargerPartie()`
- **Détail** : Effectue un `fetch("save.php")` en `GET`, récupère le JSON de la partie sauvegardée du joueur et remplit l'objet `game` (`chataignes`, `totalChataignes`, `totalClics`, `dorees`, `grainesOr`, `batiments` et `upgrades`, avec compatibilité pour l'ancien format de sauvegarde). Met ensuite à jour les succès, la forêt et l'affichage.

### `sauvegarder()`
- **Détail** : Affiche `"Sauvegarde..."` dans `#etatSauvegarde`, envoie `game` en `POST` JSON vers `save.php`, puis affiche `"Sauvegardé"` pendant 2 secondes (et rafraîchit le classement via `chargerClassement()`) ou `"Erreur"` en cas d'échec.

---

## 13. `js/classement.js` — Classement des joueurs

### `chargerClassement()`
- **Détail** : Appelle `classement.php` en `GET`, reçoit le tableau JSON des 5 meilleurs joueurs triés par total de châtaignes, vide `#listeClassement` et génère une ligne `rang. pseudo — total châtaignes` par joueur.

---

## 14. `js/interface.js` — Affichage et navigation

### `majAffichage()`
- **Détail** : Fonction centrale qui synchronise toute l'interface avec l'état `game` :
  - Compteurs principaux (`#compteurChataignes`, `#parClic`, `#parSec`).
  - Statistiques du carnet (`#statTotal`, `#statClics`, `#statGraines`, `#bonusGraines`).
  - Bouton et gain de prestige (`#gainGraines`, `#btnPrestige`).
  - Barre des planètes (`afficherBarrePlanetes()`).
  - Bonus trophées (`#bonusCreme`).
  - Boutique (`afficherBonus()`, `afficherBatiments()`).
  - Titre de l'onglet navigateur (`document.title`).

### `majBoutonMenuActif(nom)`
- **Paramètre** : `nom` (`"Foret"`, `"Options"`, `"Stats"`, `"Top"` ou `"Heritage"`).
- **Détail** : Ajoute la classe `.actif` uniquement sur le bouton du menu bas correspondant au panneau affiché.

### `ouvrirPanneau(nom)`
- **Paramètre** : `nom` (identifiant du panneau à ouvrir).
- **Détail** : Ferme d'abord tous les panneaux via `fermerPanneaux()`. Si le panneau ciblé n'était pas déjà ouvert, masque la forêt (`#panneauForet`), affiche `#panneau<nom>` et met à jour le bouton actif dans le menu.

### `fermerPanneaux()`
- **Détail** : Ajoute `.cache` à tous les panneaux secondaires (Options, Stats, Top, Heritage), réaffiche `#panneauForet` et réactive le bouton `Forêt`.

---

## 15. `js/main.js` — Actions principales, écouteurs et boucles

### `cliquer(event)`
- **Paramètre** : `event` (événement de clic sur `#btnClicker`).
- **Détail** : Calcule le gain avec `getParClic()`, l'ajoute à `game.chataignes` et `game.totalChataignes`, incrémente `game.totalClics`, lance `animerGain(event, gain)`, puis appelle `majAffichage()` et `verifierSucces()`.

### `triche()`
- **Détail** : Ajoute un gros montant de châtaignes à `game.chataignes` et `game.totalChataignes` pour tester rapidement la progression, puis met à jour l'affichage et vérifie les succès.

### `reinitialiser()`
- **Détail** : Demande confirmation via `confirm()`, remet à zéro toutes les valeurs de `game` (y compris les Graines d'Or, bâtiments, upgrades et tous les succès), puis appelle `majAffichage()`, `afficherForet()`, `afficherSucces()` et `sauvegarder()`.

### Écouteurs d'événements et boucles automatiques (`js/main.js`)
- **Écouteurs** : branche tous les boutons de l'interface (`#btnClicker`, boutons du menu bas, modes `1/10/100`, `Tout`, prestige, triche, reset, sauvegarde, actualisation du classement).
- **Boucles `setInterval`** :
  - Toutes les `100 ms` : ajoute `getParSec() / 10` aux châtaignes et met à jour l'affichage/succès.
  - Toutes les `8 s` : `changerNews()`.
  - Toutes les `1,4 s` : `faireTomberPluie()`.
  - Toutes les `15 s` : `sauvegarder()`.
- **Sauvegarde à la fermeture** : écoute `beforeunload` pour envoyer `game` à `save.php` avec `keepalive: true`.
- **Initialisation** : appelle `majAffichage()`, `afficherForet()`, `afficherSucces()`, `chargerPartie()` et `chargerClassement()` au chargement de la page.

---

## 16. Fichiers PHP (côté serveur)

- `index.php` : vérifie que `$_SESSION['user']` existe (sinon redirige vers `login.php`) et affiche la page principale du jeu.
- `login.php` : gère l'inscription (création du compte avec mot de passe haché via `password_hash` dans `data/users.json`) et la connexion (`password_verify`).
- `logout.php` : détruit la session et redirige vers `login.php`.
- `save.php` : en `GET`, renvoie le JSON de la partie de l'utilisateur connecté ; en `POST`, enregistre le JSON reçu dans `data/users.json`.
- `classement.php` : lit `data/users.json`, trie tous les joueurs par `totalChataignes` décroissant avec `usort` et renvoie le top 5 en JSON.
