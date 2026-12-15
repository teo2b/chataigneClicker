"use strict";

let dernierEtatBatiments = "";

// affiche la liste des bâtiments de la planète active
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

// achète ou vend un bâtiment selon le mode actif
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
            verifierSucces();
        }
    }
}

// bascule la boutique entre acheter et vendre
function changerAction(act) {
    actionBoutique = act;
    document.getElementById("btnActionAcheter").classList.toggle("actif", act === "acheter");
    document.getElementById("btnActionVendre").classList.toggle("actif", act === "vendre");
    majAffichage();
}

// change la quantité d'achat/vente (x1, x10, x100)
function changerMode(qte) {
    modeAchat = qte;
    document.getElementById("btnMode1").classList.toggle("actif", qte === 1);
    document.getElementById("btnMode10").classList.toggle("actif", qte === 10);
    document.getElementById("btnMode100").classList.toggle("actif", qte === 100);
    majAffichage();
}
