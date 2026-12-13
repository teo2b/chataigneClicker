<?php
session_start();

if (!isset($_SESSION['user'])) {
    exit;
}

$user = $_SESSION['user'];
$fichier = 'data/users.json';
$users = json_decode(file_get_contents($fichier), true);

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $users[$user]['partie'] = $data;
    file_put_contents($fichier, json_encode($users, JSON_PRETTY_PRINT));
    echo 'ok';
} else {
    echo json_encode($users[$user]['partie']);
}
