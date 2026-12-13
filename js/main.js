"use strict";

let dernierEtatPlanetes = "";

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

    // barre carree des planetes (cliquable pour voyager entre les planetes debloquees)
    let idxMax = getIndexPlaneteMax();
    let voitProchaine = game.totalChataignes >= 10000 || game.grainesOr >= 1;
    let etatPlanetes = planeteActive + ":" + idxMax + ":" + voitProchaine;

    if (etatPlanetes !== dernierEtatPlanetes) {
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

function majBoutonMenuActif(nom) {
    let ids = ["Foret", "Options", "Stats", "Top", "Heritage"];
    for (let i = 0; i < ids.length; i++) {
        let btn = document.getElementById("btnOuvrir" + ids[i]);
        if (btn) {
            btn.classList.toggle("actif", ids[i] === nom);
        }
    }
}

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

function fermerPanneaux() {
    document.getElementById("panneauOptions").classList.add("cache");
    document.getElementById("panneauStats").classList.add("cache");
    document.getElementById("panneauTop").classList.add("cache");
    document.getElementById("panneauHeritage").classList.add("cache");
    document.getElementById("panneauForet").classList.remove("cache");
    majBoutonMenuActif("Foret");
}

function cliquer(event) {
    combo = combo + 8;
    if (combo >= 100) {
        combo = 100;
        comboActif = true;
    }

    let gain = getParClic();
    game.chataignes += gain;
    game.totalChataignes += gain;
    game.totalClics += 1;

    animerGain(event, gain);
    majAffichage();
    verifierSucces(true);
}

function fairePrestige() {
    let gain = getGainPrestige();
    if (gain < 1) {
        return;
    }
    if (!confirm("Lancer une nouvelle saison et gagner " + formater(gain) + " Graine(s) d'Or ? Ta partie repart à zéro mais tu gardes un bonus permanent.")) {
        return;
    }

    game.grainesOr += gain;
    game.chataignes = 0;
    game.totalChataignes = 0;
    game.totalClics = 0;
    game.upgrades = [];

    for (let i = 0; i < listeBatiments.length; i++) {
        game.batiments[listeBatiments[i].cle] = 0;
    }

    montrerNotif("Nouvelle saison", "Tu as maintenant " + formater(game.grainesOr) + " Graine(s) d'Or !");
    verifierSucces(true);
    majAffichage();
    afficherForet();
    sauvegarder();
}

function triche() {
    let bonus = Math.max(1000, Math.floor(game.chataignes * 0.5) + 100000000000000);
    game.chataignes += bonus;
    game.totalChataignes += bonus;
    majAffichage();
    verifierSucces(true);
}

function reinitialiser() {
    if (!confirm("Voulez-vous vraiment tout effacer (y compris l'héritage) ?")) {
        return;
    }
    game.chataignes = 0;
    game.totalChataignes = 0;
    game.totalClics = 0;
    game.dorees = 0;
    game.grainesOr = 0;
    game.upgrades = [];

    for (let i = 0; i < listeBatiments.length; i++) {
        game.batiments[listeBatiments[i].cle] = 0;
    }
    for (let i = 0; i < listeSucces.length; i++) {
        listeSucces[i].debloque = false;
    }

    majAffichage();
    afficherForet();
    afficherSucces();
    sauvegarder();
}

// evenements des boutons
document.getElementById("btnClicker").addEventListener("click", cliquer);
document.getElementById("chataigneDoree").addEventListener("click", cliquerDoree);

document.getElementById("btnOuvrirForet").addEventListener("click", fermerPanneaux);
document.getElementById("btnOuvrirOptions").addEventListener("click", function () { ouvrirPanneau("Options"); });
document.getElementById("btnOuvrirStats").addEventListener("click", function () { ouvrirPanneau("Stats"); });
document.getElementById("btnOuvrirTop").addEventListener("click", function () { ouvrirPanneau("Top"); chargerClassement(); });
document.getElementById("btnOuvrirHeritage").addEventListener("click", function () { ouvrirPanneau("Heritage"); });

document.getElementById("btnActionAcheter").addEventListener("click", function () { changerAction("acheter"); });
document.getElementById("btnActionVendre").addEventListener("click", function () { changerAction("vendre"); });
document.getElementById("btnMode1").addEventListener("click", function () { changerMode(1); });
document.getElementById("btnMode10").addEventListener("click", function () { changerMode(10); });
document.getElementById("btnMode100").addEventListener("click", function () { changerMode(100); });
document.getElementById("btnToutAcheterBonus").addEventListener("click", toutAcheterBonus);

document.getElementById("btnPrestige").addEventListener("click", fairePrestige);
document.getElementById("btnTriche").addEventListener("click", triche);
document.getElementById("btnReset").addEventListener("click", reinitialiser);
document.getElementById("btnSauvegarder").addEventListener("click", sauvegarder);
document.getElementById("btnMajClassement").addEventListener("click", chargerClassement);

// boucles du jeu
setInterval(function () {
    let parTick = getParSec() / 10;
    if (parTick > 0) {
        game.chataignes += parTick;
        game.totalChataignes += parTick;
        majAffichage();
        verifierSucces(true);
    }
}, 100);

setInterval(function () {
    if (tempsEffet > 0) {
        tempsEffet = tempsEffet - 1;
        if (tempsEffet === 0) {
            effetActif = "";
        }
        majAffichage();
    }
}, 1000);

setInterval(function () {
    if (combo > 0) {
        combo = combo - 4;
        if (combo <= 0) {
            combo = 0;
            comboActif = false;
        }
        majAffichage();
    }
}, 200);

setInterval(changerNews, 8000);
setInterval(faireApparaitreDoree, 35000);
setInterval(faireTomberPluie, 1400);
setInterval(sauvegarder, 15000);

window.addEventListener("beforeunload", function () {
    fetch("save.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(game),
        keepalive: true
    });
});

majAffichage();
afficherForet();
afficherSucces();
chargerPartie();
chargerClassement();
