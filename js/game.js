document.addEventListener("DOMContentLoaded", () => {

    // --- AUDIO ----
    const audio = document.getElementById("bg-music");
    document.getElementById("music-on").onclick = () => audio.play();
    document.getElementById("music-off").onclick = () => audio.pause();

    // --- CREATION ----
    const grid = createGrid(15, 10);
    const player = createPlayer(grid);

    // --- TIMER ---
    let timeLeft = 60;
    const timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            clearInterval(trapInterval);
            player.lives = 0; 
            checkGameOver(player, grid);
        }
    }, 1000);

    // --- PIEGES QUI CHANGENT DE PLACE ---
    addRandomTraps(grid, player, 10);
    const trapInterval = setInterval(() => {
        addRandomTraps(grid, player, 10);
        updateDisplay(player, grid);
    }, 3000); 

    updateDisplay(player, grid);

    // --- BOUTONS ---
    const btns = document.querySelectorAll(".buttonsection button");

    btns[0].onclick = () => handleMove("gauche");
    btns[1].onclick = () => handleMove("droite");
    btns[2].onclick = () => handleMove("bas");

    function handleMove(dir) {
        movePlayer(player, grid, dir);
        updateDisplay(player, grid);
        checkGameOver(player, grid);
    }
});

// --- AFFICHAGE ---
function updateDisplay(player, grid) {
    const square = document.querySelector(".square");
    square.innerHTML = "";

    // --- Square devient un conteneur centre ---
    square.style.display = "flex";
    square.style.justifyContent = "center";
    square.style.alignItems = "center";
    square.style.padding = "0px";
    square.style.boxSizing = "border-box";

    // --- Creation de la grille ---
    const gridDiv = document.createElement("div");
    gridDiv.classList.add("grid"); // pour CSS

    // Taille dynamique des tuiles
    const squareSize = square.clientWidth; 
    const tileSize = squareSize / grid[0].length; 

    gridDiv.style.gridTemplateColumns = `repeat(${grid[0].length}, ${tileSize}px)`;
    gridDiv.style.gridTemplateRows = `repeat(${grid.length}, ${tileSize}px)`;
    gridDiv.style.gap = "0";
    gridDiv.style.width = "100%";
    gridDiv.style.height = "100%";
    // gridDiv.style.paddingTop = "4rem";


    // --- Generation des tuiles ---
    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[0].length; x++) {
            const tile = grid[y][x];
            const cell = document.createElement("div");
            cell.classList.add("grid-cell"); // pour CSS
            cell.style.position = "relative";

            // ---- BACKGROUND ----
            const bg = document.createElement("img");
            bg.src = tile.type === "roche" ? "assets/images/empty.png" : "assets/images/groundAndGrass.png";
            bg.style.width = "100%";
            bg.style.height = "100%";
            bg.style.position = "absolute";
            bg.style.top = "0";
            bg.style.left = "0";

            // ---- FOREGROUND (items + player) ----
            const fg = document.createElement("img");
            fg.style.width = "100%";
            fg.style.height = "100%";
            fg.style.position = "absolute";
            fg.style.top = "0";
            fg.style.left = "0";

            // Player
            if (player.x === x && player.y === y) {
                fg.src = "assets/images/player.png";
                if (player.transparent) fg.style.opacity = 0.5;
            }
            // Cases non visibles
            else if (!tile.visible) {
                fg.src = "assets/images/ground.png";
            }
            // Objets
            else if (["or", "diamant", "piege"].includes(tile.type)) {
                const assets = {
                    or: "assets/images/gold.png",
                    diamant: "assets/images/diamond.png",
                    piege: "assets/images/trape.png"
                };
                fg.src = assets[tile.type];
            }

            // ---- Ajout des calques a la cellule ----
            cell.appendChild(bg);
            cell.appendChild(fg);

            // ---- Ajout de la cellule a la grille ----
            gridDiv.appendChild(cell);
        }
    }

    // --- Ajout de la grille dans square ---
    square.appendChild(gridDiv);

    // ---- Mise a jour HUD ----
    document.getElementById("score").textContent = player.score;
    document.getElementById("gold").textContent = player.gold;
    document.getElementById("diamond").textContent = player.diamond;

    const hearts = document.querySelectorAll(".heart");
    hearts.forEach((h, i) => (h.style.display = i < player.lives ? "inline" : "none"));
}




function checkGameOver(player, grid) {
    if (player.lives <= 0 || player.y >= grid.length) {

        // Mettre la musique de fond en pause
        const audio = document.getElementById("bg-music");
        audio.pause();

        // Jouer le son de game over
        const gameOverSound = document.getElementById("gameover-sound");
        gameOverSound.play();

        const screen = document.getElementById("gameOverScreen");

        screen.classList.remove("hidden"); 
        screen.classList.add("show");     

       
        setTimeout(() => {
            screen.classList.remove("show"); 
        }, 2000); 

        
        setTimeout(() => {
            screen.classList.add("hidden");
            location.reload();  
        }, 2500); 
    }
}