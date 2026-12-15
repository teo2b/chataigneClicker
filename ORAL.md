# Guide d'oral — Les fonctions les plus difficiles à expliquer

Ce document regroupe les fonctions et mécanismes les plus techniques du projet, avec pour chacun :
- **L'idée en une phrase** (pour démarrer ta réponse clairement à l'oral),
- **L'explication détaillée** de ce qui se passe dans le code,
- **Les questions pièges probables** du jury et comment y répondre.

---

## 1. Le cache d'affichage (`afficherBatiments`, `afficherBonus`, `afficherBarrePlanetes`)
**Fichiers :** `js/boutique.js`, `js/upgrades.js`, `js/planetes.js`

### L'idée en une phrase
> « Je construis une signature texte de l'état actuel (`etat`) et je ne recrée les boutons HTML que si cette signature a changé par rapport au tour précédent (`dernierEtat...`). »

### Comment ça marche
- `majAffichage()` est appelé **10 fois par seconde** (toutes les `100 ms` dans `main.js`).
- Si on vidait `zone.innerHTML = ""` et qu'on recréait tous les `<button>` à chaque appel, le DOM serait détruit 10 fois par seconde : **les clics ne passeraient pas** et le survol (`mouseenter`) clignoterait.
- On concatène donc dans une chaîne `etat` uniquement ce qui change l'affichage :
  - Pour les bâtiments : planète active, `modeAchat`, si chaque bâtiment est débloqué, sa quantité, si on a assez de châtaignes (`game.chataignes >= prix`), et son multiplicateur.
  - Si `etat === dernierEtatBatiments`, on fait `return;` immédiatement.
  - Quand on change de planète (`changerPlanete`), on remet les `dernierEtat...` à `""` pour forcer le redessin.

### Question piège possible
- **« Pourquoi tu ne mets pas juste `game.chataignes` dans `etat` ? »**
  - *Réponse* : Parce que `game.chataignes` change 10 fois par seconde ! On met seulement le booléen `game.chataignes >= prix` : le bouton ne se redessine que quand il passe de désactivé à achetable (ou inversement).

---

## 2. `formater(n)` — Formatage des très grands nombres
**Fichier :** `js/calculs.js`

### L'idée en une phrase
> « En dessous du million j'affiche le nombre entier avec des espaces, et au-dessus je le divise par tranches de 1 000 pour l'afficher avec une unité (`M`, `Md`, `B`, `T`...). »

### Comment ça marche
1. Si `n < 1 000 000` : `Math.floor(n).toLocaleString("fr-FR")` enlève les décimales et ajoute les espaces français (ex. `12 450`).
2. Sinon, on a le tableau `unites = ["M", "Md", "B", "Bd", "T", ...]`.
3. La première boucle divise d'abord par `1 000 000` quand `idx === -1` (pour passer directement en millions, `idx` devient `0` = `"M"`), puis par `1 000` tant que `val >= 1 000 000`.
4. La deuxième boucle continue de diviser par `1 000` tant que `val >= 1 000` (et qu'on n'est pas au bout du tableau `unites`).
5. Enfin, `val.toFixed(2).replace(".", ",") + " " + unites[idx]` garde 2 chiffres après la virgule au format français (ex. `2,45 Md`).

### Question piège possible
- **« Pourquoi vérifier `idx < unites.length - 1` dans les `while` ? »**
  - *Réponse* : Pour éviter de dépasser la fin du tableau `unites` si un nombre est gigantesque, ce qui afficherait `undefined` à la place de l'unité.

---

## 3. `calculerPrix(base, mult, nbActuel)` — Prix exponentiel en achat groupé
**Fichier :** `js/calculs.js`

### L'idée en une phrase
> « Chaque exemplaire d'un bâtiment coûte `1,15` fois plus cher que le précédent, et en mode `x10` ou `x100` je somme le prix de chaque exemplaire un par un. »

