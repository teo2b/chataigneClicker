"use strict";

let dernierEtatBonus = "";

// vérifie si une amélioration est débloquée
function upgradeDebloque(u) {
    if (u.cible) {
        return (game.batiments[u.cible] || 0) >= u.seuil;
    }
    if (u.seuilClics) {
        return game.totalClics >= u.seuilClics;
    }
    return false;
}

// affiche les améliorations disponibles dans la boutique
function afficherBonus() {
    let dispo = [];
    for (let i = 0; i < listeUpgrades.length; i++) {
        let u = listeUpgrades[i];
        let bonnePlanete = (u.planete === planeteActive || u.planete === "toutes");
        if (bonnePlanete && !aUpgrade(u.id) && upgradeDebloque(u)) {
            dispo.push(u);
        }
    }

    dispo.sort(function (a, b) {
        return a.prix - b.prix;
    });

    let etat = planeteActive + "|";
    for (let i = 0; i < dispo.length; i++) {
        etat += dispo[i].id + ":" + (game.chataignes >= dispo[i].prix) + "|";
    }
    if (etat === dernierEtatBonus) {
        return;
    }
    dernierEtatBonus = etat;

    let zone = document.getElementById("zoneBonus");
    let info = document.getElementById("infoBonus");
    zone.innerHTML = "";

    if (dispo.length === 0) {
        zone.innerHTML = '<span style="font-size:12px;color:#887a6b;">Aucune amélioration disponible</span>';
        return;
    }

    for (let i = 0; i < dispo.length; i++) {
        let u = dispo[i];
        let btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-bonus-carre";
        btn.disabled = game.chataignes < u.prix;
        btn.innerHTML = '<img src="' + u.img + '" alt=""><span>' + u.label + '</span>';

        btn.addEventListener("mouseenter", function () {
            info.classList.remove("cache");
            let classePrix = game.chataignes >= u.prix ? "prix-ok" : "prix-non";
            info.innerHTML =
                "<strong>" + u.nom + "</strong> - " + u.desc +
                ' (<span class="' + classePrix + '">' + formater(u.prix) + "</span>)";
        });

        btn.addEventListener("mouseleave", function () {
            info.classList.add("cache");
        });

        btn.addEventListener("click", function () {
            if (game.chataignes >= u.prix && !aUpgrade(u.id)) {
                game.chataignes -= u.prix;
                game.upgrades.push(u.id);
                info.classList.add("cache");
                majAffichage();
            }
        });

        zone.appendChild(btn);
    }
}

// achète toutes les améliorations accessibles en partant des moins chères
function toutAcheterBonus() {
    let achete = true;
    while (achete) {
        achete = false;
        let meilleur = null;
        for (let i = 0; i < listeUpgrades.length; i++) {
            let u = listeUpgrades[i];
            if (!aUpgrade(u.id) && upgradeDebloque(u) && game.chataignes >= u.prix) {
                if (meilleur === null || u.prix < meilleur.prix) {
                    meilleur = u;
                }
            }
        }
        if (meilleur !== null) {
            game.chataignes -= meilleur.prix;
            game.upgrades.push(meilleur.id);
            achete = true;
        }
    }
    majAffichage();
}
