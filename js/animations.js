"use strict";

// affiche le texte "+gain" et des particules au clic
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
