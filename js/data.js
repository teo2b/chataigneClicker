"use strict";

const IMG_CHATAIGNE = "images/chestnut-svgrepo-com.svg";
const IMG_FEUILLE = "images/feuille.svg";

const listePlanetes = [
    { id: "terre", nom: "Terre", nomChataigne: "châtaignes", imgChataigne: IMG_CHATAIGNE, graines: 0, ciel1: "#87c5e8", ciel2: "#dff0d8", colline: "#5c8c3e", sol: "#446e2b", chemin: "#8c6540", espace: false },
    { id: "lune", nom: "Lune", nomChataigne: "châtaignes astronautes", imgChataigne: "images/chataigne-lune.svg", graines: 10, ciel1: "#0b0f1c", ciel2: "#1d2740", colline: "#767a82", sol: "#8f939c", chemin: "#61656e", espace: true },
    { id: "mars", nom: "Mars", nomChataigne: "châtaignes martiennes", imgChataigne: "images/chataigne-mars.svg", graines: 50, ciel1: "#9e4324", ciel2: "#e0945e", colline: "#8f341b", sol: "#a84225", chemin: "#702916", espace: false },
    { id: "venus", nom: "Vénus", nomChataigne: "châtaignes dorées", imgChataigne: "images/chataigne-venus.svg", graines: 200, ciel1: "#b87c24", ciel2: "#f0cc75", colline: "#9e6820", sol: "#87561b", chemin: "#5e3a10", espace: false },
    { id: "jupiter", nom: "Jupiter", nomChataigne: "châtaignes géantes", imgChataigne: "images/chataigne-jupiter.svg", graines: 500, ciel1: "#4d2c1e", ciel2: "#b87c52", colline: "#8c5332", sol: "#734124", chemin: "#522b16", espace: true },
    { id: "nebuleuse", nom: "Nébuleuse", nomChataigne: "châtaignes cosmiques", imgChataigne: "images/chataigne-nebuleuse.svg", graines: 1500, ciel1: "#1a0b2e", ciel2: "#54236b", colline: "#3e1a54", sol: "#2d1240", chemin: "#1e0b2b", espace: true }
];

