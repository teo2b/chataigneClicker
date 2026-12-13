<?php
session_start();

if (!isset($_SESSION['user'])) {
    exit;
}

$users = json_decode(file_get_contents('data/users.json'), true);
$top = [];

foreach ($users as $u) {
    $top[] = [
        'pseudo' => $u['pseudo'],
        'total' => $u['partie']['totalChataignes']
    ];
}

usort($top, function ($a, $b) {
    return $b['total'] - $a['total'];
});

echo json_encode(array_slice($top, 0, 5));