### Comment ça marche
```js
let total = 0;
for (let i = 0; i < modeAchat; i++) {
    total += Math.floor(base * Math.pow(mult, nbActuel + i));
}
return total;
```
- Le prix du `k`-ième bâtiment est `base × mult^k` (suite géométrique avec `mult = 1.15`).
- Si j'en ai déjà `nbActuel = 5` et que `modeAchat = 10`, la boucle additionne le prix du 6e (`nbActuel + 0`), du 7e (`nbActuel + 1`), ..., jusqu'au 15e (`nbActuel + 9`).

### Question piège possible
- **« Pourquoi tu ne fais pas juste `prixUnitaire * modeAchat` ? »**
  - *Réponse* : Parce que le prix augmente à chaque exemplaire acheté ; multiplier le prix du premier par 100 serait beaucoup trop peu cher et casserait l'équilibrage du jeu.

---

## 4. `getParClic()` et `getParSec()` — Calcul des revenus et synergies
**Fichier :** `js/calculs.js`

### L'idée en une phrase
> « `getParSec` additionne tous les bâtiments automatiques avec leurs bonus, et `getParClic` additionne les bâtiments de clic, les multiplicateurs de clic et un pourcentage de la production par seconde. »

### Comment ça marche
- `getMultBatiment(cle)` : chaque bâtiment a 3 paliers d'upgrades (`cle + "_0"`, `"_1"`, `"_2"`), chacun multiplie sa production par `2` (donc jusqu'à `×8`).
- `getMultiplicateurGlobal()` : `1 + (nbSucces * 0.02) + (grainesOr * 0.10)`. Chaque trophée donne `+2%` et chaque Graine d'Or `+10%`.
- `getParSec()` : somme `nb * b.gain * getMultBatiment(b.cle)` pour tous les bâtiments de type `"sec"`, puis multiplie par `getMultiplicateurGlobal()`.
- `getParClic()` :
  1. Part de `1` (pour pouvoir cliquer même avec 0 bâtiment).
  2. Ajoute les bâtiments de type `"clic"`.
  3. Applique les upgrades `clic_x2`, `clic_x2_b`, `clic_x2_c` (`×2` chacune).
  4. Calcule `pctSyn` (`+1%`, `+2%`, `+5%`) et ajoute `getParSec() * pctSyn` (ce qui rend le clic toujours utile en fin de partie).
  5. Arrondit à l'entier inférieur avec `Math.floor`.

---

## 5. `getGainPrestige()` et `fairePrestige()` — Équilibrage par racine cubique
**Fichier :** `js/prestige.js`

### L'idée en une phrase
> « Le prestige remet la saison à zéro en échange de Graines d'Or permanentes, calculées avec une racine cubique pour que la progression reste équilibrée. »

