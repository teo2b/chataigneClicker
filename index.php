<?php
session_start();

if (!isset($_SESSION['user'])) {
    header('Location: login.php');
    exit;
}

$pseudo = $_SESSION['user'];
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Châtaignes Clicker</title>
    <link rel="stylesheet" href="style.css">
</head>
<body class="page-jeu">

    <div class="jeu-layout">

        <!-- PANNEAU GAUCHE -->
        <aside class="panneau-gauche">
            <div id="pluieChataignes" class="pluie-fond"></div>

            <div class="gauche-contenu">
                <div class="nom-foret">
                    <img src="images/feuille.svg" alt="" class="icone-titre">
                    Châtaigneraie de <?= htmlspecialchars($pseudo) ?>
                </div>

                <div class="bandeau-compteur">
                    <div class="compteur-ligne">
                        <span id="compteurChataignes">0</span> <span id="nomMonnaie">châtaignes</span>
                    </div>
                    <div class="par-sec-ligne">
                        par seconde : <span id="parSec">0</span>
                    </div>
                    <div id="bandeauEffet" class="effet-actif cache">
                        <span id="texteEffet">Frénésie x7</span> (<span id="tempsEffet">0s</span>)
                    </div>
                </div>

                <div id="zoneClic" class="zone-clic">
                    <button type="button" id="btnClicker" class="btn-clicker">
                        <img id="imgChataignePrincipale" src="images/chestnut-svgrepo-com.svg" alt="Châtaigne" draggable="false">
                    </button>
                </div>

                <div class="combo-zone">
                    <div class="combo-texte">
                        <span>Par clic : <strong id="parClic">1</strong></span>
                        <span>Combo : <strong id="texteCombo">x1</strong></span>
                    </div>
                    <div class="barre-fond">
                        <div id="barreCombo" class="barre-remplie"></div>
                    </div>
                </div>

                <div class="bonus-trophees-ligne">
                    Bonus trophées : <strong id="bonusCreme">+0%</strong>
                </div>
            </div>

            <div id="newsTicker" class="bandeau-phrases">
                C'est la saison des châtaignes, sortez les paniers !
            </div>
        </aside>

        <!-- PANNEAU CENTRE -->
        <main class="panneau-centre">
            <div id="barrePlanetes" class="barre-planetes"></div>

            <div class="poutre-h"></div>

            <div class="centre-corps">
                <!-- Vue par defaut : la clairiere interactive -->
                <div id="panneauForet" class="clairiere-bloc">
                    <canvas id="canvasClairiere" class="canvas-clairiere"></canvas>
                </div>

                <!-- Panneau Compte -->
                <div id="panneauOptions" class="panneau-interne cache">
                    <div class="entete-panneau">
                        <h2>Compte</h2>
                        <button type="button" class="btn-fermer" onclick="fermerPanneaux()">x</button>
                    </div>
                    <p class="info-ligne">Connecté en tant que <strong><?= htmlspecialchars($pseudo) ?></strong> <span id="etatSauvegarde"></span></p>
                    <div class="actions-options">
                        <button type="button" id="btnSauvegarder" class="btn-bois">Sauvegarder maintenant</button>
                        <button type="button" id="btnTriche" class="btn-bois">Triche</button>
                        <button type="button" id="btnReset" class="btn-bois btn-rouge">Effacer la partie</button>
                        <a href="logout.php" class="btn-bois">Déconnexion</a>
                    </div>
                </div>

                <!-- Panneau Carnet (Stats + Trophees) -->
                <div id="panneauStats" class="panneau-interne cache">
                    <div class="entete-panneau">
                        <h2>Carnet & Trophées (<span id="compteurSucces">0/80</span>)</h2>
                        <button type="button" class="btn-fermer" onclick="fermerPanneaux()">x</button>
                    </div>
                    <div class="stats-lignes">
                        <p>Châtaignes récoltées au total : <strong id="statTotal">0</strong></p>
                        <p>Clics effectués : <strong id="statClics">0</strong></p>
                        <p>Châtaignes dorées attrapées : <strong id="statDorees">0</strong></p>
                        <p>Graines d'Or : <strong id="statGraines">0</strong> (<span id="bonusGraines">+0%</span>)</p>
                    </div>
                    <h3>Trophées</h3>
                    <div id="listeSucces" class="succes-grille"></div>
                </div>

                <!-- Panneau Classement -->
                <div id="panneauTop" class="panneau-interne cache">
                    <div class="entete-panneau">
                        <h2>Top 5 Récolteurs</h2>
                        <button type="button" class="btn-fermer" onclick="fermerPanneaux()">x</button>
                    </div>
                    <button type="button" id="btnMajClassement" class="btn-bois" style="margin-bottom: 12px;">Actualiser</button>
                    <div id="listeClassement">Chargement...</div>
                </div>

                <!-- Panneau Saisons -->
                <div id="panneauHeritage" class="panneau-interne cache">
                    <div class="entete-panneau">
                        <h2>Nouvelle saison</h2>
                        <button type="button" class="btn-fermer" onclick="fermerPanneaux()">x</button>
                    </div>
                    <p class="info-ligne">
                        En lançant une nouvelle saison, ta partie repart à zéro mais tu gagnes
                        <strong id="gainGraines">0</strong> Graine(s) d'Or (+10% de production permanente chacune).
                    </p>
                    <p class="info-ligne">Il faut au moins 100 000 châtaignes récoltées au total.</p>
                    <button type="button" id="btnPrestige" class="btn-bois" disabled>Récolter les Graines d'Or</button>
                </div>
            </div>

            <div class="poutre-h"></div>

            <!-- Menu horizontal en bois en bas -->
            <nav class="menu-bas">
                <button type="button" id="btnOuvrirForet" class="btn-bois actif">Forêt</button>
                <button type="button" id="btnOuvrirStats" class="btn-bois">Carnet</button>
                <button type="button" id="btnOuvrirTop" class="btn-bois">Classement</button>
                <button type="button" id="btnOuvrirHeritage" class="btn-bois">Saisons</button>
                <button type="button" id="btnOuvrirOptions" class="btn-bois">Compte</button>
            </nav>
        </main>

        <!-- PANNEAU DROITE : BOUTIQUE -->
        <aside class="panneau-droite">
            <div id="titreBoutique" class="titre-boutique">Boutique - Terre</div>
            <div class="poutre-h"></div>

            <div class="barre-upgrades">
                <div id="zoneBonus" class="grille-bonus"></div>
                <div id="infoBonus" class="info-bonus cache"></div>
            </div>

            <div class="poutre-h"></div>

            <div class="barre-filtres">
                <div class="filtres-action">
                    <button type="button" id="btnActionAcheter" class="filtre-btn actif">ACHETER</button>
                    <button type="button" id="btnActionVendre" class="filtre-btn">VENDRE</button>
                </div>
                <div class="filtres-qte">
                    <button type="button" id="btnMode1" class="filtre-btn actif">1</button>
                    <button type="button" id="btnMode10" class="filtre-btn">10</button>
                    <button type="button" id="btnMode100" class="filtre-btn">100</button>
                </div>
                <button type="button" id="btnToutAcheterBonus" class="filtre-btn" title="Acheter toutes les améliorations">Tout</button>
            </div>

            <div id="listeBatiments" class="liste-batiments"></div>
        </aside>

    </div>

    <button type="button" id="chataigneDoree" class="chataigne-doree cache" title="Clique vite !">
        <img src="images/chestnut-svgrepo-com.svg" alt="Châtaigne dorée">
    </button>

    <script src="js/data.js"></script>
    <script src="js/calculs.js"></script>
    <script src="js/planetes.js"></script>
    <script src="js/prestige.js"></script>
    <script src="js/succes.js"></script>
    <script src="js/upgrades.js"></script>
    <script src="js/boutique.js"></script>
    <script src="js/doree.js"></script>
    <script src="js/animations.js"></script>
    <script src="js/news.js"></script>
    <script src="js/clairiere.js"></script>
    <script src="js/save.js"></script>
    <script src="js/classement.js"></script>
    <script src="js/interface.js"></script>
    <script src="js/main.js"></script>
</body>
</html>