// 20 articles uniques par planete (120 au total, chacun son SVG dans images/items/)
const listeBatiments = [
    // TERRE (20)
    { planete: "terre", cle: "gants", nom: "Gant", type: "clic", gain: 1, base: 50, mult: 1.15 },
    { planete: "terre", cle: "paniers", nom: "Panier", type: "clic", gain: 4, base: 150, mult: 1.15 },
    { planete: "terre", cle: "sangliers", nom: "Sanglier", type: "sec", gain: 1, base: 400, mult: 1.15 },
    { planete: "terre", cle: "ecureuils", nom: "Écureuil", type: "sec", gain: 4, base: 1100, mult: 1.15 },
    { planete: "terre", cle: "herissons", nom: "Hérisson", type: "sec", gain: 10, base: 2800, mult: 1.15 },
    { planete: "terre", cle: "brouettes", nom: "Brouette", type: "clic", gain: 25, base: 6000, mult: 1.15 },
    { planete: "terre", cle: "renards", nom: "Renard", type: "sec", gain: 28, base: 12000, mult: 1.15 },
    { planete: "terre", cle: "hiboux", nom: "Hibou", type: "sec", gain: 65, base: 28000, mult: 1.15 },
    { planete: "terre", cle: "cerfs", nom: "Cerf", type: "sec", gain: 150, base: 65000, mult: 1.15 },
    { planete: "terre", cle: "ruches", nom: "Rucher forestier", type: "sec", gain: 340, base: 150000, mult: 1.15 },
    { planete: "terre", cle: "vergers", nom: "Verger", type: "sec", gain: 780, base: 360000, mult: 1.15 },
    { planete: "terre", cle: "cabanes", nom: "Cabane en bois", type: "sec", gain: 1800, base: 850000, mult: 1.15 },
    { planete: "terre", cle: "moulins", nom: "Moulin", type: "sec", gain: 4200, base: 2100000, mult: 1.15 },
    { planete: "terre", cle: "tracteurs", nom: "Tracteur", type: "sec", gain: 9800, base: 5200000, mult: 1.15 },
    { planete: "terre", cle: "camions", nom: "Camion forestier", type: "sec", gain: 24000, base: 13000000, mult: 1.15 },
    { planete: "terre", cle: "trains", nom: "Train à marrons", type: "sec", gain: 58000, base: 34000000, mult: 1.15 },
    { planete: "terre", cle: "usines", nom: "Usine à marrons", type: "sec", gain: 145000, base: 90000000, mult: 1.15 },
    { planete: "terre", cle: "banques", nom: "Banque", type: "sec", gain: 360000, base: 240000000, mult: 1.15 },
    { planete: "terre", cle: "chateaux", nom: "Château forestier", type: "sec", gain: 920000, base: 650000000, mult: 1.15 },
    { planete: "terre", cle: "temples", nom: "Temple forestier", type: "sec", gain: 2400000, base: 1800000000, mult: 1.15 },

    // LUNE (20)
    { planete: "lune", cle: "gantSpatial", nom: "Combinaison spatiale", type: "clic", gain: 500, base: 10000, mult: 1.15 },
    { planete: "lune", cle: "botteLunaire", nom: "Botte lunaire", type: "clic", gain: 1500, base: 30000, mult: 1.15 },
    { planete: "lune", cle: "lampeLunaire", nom: "Lampe torche", type: "sec", gain: 800, base: 65000, mult: 1.15 },
    { planete: "lune", cle: "boussoleLunaire", nom: "Boussole lunaire", type: "sec", gain: 2200, base: 160000, mult: 1.15 },
    { planete: "lune", cle: "drapeauLunaire", nom: "Drapeau lunaire", type: "sec", gain: 5500, base: 400000, mult: 1.15 },
    { planete: "lune", cle: "telescope", nom: "Télescope", type: "sec", gain: 14000, base: 1000000, mult: 1.15 },
    { planete: "lune", cle: "antenneLune", nom: "Antenne satellite", type: "sec", gain: 35000, base: 2600000, mult: 1.15 },
    { planete: "lune", cle: "roverLunaire", nom: "Rover lunaire", type: "sec", gain: 90000, base: 6800000, mult: 1.15 },
    { planete: "lune", cle: "moduleLunaire", nom: "Module lunaire", type: "sec", gain: 230000, base: 18000000, mult: 1.15 },
    { planete: "lune", cle: "capsuleLune", nom: "Capsule orbitale", type: "sec", gain: 580000, base: 48000000, mult: 1.15 },
    { planete: "lune", cle: "batterieLune", nom: "Batterie lunaire", type: "sec", gain: 1500000, base: 130000000, mult: 1.15 },
    { planete: "lune", cle: "panneauSolaire", nom: "Panneau solaire", type: "sec", gain: 3800000, base: 350000000, mult: 1.15 },
    { planete: "lune", cle: "serreLunaire", nom: "Serre sous dôme", type: "sec", gain: 9500000, base: 920000000, mult: 1.15 },
    { planete: "lune", cle: "laboLunaire", nom: "Labo lunaire", type: "sec", gain: 24000000, base: 2500000000, mult: 1.15 },
    { planete: "lune", cle: "foreuseLune", nom: "Foreuse de cratère", type: "sec", gain: 62000000, base: 6800000000, mult: 1.15 },
    { planete: "lune", cle: "baseLunaire", nom: "Base lunaire", type: "sec", gain: 160000000, base: 19000000000, mult: 1.15 },
    { planete: "lune", cle: "radarLune", nom: "Radar spatial", type: "sec", gain: 420000000, base: 52000000000, mult: 1.15 },
    { planete: "lune", cle: "satelliteLune", nom: "Satellite", type: "sec", gain: 1100000000, base: 145000000000, mult: 1.15 },
    { planete: "lune", cle: "navetteLune", nom: "Navette spatiale", type: "sec", gain: 2900000000, base: 400000000000, mult: 1.15 },
    { planete: "lune", cle: "stationOrbitale", nom: "Station orbitale", type: "sec", gain: 7800000000, base: 1100000000000, mult: 1.15 },

    // MARS (20)
    { planete: "mars", cle: "pelleMartienne", nom: "Pioche martienne", type: "clic", gain: 15000, base: 250000, mult: 1.15 },
    { planete: "mars", cle: "casqueMars", nom: "Casque martien", type: "clic", gain: 45000, base: 750000, mult: 1.15 },
    { planete: "mars", cle: "detecteurMars", nom: "Détecteur de sol", type: "sec", gain: 30000, base: 1800000, mult: 1.15 },
    { planete: "mars", cle: "robotMars", nom: "Robot récolteur", type: "sec", gain: 85000, base: 4800000, mult: 1.15 },
    { planete: "mars", cle: "droneMars", nom: "Drone martien", type: "sec", gain: 220000, base: 13000000, mult: 1.15 },
    { planete: "mars", cle: "buggyMars", nom: "Buggy des dunes", type: "sec", gain: 580000, base: 36000000, mult: 1.15 },
    { planete: "mars", cle: "tenteMars", nom: "Campement rouge", type: "sec", gain: 1500000, base: 98000000, mult: 1.15 },
    { planete: "mars", cle: "cactusMars", nom: "Plante martienne", type: "sec", gain: 4000000, base: 270000000, mult: 1.15 },
    { planete: "mars", cle: "volcanMars", nom: "Volcan d'Olympus", type: "sec", gain: 10500000, base: 750000000, mult: 1.15 },
    { planete: "mars", cle: "rocherMars", nom: "Mine de fer rouge", type: "sec", gain: 28000000, base: 2100000000, mult: 1.15 },
    { planete: "mars", cle: "generateurMars", nom: "Générateur thermique", type: "sec", gain: 74000000, base: 5800000000, mult: 1.15 },
    { planete: "mars", cle: "reservoirEau", nom: "Réservoir d'eau", type: "sec", gain: 195000000, base: 16000000000, mult: 1.15 },
    { planete: "mars", cle: "serreRouge", nom: "Serre martienne", type: "sec", gain: 520000000, base: 45000000000, mult: 1.15 },
    { planete: "mars", cle: "domeMars", nom: "Dôme pressurisé", type: "sec", gain: 1400000000, base: 125000000000, mult: 1.15 },
    { planete: "mars", cle: "usineOxygene", nom: "Usine d'oxygène", type: "sec", gain: 3700000000, base: 350000000000, mult: 1.15 },
    { planete: "mars", cle: "trainMars", nom: "Monorail martien", type: "sec", gain: 9800000000, base: 980000000000, mult: 1.15 },
    { planete: "mars", cle: "colonieMars", nom: "Colonie martienne", type: "sec", gain: 26000000000, base: 2700000000000, mult: 1.15 },
    { planete: "mars", cle: "citadelleMars", nom: "Citadelle rouge", type: "sec", gain: 70000000000, base: 7600000000000, mult: 1.15 },
    { planete: "mars", cle: "alienMars", nom: "Allié martien", type: "sec", gain: 185000000000, base: 21000000000000, mult: 1.15 },
    { planete: "mars", cle: "terraformeur", nom: "Terraformeur", type: "sec", gain: 500000000000, base: 60000000000000, mult: 1.15 },

    // VENUS (20)
    { planete: "venus", cle: "gantThermique", nom: "Bouclier thermique", type: "clic", gain: 500000, base: 5000000, mult: 1.15 },
    { planete: "venus", cle: "lunettesVenus", nom: "Lunettes solaires", type: "clic", gain: 1500000, base: 16000000, mult: 1.15 },
    { planete: "venus", cle: "thermometre", nom: "Thermomètre doré", type: "sec", gain: 1200000, base: 45000000, mult: 1.15 },
    { planete: "venus", cle: "flaconOr", nom: "Alambic vénusien", type: "sec", gain: 3400000, base: 130000000, mult: 1.15 },
    { planete: "venus", cle: "eprouvette", nom: "Tube à essai", type: "sec", gain: 9200000, base: 370000000, mult: 1.15 },
    { planete: "venus", cle: "creuset", nom: "Creuset solaire", type: "sec", gain: 25000000, base: 1050000000, mult: 1.15 },
    { planete: "venus", cle: "ballonVenus", nom: "Ballon nuageux", type: "sec", gain: 68000000, base: 3000000000, mult: 1.15 },
    { planete: "venus", cle: "dirigeable", nom: "Dirigeable doré", type: "sec", gain: 185000000, base: 8500000000, mult: 1.15 },
    { planete: "venus", cle: "cerfVolant", nom: "Voile solaire", type: "sec", gain: 500000000, base: 24000000000, mult: 1.15 },
    { planete: "venus", cle: "nuageOr", nom: "Collecteur de nuages", type: "sec", gain: 1350000000, base: 68000000000, mult: 1.15 },
    { planete: "venus", cle: "eclaireurVenus", nom: "Paratonnerre", type: "sec", gain: 3700000000, base: 195000000000, mult: 1.15 },
    { planete: "venus", cle: "cristalVenus", nom: "Cristal d'ambre", type: "sec", gain: 10000000000, base: 560000000000, mult: 1.15 },
    { planete: "venus", cle: "lingotOr", nom: "Fonderie dorée", type: "sec", gain: 28000000000, base: 1600000000000, mult: 1.15 },
    { planete: "venus", cle: "couronneVenus", nom: "Palais d'or", type: "sec", gain: 76000000000, base: 4600000000000, mult: 1.15 },
    { planete: "venus", cle: "phareVenus", nom: "Phare de Vénus", type: "sec", gain: 210000000000, base: 13000000000000, mult: 1.15 },
    { planete: "venus", cle: "statueVenus", nom: "Statue dorée", type: "sec", gain: 580000000000, base: 38000000000000, mult: 1.15 },
    { planete: "venus", cle: "stationNuage", nom: "Plateforme céleste", type: "sec", gain: 1600000000000, base: 110000000000000, mult: 1.15 },
    { planete: "venus", cle: "citeDoree", nom: "Cité dorée", type: "sec", gain: 4400000000000, base: 320000000000000, mult: 1.15 },
    { planete: "venus", cle: "phoenixVenus", nom: "Phénix doré", type: "sec", gain: 12000000000000, base: 920000000000000, mult: 1.15 },
    { planete: "venus", cle: "coeurSolaire", nom: "Cœur solaire", type: "sec", gain: 34000000000000, base: 2700000000000000, mult: 1.15 },

    // JUPITER (20)
    { planete: "jupiter", cle: "ancreGravite", nom: "Ancre de gravité", type: "clic", gain: 25000000, base: 250000000, mult: 1.15 },
    { planete: "jupiter", cle: "boussoleGaz", nom: "Baromètre géant", type: "clic", gain: 75000000, base: 800000000, mult: 1.15 },
    { planete: "jupiter", cle: "turbineGaz", nom: "Turbine à cyclone", type: "sec", gain: 50000000, base: 2400000000, mult: 1.15 },
    { planete: "jupiter", cle: "heliceJup", nom: "Hélice géante", type: "sec", gain: 140000000, base: 7000000000, mult: 1.15 },
    { planete: "jupiter", cle: "sondeGaz", nom: "Sonde gazeuse", type: "sec", gain: 400000000, base: 20000000000, mult: 1.15 },
    { planete: "jupiter", cle: "sousMarinGaz", nom: "Bathyscaphe gazeux", type: "sec", gain: 1100000000, base: 58000000000, mult: 1.15 },
    { planete: "jupiter", cle: "aimantGeant", nom: "Aimant géant", type: "sec", gain: 3100000000, base: 170000000000, mult: 1.15 },
    { planete: "jupiter", cle: "bobineJup", nom: "Bobine Tesla", type: "sec", gain: 8600000000, base: 490000000000, mult: 1.15 },
    { planete: "jupiter", cle: "diamantPluie", nom: "Pluie de diamants", type: "sec", gain: 24000000000, base: 1400000000000, mult: 1.15 },
    { planete: "jupiter", cle: "glaceEurope", nom: "Foreuse d'Europe", type: "sec", gain: 66000000000, base: 4100000000000, mult: 1.15 },
    { planete: "jupiter", cle: "volcanIo", nom: "Forge d'Io", type: "sec", gain: 185000000000, base: 12000000000000, mult: 1.15 },
    { planete: "jupiter", cle: "baseGanymede", nom: "Base Ganymède", type: "sec", gain: 520000000000, base: 35000000000000, mult: 1.15 },
    { planete: "jupiter", cle: "observatoire", nom: "Observatoire", type: "sec", gain: 1450000000000, base: 100000000000000, mult: 1.15 },
    { planete: "jupiter", cle: "catapulteJup", nom: "Catapulte orbitale", type: "sec", gain: 4100000000000, base: 295000000000000, mult: 1.15 },
    { planete: "jupiter", cle: "anneauRecolte", nom: "Anneau de récolte", type: "sec", gain: 11500000000000, base: 860000000000000, mult: 1.15 },
    { planete: "jupiter", cle: "tempeteRouge", nom: "Collecteur de tempête", type: "sec", gain: 32000000000000, base: 2500000000000000, mult: 1.15 },
    { planete: "jupiter", cle: "reacteurJup", nom: "Réacteur à fusion", type: "sec", gain: 90000000000000, base: 7300000000000000, mult: 1.15 },
    { planete: "jupiter", cle: "stationTempete", nom: "Station tempête", type: "sec", gain: 250000000000000, base: 21500000000000000, mult: 1.15 },
    { planete: "jupiter", cle: "leviathan", nom: "Léviathan gazeux", type: "sec", gain: 720000000000000, base: 63000000000000000, mult: 1.15 },
    { planete: "jupiter", cle: "coeurJupiter", nom: "Cœur de Jupiter", type: "sec", gain: 2000000000000000, base: 185000000000000000, mult: 1.15 },

    // NEBULEUSE (20)
    { planete: "nebuleuse", cle: "baguetteCosmique", nom: "Baguette stellaire", type: "clic", gain: 1500000000, base: 15000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "grimoire", nom: "Grimoire cosmique", type: "clic", gain: 4500000000, base: 50000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "potionEtoile", nom: "Élixir d'étoiles", type: "sec", gain: 3000000000, base: 150000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "etoileFilante", nom: "Étoile filante", type: "sec", gain: 8800000000, base: 450000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "comete", nom: "Comète à marrons", type: "sec", gain: 26000000000, base: 1350000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "constellation", nom: "Constellation", type: "sec", gain: 75000000000, base: 4000000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "cristalTemps", nom: "Prisme temporel", type: "sec", gain: 220000000000, base: 12000000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "horlogeTemps", nom: "Horloge cosmique", type: "sec", gain: 650000000000, base: 36000000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "cleEspace", nom: "Clé dimensionnelle", type: "sec", gain: 1900000000000, base: 110000000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "oeilCosmique", nom: "Œil de la nébuleuse", type: "sec", gain: 5600000000000, base: 330000000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "sorcierCosmos", nom: "Archimage", type: "sec", gain: 16500000000000, base: 1000000000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "dragonEtoile", nom: "Dragon stellaire", type: "sec", gain: 49000000000000, base: 3000000000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "licorneCosmos", nom: "Licorne astrale", type: "sec", gain: 145000000000000, base: 9200000000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "vaisseauMere", nom: "Vaisseau mère", type: "sec", gain: 430000000000000, base: 28000000000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "portailCosmique", nom: "Portail d'automne", type: "sec", gain: 1300000000000000, base: 85000000000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "trouNoir", nom: "Trou noir à marrons", type: "sec", gain: 3900000000000000, base: 260000000000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "supernova", nom: "Supernova", type: "sec", gain: 11500000000000000, base: 800000000000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "galaxie", nom: "Galaxie châtaigne", type: "sec", gain: 35000000000000000, base: 2400000000000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "machines", nom: "Machine temporelle", type: "sec", gain: 105000000000000000, base: 7500000000000000000, mult: 1.15 },
    { planete: "nebuleuse", cle: "multivers", nom: "Multivers", type: "sec", gain: 320000000000000000, base: 23000000000000000000, mult: 1.15 }
];

