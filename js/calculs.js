"use strict";

function aUpgrade(id) {
    return game.upgrades.indexOf(id) !== -1;
}

function getMultBatiment(cle) {
    let m = 1;
    for (let p = 0; p < 3; p++) {
        if (aUpgrade(cle + "_" + p)) {
            m = m * 2;
        }
    }
    return m;
}

function nbSuccesDebloques() {
    let n = 0;
    for (let i = 0; i < listeSucces.length; i++) {
        if (listeSucces[i].debloque) {
            n = n + 1;
        }
    }
    return n;
}

function getTotalBatiments() {
    let total = 0;
    for (let i = 0; i < listeBatiments.length; i++) {
        total += game.batiments[listeBatiments[i].cle] || 0;
    }
    return total;
}

function getMultiplicateurGlobal() {
    let mult = 1 + nbSuccesDebloques() * 0.02 + game.grainesOr * 0.10;
    if (effetActif === "frenesie" && tempsEffet > 0) {
        mult = mult * 7;
    }
    return mult;
}

function getParSec() {
    let total = 0;
    for (let i = 0; i < listeBatiments.length; i++) {
        let b = listeBatiments[i];
        if (b.type === "sec") {
            let nb = game.batiments[b.cle] || 0;
            total += nb * b.gain * getMultBatiment(b.cle);
        }
    }
    return total * getMultiplicateurGlobal();
}

function getParClic() {
    let total = 1;
    for (let i = 0; i < listeBatiments.length; i++) {
        let b = listeBatiments[i];
        if (b.type === "clic") {
            let nb = game.batiments[b.cle] || 0;
            total += nb * b.gain * getMultBatiment(b.cle);
        }
    }

    if (aUpgrade("clic_x2")) total = total * 2;
    if (aUpgrade("clic_x2_b")) total = total * 2;
    if (aUpgrade("clic_x2_c")) total = total * 2;

    let pctSyn = 0;
    if (aUpgrade("syn_1")) pctSyn += 0.01;
    if (aUpgrade("syn_2")) pctSyn += 0.02;
    if (aUpgrade("syn_3")) pctSyn += 0.05;

    let resultat = total * getMultiplicateurGlobal() + getParSec() * pctSyn;

    if (comboActif) {
        resultat = resultat * 2;
    }
    if (effetActif === "clic" && tempsEffet > 0) {
        resultat = resultat * 10;
    }

    return Math.floor(resultat);
}

function calculerPrix(base, mult, nbActuel) {
    if (actionBoutique === "vendre") {
        let qte = Math.min(modeAchat, nbActuel);
        if (qte === 0) {
            return 0;
        }
        let remboursement = 0;
        for (let i = 0; i < qte; i++) {
            remboursement += Math.floor(base * Math.pow(mult, nbActuel - 1 - i) * 0.5);
        }
        return remboursement;
    }

    let total = 0;
    for (let i = 0; i < modeAchat; i++) {
        total += Math.floor(base * Math.pow(mult, nbActuel + i));
    }
    return total;
}

function getGainPrestige() {
    if (game.totalChataignes < 100000) {
        return 0;
    }
    return Math.floor(Math.cbrt(game.totalChataignes / 100000));
}

function getIndexPlaneteMax() {
    let idx = 0;
    for (let i = 0; i < listePlanetes.length; i++) {
        if (game.grainesOr >= listePlanetes[i].graines) {
            idx = i;
        }
    }
    return idx;
}

function getPlaneteActuelle() {
    for (let i = 0; i < listePlanetes.length; i++) {
        if (listePlanetes[i].id === planeteActive) {
            return listePlanetes[i];
        }
    }
    return listePlanetes[0];
}

function formater(n) {
    if (n < 1000000) {
        return Math.floor(n).toLocaleString("fr-FR");
    }
    let unites = ["M", "Md", "B", "Bd", "T", "Td", "Q", "Qd", "Qi", "Sx", "Sp"];
    let val = n;
    let idx = -1;
    while (val >= 1000000 && idx < unites.length - 1) {
        if (idx === -1) {
            val = val / 1000000;
        } else {
            val = val / 1000;
        }
        idx = idx + 1;
    }
    while (val >= 1000 && idx < unites.length - 1) {
        val = val / 1000;
        idx = idx + 1;
    }
    return val.toFixed(2).replace(".", ",") + " " + unites[idx];
}
