"use strict";

const canvas = document.getElementById("canvasClairiere");
const ctx = canvas.getContext("2d");

// cache simple pour charger les SVG a la demande
const cacheImgs = {};
// charge et met en cache une image SVG
function getImg(src) {
    if (!cacheImgs[src]) {
        let img = new Image();
        img.src = src;
        cacheImgs[src] = img;
    }
    return cacheImgs[src];
}

// quelles cles se deplacent au sol ou volent dans le ciel
const clesMobilesSol = [
    "sangliers", "ecureuils", "herissons", "renards", "cerfs", "tracteurs", "camions", "trains",
    "roverLunaire", "robotMars", "buggyMars", "trainMars", "alienMars",
    "sousMarinGaz", "leviathan", "licorneCosmos"
];

const clesVolants = [
    "hiboux", "ruches", "moduleLunaire", "satelliteLune", "navetteLune", "stationOrbitale",
    "droneMars", "ballonVenus", "dirigeable", "cerfVolant", "phoenixVenus",
    "sondeGaz", "etoileFilante", "comete", "dragonEtoile", "vaisseauMere"
];

let tempsCanvas = 0;
const mobiles = [];

const nuages = [
    { x: 50, y: 24, t: 68, v: 0.22 },
    { x: 240, y: 48, t: 82, v: 0.16 },
    { x: 430, y: 20, t: 60, v: 0.28 }
];

const etoiles = [];
for (let i = 0; i < 45; i++) {
    etoiles.push({ rx: Math.random(), ry: Math.random() * 0.58, r: 0.9 + Math.random() * 1.6, phase: Math.random() * 6 });
}

const crateres = [
    { rx: 0.18, ry: 0.86, w: 28, h: 9 },
    { rx: 0.48, ry: 0.90, w: 38, h: 11 },
    { rx: 0.78, ry: 0.85, w: 24, h: 8 },
    { rx: 0.33, ry: 0.95, w: 20, h: 6 }
];

// met à jour les entités mobiles affichées sur le canvas
function majEntitesClairiere() {
    mobiles.length = 0;
    let b = game.batiments;

    for (let i = 0; i < listeBatiments.length; i++) {
        let item = listeBatiments[i];
        if (item.planete !== planeteActive) continue;

        let nb = b[item.cle] || 0;
        if (nb <= 0) continue;

        let estSol = clesMobilesSol.indexOf(item.cle) !== -1;
        let estVol = clesVolants.indexOf(item.cle) !== -1;

        if (estSol || estVol) {
            let max = Math.min(nb, 4);
            for (let j = 0; j < max; j++) {
                mobiles.push({
                    img: item.img,
                    vol: estVol,
                    x: 40 + Math.random() * Math.max(200, canvas.width - 80),
                    yRatio: estVol ? (0.14 + Math.random() * 0.32) : (0.76 + Math.random() * 0.16),
                    dir: Math.random() < 0.5 ? 1 : -1,
                    v: estVol ? (0.8 + Math.random() * 0.9) : (0.7 + Math.random() * 0.7),
                    phase: Math.random() * 6
                });
            }
        }
    }
}

// rafraîchit les entités de la clairière
function afficherForet() {
    majEntitesClairiere();
}

