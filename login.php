<?php
session_start();

if (isset($_SESSION['user'])) {
    header('Location: index.php');
    exit;
}

$erreur = '';
$fichier = 'data/users.json';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $pseudo = trim($_POST['pseudo']);
    $mdp = $_POST['mdp'];

    $users = [];
    if (file_exists($fichier)) {
        $users = json_decode(file_get_contents($fichier), true);
    }

    if ($pseudo == '' || $mdp == '') {
        $erreur = 'Remplis tous les champs.';
    } elseif (isset($_POST['inscription'])) {
        if (isset($users[$pseudo])) {
            $erreur = 'Ce pseudo existe déjà.';
        } else {
            if (!is_dir('data')) {
                mkdir('data');
            }
            $users[$pseudo] = [
                'pseudo' => $pseudo,
                'mdp' => password_hash($mdp, PASSWORD_DEFAULT),
                'partie' => [
                    'chataignes' => 0,
                    'totalChataignes' => 0,
                    'totalClics' => 0,
                    'gants' => 0,
                    'paniers' => 0,
                    'sangliers' => 0,
                    'ecureuils' => 0,
                    'brouettes' => 0,
                    'vergers' => 0,
                    'moulins' => 0,
                    'tracteurs' => 0,
                    'usines' => 0,
                    'bonusGant' => false,
                    'bonusPanier' => false,
                    'bonusSanglier' => false,
                    'bonusEcureuil' => false,
                    'bonusClic' => false,
                    'dorees' => 0,
                    'grainesOr' => 0
                ]
            ];
            file_put_contents($fichier, json_encode($users, JSON_PRETTY_PRINT));
            $_SESSION['user'] = $pseudo;
            header('Location: index.php');
            exit;
        }
    } else {
        if (isset($users[$pseudo]) && password_verify($mdp, $users[$pseudo]['mdp'])) {
            $_SESSION['user'] = $pseudo;
            header('Location: index.php');
            exit;
        } else {
            $erreur = 'Pseudo ou mot de passe incorrect.';
        }
    }
}
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Connexion - Châtaignes Clicker</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bulma@0.8.0/css/bulma.min.css">
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="box login-box">
        <div class="has-text-centered mb-4">
            <img src="images/feuille.svg" alt="Feuille" width="32" style="vertical-align: middle;">
            <img src="images/chestnut-svgrepo-com.svg" alt="Châtaigne" width="56" style="vertical-align: middle;">
            <img src="images/feuille.svg" alt="Feuille" width="32" style="vertical-align: middle; transform: scaleX(-1);">
            <h1 class="title is-4" style="margin-top: 8px;">Châtaignes Clicker</h1>
        </div>

        <?php if ($erreur != ''): ?>
            <div class="notification is-danger is-light"><?= $erreur ?></div>
        <?php endif; ?>

        <form method="POST">
            <div class="field">
                <label class="label">Pseudo</label>
                <input class="input" type="text" name="pseudo" required>
            </div>

            <div class="field">
                <label class="label">Mot de passe</label>
                <input class="input" type="password" name="mdp" required>
            </div>

            <div class="buttons">
                <button type="submit" name="connexion" class="button is-warning">Connexion</button>
                <button type="submit" name="inscription" class="button is-light">Inscription</button>
            </div>
        </form>
    </div>

</body>
</html>
