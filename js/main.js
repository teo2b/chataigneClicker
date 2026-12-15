"use strict";

function cliquer(event) {
    let gain = getParClic();
    game.chataignes += gain;
    game.totalChataignes += gain;
    game.totalClics += 1;

    animerGain(event, gain);
    majAffichage();
    verifierSucces();
}

function triche() {
    let bonus = Math.max(1000, Math.floor(game.chataignes * 0.5) + 100000000000000);
    game.chataignes += bonus;
    game.totalChataignes += bonus;
    majAffichage();
    verifierSucces();
}

function reinitialiser() {
    if (!confirm("Voulez-vous vraiment tout effacer (y compris l'héritage) ?")) {
        return;
    }
    game.chataignes = 0;
    game.totalChataignes = 0;
    game.totalClics = 0;
    game.grainesOr = 0;

    for (let i = 0; i < listeBatiments.length; i++) {
        game.batiments[listeBatiments[i].cle] = 0;
    }
    for (let i = 0; i < listeSucces.length; i++) {
        listeSucces[i].debloque = false;
    }

    majAffichage();
    afficherForet();
    afficherSucces();
    sauvegarder();
}

document.getElementById("btnClicker").addEventListener("click", cliquer);

document.getElementById("btnOuvrirForet").addEventListener("click", fermerPanneaux);
document.getElementById("btnOuvrirOptions").addEventListener("click", function () { ouvrirPanneau("Options"); });
document.getElementById("btnOuvrirStats").addEventListener("click", function () { ouvrirPanneau("Stats"); });
document.getElementById("btnOuvrirTop").addEventListener("click", function () { ouvrirPanneau("Top"); chargerClassement(); });
document.getElementById("btnOuvrirHeritage").addEventListener("click", function () { ouvrirPanneau("Heritage"); });

document.getElementById("btnMode1").addEventListener("click", function () { changerMode(1); });
document.getElementById("btnMode10").addEventListener("click", function () { changerMode(10); });
document.getElementById("btnMode100").addEventListener("click", function () { changerMode(100); });

document.getElementById("btnPrestige").addEventListener("click", fairePrestige);
document.getElementById("btnTriche").addEventListener("click", triche);
document.getElementById("btnReset").addEventListener("click", reinitialiser);
document.getElementById("btnSauvegarder").addEventListener("click", sauvegarder);
document.getElementById("btnMajClassement").addEventListener("click", chargerClassement);

setInterval(function () {
    let parTick = getParSec() / 10;
    if (parTick > 0) {
        game.chataignes += parTick;
        game.totalChataignes += parTick;
        majAffichage();
        verifierSucces();
    }
}, 100);

setInterval(changerNews, 8000);
setInterval(faireTomberPluie, 1400);
setInterval(sauvegarder, 15000);

window.addEventListener("beforeunload", function () {
    fetch("save.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(game),
        keepalive: true
    });
});

majAffichage();
afficherForet();
afficherSucces();
chargerPartie();
chargerClassement();
