"use strict";

// charge la sauvegarde du joueur depuis le serveur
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
            game.dorees = Number(p.dorees) || 0;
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

            if (Array.isArray(p.upgrades)) {
                game.upgrades = p.upgrades;
            } else {
                game.upgrades = [];
                if (p.bonusGant) game.upgrades.push("gants_0");
                if (p.bonusPanier) game.upgrades.push("paniers_0");
                if (p.bonusSanglier) game.upgrades.push("sangliers_0");
                if (p.bonusEcureuil) game.upgrades.push("ecureuils_0");
                if (p.bonusClic) game.upgrades.push("clic_x2");
            }

            verifierSucces();
            afficherSucces();
            afficherForet();
            majAffichage();
        });
}

// envoie la partie actuelle au serveur pour la sauvegarder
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