// dessine le ciel, le sol et le décor de la planète
function dessinerDecor() {
    let p = getPlaneteActuelle();
    let solY = canvas.height - 100;

    // ciel
    let grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, p.ciel1);
    grad.addColorStop(1, p.ciel2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // details specifiques dans le ciel selon la planete
    if (p.id === "nebuleuse") {
        let halo = ctx.createRadialGradient(canvas.width * 0.35, 95, 10, canvas.width * 0.35, 95, 140);
        halo.addColorStop(0, "rgba(180, 90, 255, 0.35)");
        halo.addColorStop(1, "rgba(180, 90, 255, 0)");
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, canvas.width, solY);
    }

    if (p.id === "jupiter") {
        ctx.fillStyle = "rgba(255, 210, 170, 0.12)";
        ctx.fillRect(0, 40, canvas.width, 24);
        ctx.fillRect(0, 95, canvas.width, 32);
        ctx.fillStyle = "rgba(190, 70, 40, 0.35)";
        ctx.beginPath();
        ctx.ellipse(canvas.width * 0.78, 80, 46, 20, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    if (p.espace) {
        for (let i = 0; i < etoiles.length; i++) {
            let e = etoiles[i];
            let alpha = 0.4 + 0.6 * Math.abs(Math.sin(tempsCanvas * 1.5 + e.phase));
            ctx.fillStyle = "rgba(255, 255, 255, " + alpha.toFixed(2) + ")";
            ctx.beginPath();
            ctx.arc(e.rx * canvas.width, e.ry * canvas.height, e.r, 0, Math.PI * 2);
            ctx.fill();
        }
        // sur la Lune on voit la Terre au loin dans le ciel
        if (p.id === "lune") {
            ctx.beginPath();
            ctx.arc(canvas.width - 75, 58, 22, 0, Math.PI * 2);
            ctx.fillStyle = "#3a86d6";
            ctx.fill();
            ctx.fillStyle = "#4f9a44";
            ctx.beginPath();
            ctx.arc(canvas.width - 80, 54, 8, 0, Math.PI * 2);
            ctx.arc(canvas.width - 68, 63, 6, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.drawImage(getImg("images/lune.svg"), canvas.width - 90, 20, 54, 54);
        }
    } else {
        ctx.drawImage(getImg("images/soleil.svg"), canvas.width - 90, 18, 58, 58);
        ctx.save();
        ctx.globalAlpha = p.id === "venus" ? 0.55 : 0.8;
        for (let i = 0; i < nuages.length; i++) {
            let n = nuages[i];
            n.x += n.v;
            if (n.x > canvas.width + 20) n.x = -n.t;
            ctx.drawImage(getImg("images/nuage.svg"), n.x, n.y, n.t, n.t);
        }
        ctx.restore();
    }

    // collines de fond
    ctx.fillStyle = p.colline;
    ctx.beginPath();
    ctx.ellipse(canvas.width * 0.25, solY + 14, canvas.width * 0.42, 56, 0, Math.PI, 0);
    ctx.ellipse(canvas.width * 0.78, solY + 16, canvas.width * 0.45, 50, 0, Math.PI, 0);
    ctx.fill();

    // sol principal
    ctx.fillStyle = p.sol;
    ctx.fillRect(0, solY, canvas.width, 100);

    // chemin ou crateres au sol
    if (p.id === "lune" || p.id === "mars") {
        ctx.fillStyle = p.chemin;
        for (let i = 0; i < crateres.length; i++) {
            let c = crateres[i];
            ctx.beginPath();
            ctx.ellipse(c.rx * canvas.width, c.ry * canvas.height, c.w, c.h, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    } else {
        ctx.fillStyle = p.chemin;
        ctx.fillRect(0, canvas.height - 26, canvas.width, 26);
    }
}

// dessine une ombre ovale au sol
function dessinerOmbre(x, y, rx) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
    ctx.beginPath();
    ctx.ellipse(x, y, rx, 6, 0, 0, Math.PI * 2);
    ctx.fill();
}

// dessine les bâtiments fixes de la planète
function dessinerDecorsFixes() {
    let solY = canvas.height - 100;
    let b = game.batiments;
    let fixes = [];

    // sur Terre on met toujours 2 arbres de base
    if (planeteActive === "terre") {
        fixes.push({ img: "images/arbre.svg", taille: 96, moulin: false });
        fixes.push({ img: "images/arbre.svg", taille: 96, moulin: false });
    }

    for (let i = 0; i < listeBatiments.length; i++) {
        let item = listeBatiments[i];
        if (item.planete !== planeteActive || item.type === "clic") continue;
        if (clesMobilesSol.indexOf(item.cle) !== -1 || clesVolants.indexOf(item.cle) !== -1) continue;

        let nb = b[item.cle] || 0;
        if (nb > 0) {
            let max = item.cle === "vergers" ? Math.min(nb, 4) : Math.min(nb, 2);
            for (let j = 0; j < max; j++) {
                fixes.push({
                    img: item.cle === "moulins" ? "images/moulin.svg" : item.img,
                    taille: item.cle === "vergers" ? 96 : 64,
                    moulin: item.cle === "moulins"
                });
            }
        }
    }

    if (fixes.length === 0) return;

    let marge = 48;
    let espace = (canvas.width - marge * 2) / Math.max(1, fixes.length - 1);

    for (let i = 0; i < fixes.length; i++) {
        let f = fixes[i];
        let x = fixes.length === 1 ? canvas.width / 2 : marge + i * espace;
        let y = solY + 8;

        dessinerOmbre(x, y + 2, f.taille * 0.32);
        ctx.drawImage(getImg(f.img), x - f.taille / 2, y - f.taille + 6, f.taille, f.taille);

        if (f.moulin) {
            ctx.save();
            ctx.translate(x, y - 36);
            ctx.rotate(tempsCanvas * 1.8);
            ctx.strokeStyle = "#3b2314";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(-22, 0); ctx.lineTo(22, 0);
            ctx.moveTo(0, -22); ctx.lineTo(0, 22);
            ctx.stroke();
            ctx.restore();
        }
    }
}

// déplace et dessine les entités mobiles (sol et ciel)
function dessinerMobiles() {
    for (let i = 0; i < mobiles.length; i++) {
        let m = mobiles[i];
        m.x += m.dir * m.v;

        if (m.x < 24) m.dir = 1;
        if (m.x > canvas.width - 24) m.dir = -1;

        let baseY = m.yRatio * canvas.height;
        let offsetY = m.vol
            ? Math.sin(tempsCanvas * 2.5 + m.phase) * 7
            : -Math.abs(Math.sin(tempsCanvas * 6 + m.phase)) * 4;

        let taille = m.vol ? 40 : 42;

        if (!m.vol) {
            dessinerOmbre(m.x, baseY + taille * 0.38, 15);
        }

        ctx.save();
        ctx.translate(m.x, baseY + offsetY);
        if (m.dir > 0) ctx.scale(-1, 1);
        ctx.drawImage(getImg(m.img), -taille / 2, -taille / 2, taille, taille);
        ctx.restore();
    }
}

// boucle d'animation principale du canvas
function boucleClairiere() {
    if (canvas.clientWidth > 0 && (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight)) {
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
    }

    tempsCanvas += 0.02;

    if (canvas.width > 0 && canvas.height > 0) {
        dessinerDecor();
        dessinerDecorsFixes();
        dessinerMobiles();
    }

    requestAnimationFrame(boucleClairiere);
}

requestAnimationFrame(boucleClairiere);
