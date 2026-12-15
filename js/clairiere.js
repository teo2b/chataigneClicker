"use strict";

const canvas = document.getElementById("canvasClairiere");
const ctx = canvas.getContext("2d");

const cacheImgs = {};
function getImg(src) {
    if (!cacheImgs[src]) {
        let img = new Image();
        img.src = src;
        cacheImgs[src] = img;
    }
    return cacheImgs[src];
}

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

const mobiles = [];

const nuages = [
    { x: 60, y: 26, t: 68 },
    { x: 240, y: 46, t: 80 },
    { x: 420, y: 22, t: 60 }
];

const etoiles = [];
for (let i = 0; i < 35; i++) {
    etoiles.push({ rx: Math.random(), ry: Math.random() * 0.55, r: 1.5 });
}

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
                    yRatio: estVol ? (0.16 + Math.random() * 0.30) : (0.78 + Math.random() * 0.14),
                    dir: Math.random() < 0.5 ? 1 : -1,
                    v: 0.8 + Math.random() * 0.6
                });
            }
        }
    }
}

function afficherForet() {
    majEntitesClairiere();
}

function dessinerDecor() {
    let p = getPlaneteActuelle();
    let solY = canvas.height - 100;

    ctx.fillStyle = p.ciel1;
    ctx.fillRect(0, 0, canvas.width, solY);

    if (p.espace) {
        ctx.fillStyle = "#ffffff";
        for (let i = 0; i < etoiles.length; i++) {
            let e = etoiles[i];
            ctx.beginPath();
            ctx.arc(e.rx * canvas.width, e.ry * canvas.height, e.r, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.drawImage(getImg("images/lune.svg"), canvas.width - 90, 20, 54, 54);
    } else {
        ctx.drawImage(getImg("images/soleil.svg"), canvas.width - 90, 18, 58, 58);
        for (let i = 0; i < nuages.length; i++) {
            let n = nuages[i];
            ctx.drawImage(getImg("images/nuage.svg"), n.x, n.y, n.t, n.t);
        }
    }

    ctx.fillStyle = p.sol;
    ctx.fillRect(0, solY, canvas.width, 100);

    ctx.fillStyle = p.chemin;
    ctx.fillRect(0, canvas.height - 26, canvas.width, 26);
}

function dessinerDecorsFixes() {
    let solY = canvas.height - 100;
    let b = game.batiments;
    let fixes = [];

    if (planeteActive === "terre") {
        fixes.push({ img: "images/arbre.svg", taille: 96 });
        fixes.push({ img: "images/arbre.svg", taille: 96 });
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
                    taille: item.cle === "vergers" ? 96 : 64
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
        ctx.drawImage(getImg(f.img), x - f.taille / 2, y - f.taille + 6, f.taille, f.taille);
    }
}

function dessinerMobiles() {
    for (let i = 0; i < mobiles.length; i++) {
        let m = mobiles[i];
        m.x += m.dir * m.v;

        if (m.x < 24) m.dir = 1;
        if (m.x > canvas.width - 24) m.dir = -1;

        let y = m.yRatio * canvas.height;
        let taille = 42;

        ctx.save();
        ctx.translate(m.x, y);
        if (m.dir > 0) ctx.scale(-1, 1);
        ctx.drawImage(getImg(m.img), -taille / 2, -taille / 2, taille, taille);
        ctx.restore();
    }
}

function boucleClairiere() {
    if (canvas.clientWidth > 0 && (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight)) {
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
    }

    if (canvas.width > 0 && canvas.height > 0) {
        dessinerDecor();
        dessinerDecorsFixes();
        dessinerMobiles();
    }

    requestAnimationFrame(boucleClairiere);
}

requestAnimationFrame(boucleClairiere);