// chaque article pointe vers son propre SVG unique dans images/items/
for (let i = 0; i < listeBatiments.length; i++) {
    listeBatiments[i].img = "images/items/" + listeBatiments[i].cle + ".svg";
}

const game = {
    chataignes: 0,
    totalChataignes: 0,
    totalClics: 0,
    dorees: 0,
    grainesOr: 0,
    batiments: {},
    upgrades: []
};

for (let i = 0; i < listeBatiments.length; i++) {
    game.batiments[listeBatiments[i].cle] = 0;
}

let planeteActive = "terre";
let actionBoutique = "acheter";
let modeAchat = 1;
let combo = 0;
let comboActif = false;

let effetActif = "";
let tempsEffet = 0;

// 3 paliers d'upgrades par batiment (360) + upgrades de clic
const listeUpgrades = [];
const nomsPaliers = ["Niv. 2", "Niv. 3", "Niv. 4"];
const seuilsPaliers = [1, 10, 25];
const multPrixPaliers = [6, 35, 180];

for (let i = 0; i < listeBatiments.length; i++) {
    let b = listeBatiments[i];
    for (let p = 0; p < 3; p++) {
        listeUpgrades.push({
            id: b.cle + "_" + p,
            planete: b.planete,
            nom: b.nom + " " + nomsPaliers[p],
            img: b.img,
            label: "x2",
            desc: b.nom + " x2",
            prix: Math.floor(b.base * multPrixPaliers[p]),
            cible: b.cle,
            seuil: seuilsPaliers[p]
        });
    }
}

