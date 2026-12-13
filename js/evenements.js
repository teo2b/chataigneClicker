"use strict";

let doreeTimer = null;

function montrerNotif(titre, texte) {
    let zone = document.getElementById("zoneNotifs");

    let carte = document.createElement("div");
    carte.className = "notif-carte";
    carte.innerHTML =
        '<img src="' + IMG_CHATAIGNE + '" alt="">' +
        '<div><small>' + titre + '</small><strong>' + texte + '</strong></div>';

    let btnFermer = document.createElement("button");
    btnFermer.type = "button";
    btnFermer.className = "notif-close";
    btnFermer.textContent = "x";
    btnFermer.addEventListener("click", function () {
        carte.remove();
    });

    carte.appendChild(btnFermer);
    zone.appendChild(carte);

    while (zone.children.length > 4) {
        zone.removeChild(zone.firstChild);
    }

    setTimeout(function () {
        if (carte.parentNode) {
            carte.remove();
        }
    }, 4500);
}

function afficherSucces() {
    let bloc = document.getElementById("listeSucces");
    bloc.innerHTML = "";

    for (let i = 0; i < listeSucces.length; i++) {
        let s = listeSucces[i];
        let div = document.createElement("div");
        div.className = s.debloque ? "succes-item debloque" : "succes-item";

        let titre = document.createElement("strong");
        titre.textContent = s.nom;

        let desc = document.createElement("div");
        desc.textContent = s.desc;

        div.appendChild(titre);
        div.appendChild(desc);
        bloc.appendChild(div);
    }

    document.getElementById("compteurSucces").textContent = nbSuccesDebloques() + "/" + listeSucces.length;
}

function verifierSucces(afficherNotif) {
    let changement = false;
    for (let i = 0; i < listeSucces.length; i++) {
        if (!listeSucces[i].debloque && listeSucces[i].test()) {
            listeSucces[i].debloque = true;
            changement = true;
            if (afficherNotif) {
                montrerNotif("Trophée débloqué", listeSucces[i].nom);
            }
        }
    }

    if (changement) {
        afficherSucces();
        majAffichage();
    }
}

function afficherForet() {
    if (typeof majEntitesClairiere === "function") {
        majEntitesClairiere();
    }
}

function changerNews() {
    let choix = [];
    for (let i = 0; i < phrasesNews.length; i++) {
        choix.push(phrasesNews[i]);
    }
    if (game.batiments.sangliers > 0) {
        choix.push("Vos " + game.batiments.sangliers + " sanglier(s) fouillent la forêt à toute vitesse !");
    }
    if (game.batiments.usines > 0) {
        choix.push("Vos usines de crème de marrons tournent 24h/24 !");
    }
    if (game.batiments.fusees > 0) {
        choix.push("Des châtaignes ont été repérées en orbite !");
    }
    if (game.batiments.machines > 0) {
        choix.push("Vous récoltez des châtaignes qui n'ont pas encore poussé.");
    }

    let index = Math.floor(Math.random() * choix.length);
    document.getElementById("newsTicker").textContent = choix[index];
}

function animerGain(event, montant) {
    let zone = document.getElementById("zoneClic");
    let rect = zone.getBoundingClientRect();
    let x = rect.width / 2;
    let y = rect.height / 2;

    if (event && event.clientX && event.clientY) {
        x = event.clientX - rect.left;
        y = event.clientY - rect.top;
    }

    let span = document.createElement("span");
    span.textContent = "+" + formater(montant);
    span.className = "gain-flottant";
    span.style.left = x + "px";
    span.style.top = y + "px";
    zone.appendChild(span);

    let etape = 0;
    let anim = setInterval(function () {
        etape = etape + 1;
        span.style.top = (y - etape * 3) + "px";
        span.style.opacity = String(1 - etape / 18);
        if (etape >= 18) {
            clearInterval(anim);
            span.remove();
        }
    }, 25);

    for (let i = 0; i < 2; i++) {
        let img = document.createElement("img");
        img.src = getPlaneteActuelle().imgChataigne;
        img.className = "mini-particule";
        img.style.left = x + "px";
        img.style.top = y + "px";
        zone.appendChild(img);

        let dx = (Math.random() - 0.5) * 6;
        let dy = -3 - Math.random() * 3;
        let px = x;
        let py = y;
        let t = 0;

        let animPart = setInterval(function () {
            t = t + 1;
            px = px + dx;
            py = py + dy;
            dy = dy + 0.4;
            img.style.left = px + "px";
            img.style.top = py + "px";
            img.style.opacity = String(1 - t / 20);
            if (t >= 20) {
                clearInterval(animPart);
                img.remove();
            }
        }, 25);
    }
}

function faireApparaitreDoree() {
    let btn = document.getElementById("chataigneDoree");
    let maxX = window.innerWidth - 90;
    let maxY = window.innerHeight - 90;

    btn.style.left = Math.floor(20 + Math.random() * maxX) + "px";
    btn.style.top = Math.floor(70 + Math.random() * (maxY - 70)) + "px";
    btn.classList.remove("cache");

    if (doreeTimer !== null) {
        clearTimeout(doreeTimer);
    }
    doreeTimer = setTimeout(function () {
        btn.classList.add("cache");
    }, 8000);
}

function cliquerDoree() {
    document.getElementById("chataigneDoree").classList.add("cache");
    game.dorees += 1;

    let hasard = Math.floor(Math.random() * 3);
    if (hasard === 0) {
        effetActif = "frenesie";
        tempsEffet = 15;
        montrerNotif("Châtaigne dorée", "Frénésie x7 pendant 15s");
    } else if (hasard === 1) {
        effetActif = "clic";
        tempsEffet = 10;
        montrerNotif("Châtaigne dorée", "Clic en folie x10 pendant 10s");
    } else {
        let bonus = Math.floor(game.chataignes * 0.25 + getParSec() * 30) + 150;
        game.chataignes += bonus;
        game.totalChataignes += bonus;
        montrerNotif("Châtaigne dorée", "Chance : +" + formater(bonus) + " châtaignes");
    }

    majAffichage();
    verifierSucces(true);
}

// pluie de chataignes et de feuilles sur le panneau gauche
function faireTomberPluie() {
    let conteneur = document.getElementById("pluieChataignes");
    let img = document.createElement("img");
    let imgPlanete = getPlaneteActuelle().imgChataigne;
    img.src = (planeteActive === "terre" && Math.random() >= 0.6) ? IMG_FEUILLE : imgPlanete;
    img.className = "chute-item";

    let x = Math.random() * (conteneur.offsetWidth - 30);
    let y = -35;
    let angle = Math.random() * 360;
    let vitesse = 1.2 + Math.random() * 1.5;

    img.style.left = x + "px";
    img.style.top = y + "px";
    conteneur.appendChild(img);

    let chute = setInterval(function () {
        y = y + vitesse;
        angle = angle + 1.5;
        img.style.top = y + "px";
        img.style.transform = "rotate(" + angle + "deg)";

        if (y > conteneur.offsetHeight + 40) {
            clearInterval(chute);
            img.remove();
        }
    }, 30);
}
