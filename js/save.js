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

            verifierSucces(false);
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

function chargerClassement() {
    fetch("classement.php")
        .then(function (res) {
            return res.json();
        })
        .then(function (top) {
            let liste = document.getElementById("listeClassement");
            liste.innerHTML = "";

            if (!top || top.length === 0) {
                liste.textContent = "Aucun joueur pour le moment.";
                return;
            }

            for (let i = 0; i < top.length; i++) {
                let joueur = top[i];
                let div = document.createElement("div");
                div.className = "classement-ligne";

                let gauche = document.createElement("span");
                gauche.textContent = (i + 1) + ". " + joueur.pseudo;

                let droite = document.createElement("strong");
                droite.textContent = formater(joueur.total) + " châtaignes";

                div.appendChild(gauche);
                div.appendChild(droite);
                liste.appendChild(div);
            }
        });
}
