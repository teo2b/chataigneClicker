"use strict";

let dernierEtatBonus = "";
let dernierEtatBatiments = "";

function upgradeDebloque(u) {
    if (u.cible) {
        return (game.batiments[u.cible] || 0) >= u.seuil;
    }
    if (u.seuilClics) {
        return game.totalClics >= u.seuilClics;
    }
    return false;
}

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

function afficherBatiments() {
    let batPlanete = [];
    for (let i = 0; i < listeBatiments.length; i++) {
        if (listeBatiments[i].planete === planeteActive) {
            batPlanete.push(listeBatiments[i]);
        }
    }

    let imgMonnaie = getPlaneteActuelle().imgChataigne;
    let etat = planeteActive + ":" + actionBoutique + ":" + modeAchat + "|";
    for (let i = 0; i < batPlanete.length; i++) {
        let b = batPlanete[i];
        let nb = game.batiments[b.cle] || 0;
        let debloque = (i < 2) || (nb > 0) || (game.totalChataignes >= b.base * 0.5);
        let prix = calculerPrix(b.base, b.mult, nb);
        etat += debloque + ":" + nb + ":" + (game.chataignes >= prix) + ":" + getMultBatiment(b.cle) + "|";
    }
    if (etat === dernierEtatBatiments) {
        return;
    }
    dernierEtatBatiments = etat;

    let zone = document.getElementById("listeBatiments");
    zone.innerHTML = "";
    let nbCachesAffiches = 0;

    for (let i = 0; i < batPlanete.length; i++) {
        let b = batPlanete[i];
        let nb = game.batiments[b.cle] || 0;
        let debloque = (i < 2) || (nb > 0) || (game.totalChataignes >= b.base * 0.5);

        if (!debloque) {
            if (nbCachesAffiches >= 2) {
                continue;
            }
            nbCachesAffiches = nbCachesAffiches + 1;

            let btnCache = document.createElement("button");
            btnCache.type = "button";
            btnCache.disabled = true;
            btnCache.className = "btn-achat batiment-cache";
            btnCache.innerHTML =
                '<div class="achat-gauche">' +
                    '<div class="achat-vignette silhouette"><img src="' + b.img + '" alt=""></div>' +
                    '<div>' +
                        '<div class="achat-nom">???</div>' +
                        '<div class="achat-prix-ligne">' +
                            '<img src="' + imgMonnaie + '" class="mini-chataigne" alt="">' +
                            '<span class="prix-non">' + formater(b.base) + '</span>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<span class="achat-nb">0</span>';
            zone.appendChild(btnCache);
            continue;
        }

        let prix = calculerPrix(b.base, b.mult, nb);
        let gainUnite = b.gain * getMultBatiment(b.cle);
        let uniteTxt = b.type === "clic" ? "/ clic" : "/ sec";

        let btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-achat";

        let textePrix = "";
        let classePrix = "prix-ok";

        if (actionBoutique === "vendre") {
            btn.disabled = nb === 0;
            textePrix = "+" + formater(prix);
            classePrix = nb > 0 ? "prix-ok" : "prix-non";
        } else {
            btn.disabled = game.chataignes < prix;
            textePrix = formater(prix);
            classePrix = game.chataignes >= prix ? "prix-ok" : "prix-non";
        }

        btn.innerHTML =
            '<div class="achat-gauche">' +
                '<div class="achat-vignette"><img src="' + b.img + '" alt=""></div>' +
                '<div>' +
                    '<div class="achat-nom">' + b.nom + '</div>' +
                    '<div class="achat-desc">+' + formater(gainUnite) + ' ' + uniteTxt + '</div>' +
                    '<div class="achat-prix-ligne">' +
                        '<img src="' + imgMonnaie + '" class="mini-chataigne" alt="">' +
                        '<span class="' + classePrix + '">' + textePrix + '</span>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            '<span class="achat-nb">' + nb + '</span>';

        btn.addEventListener("click", function () {
            gererBatiment(b.cle, prix);
        });

        zone.appendChild(btn);
    }
}

function gererBatiment(cle, prix) {
    if (actionBoutique === "vendre") {
        let qte = Math.min(modeAchat, game.batiments[cle] || 0);
        if (qte > 0) {
            game.batiments[cle] -= qte;
            game.chataignes += prix;
            majAffichage();
            afficherForet();
        }
    } else {
        if (game.chataignes >= prix) {
            game.chataignes -= prix;
            game.batiments[cle] = (game.batiments[cle] || 0) + modeAchat;
            majAffichage();
            afficherForet();
            verifierSucces(true);
        }
    }
}

function changerAction(act) {
    actionBoutique = act;
    document.getElementById("btnActionAcheter").classList.toggle("actif", act === "acheter");
    document.getElementById("btnActionVendre").classList.toggle("actif", act === "vendre");
    majAffichage();
}

function changerMode(qte) {
    modeAchat = qte;
    document.getElementById("btnMode1").classList.toggle("actif", qte === 1);
    document.getElementById("btnMode10").classList.toggle("actif", qte === 10);
    document.getElementById("btnMode100").classList.toggle("actif", qte === 100);
    majAffichage();
}
