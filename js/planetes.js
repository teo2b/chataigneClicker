"use strict";

let dernierEtatPlanetes = "";

// renvoie l'index de la dernière planète débloquée
function getIndexPlaneteMax() {
    let idx = 0;
    for (let i = 0; i < listePlanetes.length; i++) {
        if (game.grainesOr >= listePlanetes[i].graines) {
            idx = i;
        }
    }
    return idx;
}

// renvoie les infos de la planète active
function getPlaneteActuelle() {
    for (let i = 0; i < listePlanetes.length; i++) {
        if (listePlanetes[i].id === planeteActive) {
            return listePlanetes[i];
        }
    }
    return listePlanetes[0];
}

// affiche la barre des planètes débloquées et la prochaine
function afficherBarrePlanetes() {
    let idxMax = getIndexPlaneteMax();
    let voitProchaine = game.totalChataignes >= 10000 || game.grainesOr >= 1;
    let etatPlanetes = planeteActive + ":" + idxMax + ":" + voitProchaine;

    if (etatPlanetes === dernierEtatPlanetes) {
        return;
    }
    dernierEtatPlanetes = etatPlanetes;

    let barre = document.getElementById("barrePlanetes");
    barre.innerHTML = "";

    for (let i = 0; i < listePlanetes.length; i++) {
        let p = listePlanetes[i];
        let caseDiv = document.createElement("div");

        if (p.id === planeteActive) {
            caseDiv.className = "planete-case actuelle";
            caseDiv.textContent = p.nom;
        } else if (i <= idxMax) {
            caseDiv.className = "planete-case debloquee";
            caseDiv.textContent = p.nom;
            caseDiv.addEventListener("click", function () {
                changerPlanete(p.id);
            });
        } else if (i === idxMax + 1 && voitProchaine) {
            caseDiv.className = "planete-case";
            caseDiv.textContent = p.nom + " (" + formater(p.graines) + " Graines)";
        } else {
            caseDiv.className = "planete-case";
            caseDiv.textContent = "\u00A0";
        }

        barre.appendChild(caseDiv);
    }
}

// change la planète active et met à jour l'interface
function changerPlanete(id) {
    planeteActive = id;
    dernierEtatPlanetes = "";
    dernierEtatBatiments = "";
    dernierEtatBonus = "";

    let p = getPlaneteActuelle();
    document.getElementById("imgChataignePrincipale").src = p.imgChataigne;
    document.getElementById("nomMonnaie").textContent = p.nomChataigne;
    document.getElementById("titreBoutique").textContent = "Boutique - " + p.nom;

    afficherForet();
    majAffichage();
}