listeUpgrades.push(
    { id: "clic_x2", planete: "toutes", nom: "Double récolte", img: IMG_CHATAIGNE, label: "x2", desc: "Tous tes clics x2", prix: 500, type: "clicMult", seuilClics: 50 },
    { id: "clic_x2_b", planete: "toutes", nom: "Mains rapides", img: IMG_CHATAIGNE, label: "x2", desc: "Tous tes clics x2", prix: 15000, type: "clicMult", seuilClics: 250 },
    { id: "clic_x2_c", planete: "toutes", nom: "Récolte supersonique", img: IMG_CHATAIGNE, label: "x2", desc: "Tous tes clics x2", prix: 500000, type: "clicMult", seuilClics: 1000 },
    { id: "syn_1", planete: "toutes", nom: "Gant en bois", img: IMG_FEUILLE, label: "+1%", desc: "Chaque clic gagne +1% de ta prod/sec", prix: 2500, type: "synergie", pct: 0.01, seuilClics: 100 },
    { id: "syn_2", planete: "toutes", nom: "Gant en châtaigne", img: IMG_FEUILLE, label: "+2%", desc: "Chaque clic gagne +2% de ta prod/sec", prix: 250000, type: "synergie", pct: 0.02, seuilClics: 400 },
    { id: "syn_3", planete: "toutes", nom: "Gant en or", img: IMG_FEUILLE, label: "+5%", desc: "Chaque clic gagne +5% de ta prod/sec", prix: 25000000, type: "synergie", pct: 0.05, seuilClics: 1000 }
);

