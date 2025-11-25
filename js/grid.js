function createGrid(width, height) {
    const grid = [];

    for (let y = 0; y < height; y++) {
        const row = [];

        for (let x = 0; x < width; x++) {
            const r = Math.random() * 100;
            let type;

            if (r < 60) type = "terre";
            else if (r < 75) type = "roche";
            else if (r < 87) type = "or";
            else if (r < 88) type = "diamant";
            else if (r < 93) type = "champignon"; // 5%
            else type = "piege"; // 7%

            row.push({ type, visible: true });
        }

        grid.push(row);
    }

    // Tuile de départ
    const startX = Math.floor(width / 2);
    grid[0][startX] = { type: "vide", visible: false };

    return grid;
}

function getTile(grid, x, y) {
    if (x < 0 || x >= grid[0].length || y < 0 || y >= grid.length) return null;
    return grid[y][x];
}

function setTileEmpty(grid, x, y) {
    grid[y][x] = { type: "vide", visible: false };
}
