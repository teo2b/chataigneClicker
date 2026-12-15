"use strict";

// met à jour tous les compteurs, stats et boutons à l'écran
function majAffichage() {
    document.getElementById("compteurChataignes").textContent = formater(game.chataignes);
    document.getElementById("parClic").textContent = formater(getParClic());
    document.getElementById("parSec").textContent = formater(getParSec());

    document.getElementById("statTotal").textContent = formater(game.totalChataignes);
    document.getElementById("statClics").textContent = formater(game.totalClics);
    document.getElementById("statDorees").textContent = game.dorees;
    document.getElementById("statGraines").textContent = formater(game.grainesOr);
    document.getElementById("bonusGraines").textContent = "+" + formater(game.grainesOr * 10) + "%";

    let gainGraines = getGainPrestige();
    document.getElementById("gainGraines").textContent = formater(gainGraines);
    document.getElementById("btnPrestige").disabled = gainGraines < 1;

    afficherBarrePlanetes();

    let nbSucc = nbSuccesDebloques();
    document.getElementById("bonusCreme").textContent = "+" + (nbSucc * 2) + "%";

    let bandeau = document.getElementById("bandeauEffet");
    if (tempsEffet > 0) {
        bandeau.classList.remove("cache");
        document.getElementById("texteEffet").textContent = effetActif === "frenesie" ? "Frénésie x7" : "Clic en folie x10";
        document.getElementById("tempsEffet").textContent = tempsEffet + "s";
    } else {
        bandeau.classList.add("cache");
    }

    document.getElementById("barreCombo").style.width = combo + "%";
    document.getElementById("texteCombo").textContent = comboActif ? "x2 !" : "x1";

    afficherBonus();
    afficherBatiments();

    document.title = formater(game.chataignes) + " châtaignes - Châtaignes Clicker";
}

// met en surbrillance le bouton du menu actif
function majBoutonMenuActif(nom) {
    let ids = ["Foret", "Options", "Stats", "Top", "Heritage"];
    for (let i = 0; i < ids.length; i++) {
        let btn = document.getElementById("btnOuvrir" + ids[i]);
        if (btn) {
            btn.classList.toggle("actif", ids[i] === nom);
        }
    }
}

// ouvre un panneau du menu ou revient à la forêt
function ouvrirPanneau(nom) {
    let panneauCible = document.getElementById("panneau" + nom);
    let dejaOuvert = !panneauCible.classList.contains("cache");

    fermerPanneaux();

    if (!dejaOuvert) {
        document.getElementById("panneauForet").classList.add("cache");
        panneauCible.classList.remove("cache");
        majBoutonMenuActif(nom);
    }
}

// ferme tous les panneaux et réaffiche la forêt
function fermerPanneaux() {
    document.getElementById("panneauOptions").classList.add("cache");
    document.getElementById("panneauStats").classList.add("cache");
    document.getElementById("panneauTop").classList.add("cache");
    document.getElementById("panneauHeritage").classList.add("cache");
    document.getElementById("panneauForet").classList.remove("cache");
    majBoutonMenuActif("Foret");
}