// 80 succes couvrant clics, recolte, prod/sec, batiments, upgrades, planetes et dorees
const listeSucces = [
    // Clics (10)
    { nom: "Premier clic", desc: "Cliquer 1 fois", debloque: false, test: function () { return game.totalClics >= 1; } },
    { nom: "Première récolte", desc: "Cliquer 10 fois", debloque: false, test: function () { return game.totalClics >= 10; } },
    { nom: "Échauffement", desc: "Cliquer 50 fois", debloque: false, test: function () { return game.totalClics >= 50; } },
    { nom: "Main rapide", desc: "Cliquer 100 fois", debloque: false, test: function () { return game.totalClics >= 100; } },
    { nom: "Clic frénétique", desc: "Cliquer 250 fois", debloque: false, test: function () { return game.totalClics >= 250; } },
    { nom: "Doigts d'acier", desc: "Cliquer 500 fois", debloque: false, test: function () { return game.totalClics >= 500; } },
    { nom: "Mille clics", desc: "Cliquer 1 000 fois", debloque: false, test: function () { return game.totalClics >= 1000; } },
    { nom: "Souris en feu", desc: "Cliquer 2 500 fois", debloque: false, test: function () { return game.totalClics >= 2500; } },
    { nom: "Acharné", desc: "Cliquer 5 000 fois", debloque: false, test: function () { return game.totalClics >= 5000; } },
    { nom: "Légende du clic", desc: "Cliquer 10 000 fois", debloque: false, test: function () { return game.totalClics >= 10000; } },

    // Recolte totale (16)
    { nom: "Une poignée", desc: "Récolter 100 châtaignes", debloque: false, test: function () { return game.totalChataignes >= 100; } },
    { nom: "Petit stock", desc: "Récolter 1 000 châtaignes", debloque: false, test: function () { return game.totalChataignes >= 1000; } },
    { nom: "Roi de la forêt", desc: "Récolter 10 000 châtaignes", debloque: false, test: function () { return game.totalChataignes >= 10000; } },
    { nom: "Grenier plein", desc: "Récolter 50 000 châtaignes", debloque: false, test: function () { return game.totalChataignes >= 50000; } },
    { nom: "Gros récolteur", desc: "Récolter 100 000 châtaignes", debloque: false, test: function () { return game.totalChataignes >= 100000; } },
    { nom: "Demi-million", desc: "Récolter 500 000 châtaignes", debloque: false, test: function () { return game.totalChataignes >= 500000; } },
    { nom: "Millionnaire", desc: "Récolter 1 M châtaignes", debloque: false, test: function () { return game.totalChataignes >= 1e6; } },
    { nom: "Dix millions", desc: "Récolter 10 M châtaignes", debloque: false, test: function () { return game.totalChataignes >= 1e7; } },
    { nom: "Cent millions", desc: "Récolter 100 M châtaignes", debloque: false, test: function () { return game.totalChataignes >= 1e8; } },
    { nom: "Milliardaire", desc: "Récolter 1 Md châtaignes", debloque: false, test: function () { return game.totalChataignes >= 1e9; } },
    { nom: "Magnat forestier", desc: "Récolter 10 Md châtaignes", debloque: false, test: function () { return game.totalChataignes >= 1e10; } },
    { nom: "Baron du marron", desc: "Récolter 100 Md châtaignes", debloque: false, test: function () { return game.totalChataignes >= 1e11; } },
    { nom: "Empire cosmique", desc: "Récolter 1 B châtaignes", debloque: false, test: function () { return game.totalChataignes >= 1e12; } },
    { nom: "Cent billions", desc: "Récolter 100 B châtaignes", debloque: false, test: function () { return game.totalChataignes >= 1e14; } },
    { nom: "Trillionnaire", desc: "Récolter 1 T châtaignes", debloque: false, test: function () { return game.totalChataignes >= 1e18; } },
    { nom: "Maître absolu", desc: "Récolter 1 Q châtaignes", debloque: false, test: function () { return game.totalChataignes >= 1e24; } },

    // Production par seconde (10)
    { nom: "Ça tourne", desc: "Atteindre 10 / sec", debloque: false, test: function () { return getParSec() >= 10; } },
    { nom: "Rythme de croisière", desc: "Atteindre 100 / sec", debloque: false, test: function () { return getParSec() >= 100; } },
    { nom: "Mille à la seconde", desc: "Atteindre 1 000 / sec", debloque: false, test: function () { return getParSec() >= 1000; } },
    { nom: "Avalanche", desc: "Atteindre 10 000 / sec", debloque: false, test: function () { return getParSec() >= 10000; } },
    { nom: "Industriel", desc: "Atteindre 100 000 / sec", debloque: false, test: function () { return getParSec() >= 100000; } },
    { nom: "Débit millionnaire", desc: "Atteindre 1 M / sec", debloque: false, test: function () { return getParSec() >= 1e6; } },
    { nom: "Usine géante", desc: "Atteindre 100 M / sec", debloque: false, test: function () { return getParSec() >= 1e8; } },
    { nom: "Flux stellaire", desc: "Atteindre 1 Md / sec", debloque: false, test: function () { return getParSec() >= 1e9; } },
    { nom: "Torrent galactique", desc: "Atteindre 1 B / sec", debloque: false, test: function () { return getParSec() >= 1e12; } },
    { nom: "Infini et au-delà", desc: "Atteindre 1 T / sec", debloque: false, test: function () { return getParSec() >= 1e18; } },

    // Total de batiments (10)
    { nom: "Premier achat", desc: "Posséder 1 bâtiment", debloque: false, test: function () { return getTotalBatiments() >= 1; } },
    { nom: "Petite équipe", desc: "Posséder 10 bâtiments", debloque: false, test: function () { return getTotalBatiments() >= 10; } },
    { nom: "Village forestier", desc: "Posséder 25 bâtiments", debloque: false, test: function () { return getTotalBatiments() >= 25; } },
    { nom: "Collectionneur", desc: "Posséder 50 bâtiments", debloque: false, test: function () { return getTotalBatiments() >= 50; } },
    { nom: "Centurion", desc: "Posséder 100 bâtiments", debloque: false, test: function () { return getTotalBatiments() >= 100; } },
    { nom: "Bâtisseur", desc: "Posséder 150 bâtiments", debloque: false, test: function () { return getTotalBatiments() >= 150; } },
    { nom: "Architecte", desc: "Posséder 250 bâtiments", debloque: false, test: function () { return getTotalBatiments() >= 250; } },
    { nom: "Mégalopole", desc: "Posséder 400 bâtiments", debloque: false, test: function () { return getTotalBatiments() >= 400; } },
    { nom: "Empire total", desc: "Posséder 600 bâtiments", debloque: false, test: function () { return getTotalBatiments() >= 600; } },
    { nom: "Mille merveilles", desc: "Posséder 1 000 bâtiments", debloque: false, test: function () { return getTotalBatiments() >= 1000; } },

    // Ameliorations achetees (8)
    { nom: "Première amélioration", desc: "Acheter 1 amélioration", debloque: false, test: function () { return game.upgrades.length >= 1; } },
    { nom: "Mieux équipé", desc: "Acheter 5 améliorations", debloque: false, test: function () { return game.upgrades.length >= 5; } },
    { nom: "Perfectionniste", desc: "Acheter 15 améliorations", debloque: false, test: function () { return game.upgrades.length >= 15; } },
    { nom: "Ingénieur", desc: "Acheter 30 améliorations", debloque: false, test: function () { return game.upgrades.length >= 30; } },
    { nom: "Savant fou", desc: "Acheter 60 améliorations", debloque: false, test: function () { return game.upgrades.length >= 60; } },
    { nom: "Cent améliorations", desc: "Acheter 100 améliorations", debloque: false, test: function () { return game.upgrades.length >= 100; } },
    { nom: "Encyclopédie", desc: "Acheter 150 améliorations", debloque: false, test: function () { return game.upgrades.length >= 150; } },
    { nom: "Maître artisan", desc: "Acheter 200 améliorations", debloque: false, test: function () { return game.upgrades.length >= 200; } },

    // Batiments emblematiques (12)
    { nom: "Mains protégées", desc: "Acheter 1 gant", debloque: false, test: function () { return game.batiments.gants >= 1; } },
    { nom: "Dix paires de gants", desc: "Posséder 10 gants", debloque: false, test: function () { return game.batiments.gants >= 10; } },
    { nom: "Copain sanglier", desc: "Acheter 1 sanglier", debloque: false, test: function () { return game.batiments.sangliers >= 1; } },
    { nom: "Harde de sangliers", desc: "Posséder 10 sangliers", debloque: false, test: function () { return game.batiments.sangliers >= 10; } },
    { nom: "Propriétaire", desc: "Acheter 1 verger", debloque: false, test: function () { return game.batiments.vergers >= 1; } },
    { nom: "Meunier", desc: "Acheter 1 moulin", debloque: false, test: function () { return game.batiments.moulins >= 1; } },
    { nom: "Plein gaz", desc: "Acheter 1 tracteur", debloque: false, test: function () { return game.batiments.tracteurs >= 1; } },
    { nom: "Crème de marrons", desc: "Acheter 1 usine à marrons", debloque: false, test: function () { return game.batiments.usines >= 1; } },
    { nom: "Banquier", desc: "Acheter 1 banque", debloque: false, test: function () { return game.batiments.banques >= 1; } },
    { nom: "Gardien du temple", desc: "Acheter 1 temple forestier", debloque: false, test: function () { return game.batiments.temples >= 1; } },
    { nom: "Pilote lunaire", desc: "Acheter 1 rover lunaire", debloque: false, test: function () { return game.batiments.roverLunaire >= 1; } },
    { nom: "Maître du temps", desc: "Acheter 1 machine temporelle", debloque: false, test: function () { return game.batiments.machines >= 1; } },

    // Planetes & Saisons (8)
    { nom: "Nouvelle saison", desc: "Obtenir 1 Graine d'Or", debloque: false, test: function () { return game.grainesOr >= 1; } },
    { nom: "Premier pas sur la Lune", desc: "Débloquer la Lune (10 Graines)", debloque: false, test: function () { return game.grainesOr >= 10; } },
    { nom: "Conquête de Mars", desc: "Débloquer Mars (50 Graines)", debloque: false, test: function () { return game.grainesOr >= 50; } },
    { nom: "Soleil de Vénus", desc: "Débloquer Vénus (200 Graines)", debloque: false, test: function () { return game.grainesOr >= 200; } },
    { nom: "Géant de Jupiter", desc: "Débloquer Jupiter (500 Graines)", debloque: false, test: function () { return game.grainesOr >= 500; } },
    { nom: "Au cœur de la Nébuleuse", desc: "Débloquer la Nébuleuse (1 500 Graines)", debloque: false, test: function () { return game.grainesOr >= 1500; } },
    { nom: "Seigneur des saisons", desc: "Avoir 5 000 Graines d'Or", debloque: false, test: function () { return game.grainesOr >= 5000; } },
    { nom: "Éternel automne", desc: "Avoir 10 000 Graines d'Or", debloque: false, test: function () { return game.grainesOr >= 10000; } },

    // Chataignes dorees (6)
    { nom: "Châtaigne dorée", desc: "Attraper 1 châtaigne dorée", debloque: false, test: function () { return game.dorees >= 1; } },
    { nom: "Œil de lynx", desc: "Attraper 3 châtaignes dorées", debloque: false, test: function () { return game.dorees >= 3; } },
    { nom: "Chasseur d'or", desc: "Attraper 7 châtaignes dorées", debloque: false, test: function () { return game.dorees >= 7; } },
    { nom: "Chercheur d'or", desc: "Attraper 15 châtaignes dorées", debloque: false, test: function () { return game.dorees >= 15; } },
    { nom: "Bain d'or", desc: "Attraper 30 châtaignes dorées", debloque: false, test: function () { return game.dorees >= 30; } },
    { nom: "Roi Midas", desc: "Attraper 50 châtaignes dorées", debloque: false, test: function () { return game.dorees >= 50; } }
];

const phrasesNews = [
    "C'est la saison des châtaignes, sortez les paniers !",
    "Attention aux bogues qui piquent en ramassant sous les arbres.",
    "La farine de châtaigne corse bat tous les records cette année.",
    "Est-ce que hanafi aime les chataignes ? Il paraît que oui !",
    "Un sanglier du coin a été aperçu avec un panier plein.",
    "Rien de mieux qu'un bon feu de bois et des châtaignes grillées.",
    "Ta récolte commence à faire jalouser tout le village.",
    "Il paraît qu'il y a même des châtaignes sur la Lune..."
];