### Comment ça marche
```js
if (game.totalChataignes < 100000) return 0;
return Math.floor(Math.cbrt(game.totalChataignes / 100000));
```
- Seuil minimum : `100 000` châtaignes récoltées dans la saison (`1` Graine d'Or).
- Pour avoir `2` graines, il faut `2³ × 100 000 = 800 000` châtaignes ; pour `10` graines, il faut `10³ × 100 000 = 100 000 000`.
- `fairePrestige()` demande confirmation (`confirm`), ajoute les graines à `game.grainesOr`, remet à zéro les châtaignes, les clics, les upgrades et tous les bâtiments, **tout en gardant les Graines d'Or et les trophées**, puis sauvegarde immédiatement.

### Question piège possible
- **« Pourquoi `Math.cbrt` (racine cubique) et pas une division linéaire ? »**
  - *Réponse* : Dans un clicker les nombres montent de manière exponentielle (millions, milliards, billions). Avec une division linéaire, le joueur gagnerait des millions de graines d'un coup ; la racine cubique tasse les grands nombres.

---

## 6. `toutAcheterBonus()` — Algorithme glouton d'achat
**Fichier :** `js/upgrades.js`

### L'idée en une phrase
> « Tant que je peux acheter au moins une amélioration, je cherche la moins chère disponible et je l'achète. »

### Comment ça marche
- Une boucle `while (achete)` continue tant qu'un achat a réussi au tour précédent.
- À chaque itération, on parcourt `listeUpgrades` pour trouver l'upgrade non possédée, débloquée et achetable (`game.chataignes >= u.prix`) qui a le plus petit `u.prix` (`meilleur`).
- Si on en trouve une, on la paie, on l'ajoute à `game.upgrades` et on remet `achete = true` pour recommencer.
- On n'appelle `majAffichage()` qu'une seule fois **après** la boucle (meilleures performances).

### Question piège possible
- **« Est-ce que cette boucle peut devenir infinie ? »**
  - *Réponse* : Non, parce que `listeUpgrades` est fini et qu'à chaque tour où `achete` passe à `true`, une upgrade est ajoutée dans `game.upgrades` et ne pourra plus être choisie (`!aUpgrade(u.id)`).

---

## 7. Le Canvas animé (`boucleClairiere`, `dessinerDecor`, `dessinerDecorsFixes`, `dessinerMobiles`)
**Fichier :** `js/clairiere.js`

### L'idée en une phrase
> « Le canvas se redessine en boucle à 60 images par seconde avec `requestAnimationFrame` en superposant 3 couches : le décor, les bâtiments fixes et les entités mobiles. »

### Points techniques clés à maîtriser
1. **`requestAnimationFrame(boucleClairiere)`** :
   - Synchronise le dessin avec le taux de rafraîchissement de l'écran (~60 FPS) et se met en pause automatiquement si l'onglet est en arrière-plan (contrairement à `setInterval`).
2. **Redimensionnement net** :
   - `if (canvas.width !== canvas.clientWidth ...)` ajuste la résolution interne du canvas à sa taille réelle à l'écran pour éviter un rendu flou ou étiré.
3. **Cache d'images `getImg(src)`** :
   - Créer `new Image()` 60 fois par seconde rechargerait les SVG en boucle. Le dictionnaire `cacheImgs[src]` ne crée chaque `Image` qu'une seule fois.
4. **Transformations du contexte (`ctx.save()` / `ctx.restore()`)** :
   - Utilisé pour **les ailes du moulin** : `ctx.translate(x, y - 36)` déplace l'origine au centre du moulin, `ctx.rotate(tempsCanvas * 1.8)` fait tourner les axes, on dessine la croix autour de `(0, 0)`, puis `ctx.restore()` remet le repère normal.
   - Utilisé pour **retourner les animaux mobiles** : `if (m.dir > 0) ctx.scale(-1, 1);` fait un effet miroir horizontal pour que l'animal regarde toujours dans la direction où il avance.
5. **Animations sinusoïdales (`Math.sin`)** :
   - `Math.sin(tempsCanvas * 2.5 + m.phase) * 7` crée un mouvement de vague fluide pour les entités volantes.
   - `-Math.abs(Math.sin(tempsCanvas * 6 + m.phase)) * 4` utilise `Math.abs` pour que le résultat reste toujours vers le haut (effet de petit saut au sol).
   - `m.phase` est un décalage aléatoire pour que tous les animaux ne sautent pas exactement en même temps.

---

## 8. `animerGain(event, montant)` — Coordonnées souris et physique des particules
**Fichier :** `js/animations.js`

### L'idée en une phrase
> « Je récupère la position exacte du clic dans la zone de jeu, j'affiche le `+gain` qui monte en disparaissant, et je lance 2 petites particules avec une gravité simulée. »

### Comment ça marche
- `rect = zone.getBoundingClientRect()` donne la position de `#zoneClic` dans la fenêtre.
- `x = event.clientX - rect.left` et `y = event.clientY - rect.top` convertissent la position globale de la souris en position locale à l'intérieur de `#zoneClic` (qui est en `position: relative`).
- Pour les particules :
  - On donne une vitesse horizontale aléatoire `dx` et une vitesse verticale initiale vers le haut `dy` (négative car `y = 0` est en haut).
  - À chaque tick (`25 ms`), on ajoute `dy = dy + 0.4` : la vitesse verticale ralentit puis devient positive, ce qui dessine une trajectoire parabolique (gravité).
- **Nettoyage mémoire** : au bout de 18 ou 20 étapes, on fait impérativement `clearInterval(...)` et `element.remove()` pour ne pas accumuler de timers ni d'éléments invisibles dans le DOM.

---

## 9. Sauvegarde asynchrone (`chargerPartie`, `sauvegarder`, `beforeunload`)
**Fichiers :** `js/save.js`, `js/main.js`, `save.php`

### L'idée en une phrase
> « Le navigateur communique avec `save.php` en JSON via `fetch`, automatiquement toutes les 15 secondes et une dernière fois à la fermeture de l'onglet. »

### Comment ça marche
- **`chargerPartie()`** : fait un `fetch("save.php")` (GET par défaut), transforme la réponse en objet JS avec `res.json()`, puis remplit `game` en forçant les types avec `Number(...) || 0` pour éviter les `NaN` ou `undefined`.
- **Rétrocompatibilité** : si une vieille sauvegarde stockait les bâtiments directement à la racine (`p.gants`) au lieu de `p.batiments.gants`, ou les upgrades en booléens (`p.bonusGant`), le `else if` les convertit automatiquement vers le nouveau format.
- **`sauvegarder()`** : envoie `JSON.stringify(game)` en `POST` avec le header `Content-Type: application/json`. Côté PHP, `file_get_contents('php://input')` lit ce corps JSON (car `$_POST` ne fonctionne que pour les formulaires classiques, pas pour du JSON brut).
- **`beforeunload` avec `keepalive: true`** (`main.js`) : quand le joueur ferme l'onglet, le navigateur annule normalement les requêtes `fetch` en cours ; l'option `keepalive: true` autorise la requête à se terminer en arrière-plan pour ne pas perdre la progression.

### Question piège possible
- **« Pourquoi utiliser `file_get_contents('php://input')` dans `save.php` au lieu de `$_POST` ? »**
  - *Réponse* : Parce que `fetch` envoie du JSON brut (`Content-Type: application/json`), et PHP ne remplit `$_POST` que pour les données encodées en formulaire (`application/x-www-form-urlencoded` ou `multipart/form-data`).

---

## 10. La boucle de production dans `js/main.js`
**Fichier :** `js/main.js`

### L'idée en une phrase
> « Je fais tourner la production toutes les `100 ms` en ajoutant un dixième de la production par seconde pour que le compteur défile de façon fluide. »

### Comment ça marche
```js
setInterval(function () {
    let parTick = getParSec() / 10;
    if (parTick > 0) {
        game.chataignes += parTick;
        game.totalChataignes += parTick;
        majAffichage();
        verifierSucces();
    }
}, 100);
```
- `10` ticks × `100 ms` = `1 seconde`, donc `10 × (getParSec() / 10) = getParSec()`.
- Le `if (parTick > 0)` évite de rafraîchir le DOM et de vérifier les 74 succès inutilement en début de partie quand la production automatique vaut `0`.

---

## 11. Sécurité et tri côté PHP (`login.php`, `index.php`, `classement.php`)
**Fichiers :** `login.php`, `index.php`, `classement.php`

### Les 4 points à savoir expliquer rapidement
1. **Sessions (`session_start()` + `$_SESSION['user']`)** : chaque page vérifie si l'utilisateur est connecté ; sinon `index.php` redirige vers `login.php`, et `save.php` / `classement.php` font `exit`.
2. **Mots de passe (`password_hash` / `password_verify`)** : les mots de passe ne sont jamais stockés en clair dans `data/users.json`, mais hachés avec un sel aléatoire.
3. **Protection XSS (`htmlspecialchars($pseudo)`)** dans `index.php` : échappe les caractères HTML (`<`, `>`, `"`) quand on affiche le pseudo du joueur, pour empêcher l'injection de code JavaScript dans la page.
4. **Tri du classement (`usort` + `array_slice`)** dans `classement.php` : `usort` trie le tableau des joueurs avec une fonction de comparaison `$b['total'] - $a['total']` (ordre décroissant), puis `array_slice($top, 0, 5)` ne garde que les 5 premiers avant de renvoyer le résultat en `json_encode`.
