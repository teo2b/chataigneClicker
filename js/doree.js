"use strict";

let doreeTimer = null;

// fait apparaître une châtaigne dorée à un endroit aléatoire
function faireApparaitreDoree() {
    let btn = document.getElementById("chataigneDoree");
    let maxX = window.innerWidth - 90;
    let maxY = window.innerHeight - 90;

    btn.style.left = Math.floor(20 + Math.random() * maxX) + "px";
    btn.style.top = Math.floor(70 + Math.random() * (maxY - 70)) + "px";
    btn.classList.remove("cache");

    if (doreeTimer !== null) {
        clearTimeout(doreeTimer);
    }
    doreeTimer = setTimeout(function () {
        btn.classList.add("cache");
    }, 8000);
}

// applique un bonus aléatoire au clic sur la châtaigne dorée
function cliquerDoree() {
    document.getElementById("chataigneDoree").classList.add("cache");
    game.dorees += 1;

    let hasard = Math.floor(Math.random() * 3);
    if (hasard === 0) {
        effetActif = "frenesie";
        tempsEffet = 15;
    } else if (hasard === 1) {
        effetActif = "clic";
        tempsEffet = 10;
    } else {
        let bonus = Math.floor(game.chataignes * 0.25 + getParSec() * 30) + 150;
        game.chataignes += bonus;
        game.totalChataignes += bonus;
    }

    majAffichage();
    verifierSucces();
}
