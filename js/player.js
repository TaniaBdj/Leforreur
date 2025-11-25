function createPlayer(grid) {
    return {
        x: Math.floor(grid[0].length / 2),
        y: 0,
        score: 0,
        lives: 3,
        gold: 0,
        diamond: 0,
        doublePoints: false,
        transparent: false
    };
}

function movePlayer(player, grid, direction) {
    let newX = player.x;
    let newY = player.y;

    if (direction === "gauche") newX--;
    if (direction === "droite") newX++;
    if (direction === "bas") newY++;

    // SORTIE PAR LE BAS = MORT
    if (newY >= grid.length) {
        player.lives = 0;
        return;
    }

    const tile = getTile(grid, newX, newY);
    if (!tile) return;          // mur hors grille
    if (tile.type === "roche") return; // roche = bloqué

    player.x = newX;
    player.y = newY;
    applyTileEffect(player, tile);

    setTileEmpty(grid, newX, newY);
}

function applyTileEffect(player, tile) {
    let points = 0;
    switch(tile.type) {
        case 'terre': points = -50; break;
        case 'or': points = 100; player.gold += 1; break;
        case 'diamant': points = 1000; player.diamond += 1; break;
        case 'champignon':
            player.doublePoints = true; // active le double pour le futur
            points = 0;                 // pas de points immédiats
            break;
        case 'piege': player.lives -= 1; player.transparent = true; break;
        case 'vide': points = -10; break;
    }

    // double les points si actif
    points = player.doublePoints ? points * 2 : points;

    player.score += points;
}
