"use strict";

// affiche une nouvelle phrase aléatoire dans le bandeau
function changerNews() {
    let choix = [];
    for (let i = 0; i < phrasesNews.length; i++) {
        choix.push(phrasesNews[i]);
    }
    if (game.batiments.sangliers > 0) {
        choix.push("Vos " + game.batiments.sangliers + " sanglier(s) fouillent la forêt à toute vitesse !");
    }
    if (game.batiments.usines > 0) {
        choix.push("Vos usines de crème de marrons tournent 24h/24 !");
    }
    if (game.batiments.machines > 0) {
        choix.push("Vous récoltez des châtaignes qui n'ont pas encore poussé.");
    }

    let index = Math.floor(Math.random() * choix.length);
    document.getElementById("newsTicker").textContent = choix[index];
}
