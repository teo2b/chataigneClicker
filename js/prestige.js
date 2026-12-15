"use strict";

// calcule le nombre de graines d'or gagnées en prestige
function getGainPrestige() {
    if (game.totalChataignes < 100000) {
        return 0;
    }
    return Math.floor(Math.cbrt(game.totalChataignes / 100000));
}

// réinitialise la partie contre des graines d'or permanentes
function fairePrestige() {
    let gain = getGainPrestige();
    if (gain < 1) {
        return;
    }
    if (!confirm("Lancer une nouvelle saison et gagner " + formater(gain) + " Graine(s) d'Or ? Ta partie repart à zéro mais tu gardes un bonus permanent.")) {
        return;
    }

    game.grainesOr += gain;
    game.chataignes = 0;
    game.totalChataignes = 0;
    game.totalClics = 0;
    game.upgrades = [];

    for (let i = 0; i < listeBatiments.length; i++) {
        game.batiments[listeBatiments[i].cle] = 0;
    }

    verifierSucces();
    majAffichage();
    afficherForet();
    sauvegarder();
}
