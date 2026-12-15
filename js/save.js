"use strict";

function chargerPartie() {
    fetch("save.php")
        .then(function (res) {
            return res.json();
        })
        .then(function (p) {
            if (!p) {
                return;
            }
            game.chataignes = Number(p.chataignes) || 0;
            game.totalChataignes = Number(p.totalChataignes) || 0;
            game.totalClics = Number(p.totalClics) || 0;
            game.grainesOr = Number(p.grainesOr) || 0;

            for (let i = 0; i < listeBatiments.length; i++) {
                let cle = listeBatiments[i].cle;
                if (p.batiments && p.batiments[cle] !== undefined) {
                    game.batiments[cle] = Number(p.batiments[cle]) || 0;
                } else if (p[cle] !== undefined) {
                    game.batiments[cle] = Number(p[cle]) || 0;
                } else {
                    game.batiments[cle] = 0;
                }
            }

            verifierSucces();
            afficherSucces();
            afficherForet();
            majAffichage();
        });
}

function sauvegarder() {
    let statut = document.getElementById("etatSauvegarde");
    statut.textContent = "Sauvegarde...";

    fetch("save.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(game)
    })
        .then(function (res) {
            if (res.ok) {
                statut.textContent = "Sauvegardé";
                chargerClassement();
                setTimeout(function () {
                    if (statut.textContent === "Sauvegardé") {
                        statut.textContent = "";
                    }
                }, 2000);
            } else {
                statut.textContent = "Erreur";
            }
        });
}
