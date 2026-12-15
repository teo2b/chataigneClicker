"use strict";

function getTotalBatiments() {
    let total = 0;
    for (let i = 0; i < listeBatiments.length; i++) {
        total += game.batiments[listeBatiments[i].cle] || 0;
    }
    return total;
}

function getMultiplicateurGlobal() {
    return 1 + nbSuccesDebloques() * 0.02 + game.grainesOr * 0.10;
}

function getParSec() {
    let total = 0;
    for (let i = 0; i < listeBatiments.length; i++) {
        let b = listeBatiments[i];
        if (b.type === "sec") {
            let nb = game.batiments[b.cle] || 0;
            total += nb * b.gain;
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
            total += nb * b.gain;
        }
    }
    return Math.floor(total * getMultiplicateurGlobal());
}

function calculerPrix(base, mult, nbActuel) {
    let total = 0;
    for (let i = 0; i < modeAchat; i++) {
        total += Math.floor(base * Math.pow(mult, nbActuel + i));
    }
    return total;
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
