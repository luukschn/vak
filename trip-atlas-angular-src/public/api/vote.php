<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

const DB_PATH = '/var/www/vhosts/default/private/votes.sqlite';
const VALID_CHOICES = [1, 2];
const VALID_SLUGS = [
    'alpine-loop', 'slow-scandinavia', 'nature-cycling', 'france-loire',
    'italian-riviera', 'slovenia', 'transylvania',
    'scottish-highlands', 'grape-harvest', 'fontainebleau-bouldering', 'girona-cycling',
];

function db(): PDO
{
    $pdo = new PDO('sqlite:' . DB_PATH);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->exec('CREATE TABLE IF NOT EXISTS votes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT NOT NULL,
        voter_id TEXT NOT NULL,
        choice INTEGER NOT NULL,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(slug, voter_id)
    )');
    return $pdo;
}

function tally(PDO $pdo, string $slug): array
{
    $stmt = $pdo->prepare('SELECT choice, COUNT(*) AS n FROM votes WHERE slug = :slug GROUP BY choice');
    $stmt->execute(['slug' => $slug]);
    $counts = [1 => 0, 2 => 0];
    foreach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $row) {
        $counts[(int) $row['choice']] = (int) $row['n'];
    }
    return $counts;
}

function myVote(PDO $pdo, string $slug, string $voterId): ?int
{
    $stmt = $pdo->prepare('SELECT choice FROM votes WHERE slug = :slug AND voter_id = :voter_id');
    $stmt->execute(['slug' => $slug, 'voter_id' => $voterId]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    return $row ? (int) $row['choice'] : null;
}

function fail(int $status, string $message): never
{
    http_response_code($status);
    echo json_encode(['error' => $message]);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];

try {
    $pdo = db();
} catch (Throwable $e) {
    fail(500, 'database unavailable');
}

if ($method === 'GET') {
    $slug = isset($_GET['slug']) ? trim((string) $_GET['slug']) : '';
    if (!in_array($slug, VALID_SLUGS, true)) {
        fail(400, 'invalid slug');
    }
    $voterId = isset($_GET['voterId']) ? trim((string) $_GET['voterId']) : '';
    $mine = $voterId !== '' ? myVote($pdo, $slug, $voterId) : null;
    echo json_encode(['slug' => $slug, 'counts' => tally($pdo, $slug), 'mine' => $mine]);
    exit;
}

if ($method === 'POST') {
    $body = json_decode((string) file_get_contents('php://input'), true);
    $slug = isset($body['slug']) ? trim((string) $body['slug']) : '';
    $voterId = isset($body['voterId']) ? trim((string) $body['voterId']) : '';
    $choice = isset($body['choice']) ? (int) $body['choice'] : 0;

    if (!in_array($slug, VALID_SLUGS, true)) {
        fail(400, 'invalid slug');
    }
    if ($voterId === '' || strlen($voterId) > 100) {
        fail(400, 'invalid voterId');
    }
    if (!in_array($choice, VALID_CHOICES, true)) {
        fail(400, 'invalid choice');
    }

    $stmt = $pdo->prepare(
        'INSERT INTO votes (slug, voter_id, choice) VALUES (:slug, :voter_id, :choice)
         ON CONFLICT(slug, voter_id) DO UPDATE SET choice = excluded.choice, created_at = CURRENT_TIMESTAMP'
    );
    $stmt->execute(['slug' => $slug, 'voter_id' => $voterId, 'choice' => $choice]);

    echo json_encode(['slug' => $slug, 'counts' => tally($pdo, $slug), 'mine' => $choice]);
    exit;
}

fail(405, 'method not allowed');
