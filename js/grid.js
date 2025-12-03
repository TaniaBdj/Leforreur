function createGrid(width, height) {
    const grid = [];

    for (let y = 0; y < height; y++) {
        const row = [];

        for (let x = 0; x < width; x++) {
            const r = Math.random() * 100;
            let type;

            if (r < 65) type = "terre";
            else if (r < 80) type = "roche";
            else if (r < 92) type = "or";
            else type = "diamant";

            row.push({ type, visible: true });
        }

        grid.push(row);
    }

    // Tuile de depart
    const startX = Math.floor(width / 2);
    grid[0][startX] = { type: "vide", visible: false };

    return grid;
}

function addRandomTraps(grid, player, nbPieges) {
    // Enlever seulement les anciens pieges (pas l'or ni les diamants)
    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[0].length; x++) {
            if (grid[y][x].type === "piege") {
                grid[y][x] = { type: "terre", visible: true };
            }
        }
    }

    // Ajouter de nouveaux pieges
    for (let i = 0; i < nbPieges; i++) {
        let trapX, trapY;
        do {
            trapX = Math.floor(Math.random() * grid[0].length);
            trapY = Math.floor(Math.random() * grid.length);
        } while (
            (trapX === player.x && trapY === player.y) || 
            grid[trapY][trapX].type === "roche" ||
            grid[trapY][trapX].type === "or" ||
            grid[trapY][trapX].type === "diamant"
        );

        grid[trapY][trapX] = { type: "piege", visible: true };
    }
}

function getTile(grid, x, y) {
    if (x < 0 || x >= grid[0].length || y < 0 || y >= grid.length) return null;
    return grid[y][x];
}

function setTileEmpty(grid, x, y) {
    grid[y][x] = { type: "vide", visible: false };
}