document.addEventListener("DOMContentLoaded", () => {

    // --- AUDIO ----
    const audio = document.getElementById("bg-music");
    document.getElementById("music-on").onclick = () => audio.play();
    document.getElementById("music-off").onclick = () => audio.pause();

    // --- CRÉATION ----
    const grid = createGrid(15, 10);
    const player = createPlayer(grid);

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
// --- AFFICHAGE ---
function updateDisplay(player, grid) {

    const square = document.querySelector(".square");
    square.innerHTML = "";

    // --- Square devient un conteneur centré ---
    square.style.display = "flex";
    square.style.justifyContent = "center";
    square.style.alignItems = "center";
    square.style.padding = "50px";   
       
    square.style.boxSizing = "border-box";

    // --- On crée la vraie grille à l'intérieur ---
    const gridDiv = document.createElement("div");
    gridDiv.style.display = "grid";
    gridDiv.style.gridTemplateColumns = `repeat(${grid[0].length}, 40px)`;
    gridDiv.style.gridTemplateRows = `repeat(${grid.length}, 40px)`;
    gridDiv.style.gap = "0"; // aucune marge entre tuiles
    

    // ---- GENERATION DES TUILES ----
    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[0].length; x++) {

            const tile = grid[y][x];
            const cell = document.createElement("div");
            cell.style.position = "relative";

            // ---- BACKGROUND ----
            const bg = document.createElement("img");
            bg.style.width = "100%";
            bg.style.height = "100%";
            bg.style.position = "absolute";
            bg.style.top = "0";
            bg.style.left = "0";

            bg.src = (tile.type === "roche")
                ? "assets/images/empty.png"
                : "assets/images/groundAndGrass.png";

            // ---- FOREGROUND (items + player) ----
            const fg = document.createElement("img");
            fg.style.width = "100%";
            fg.style.height = "100%";
            fg.style.position = "absolute";
            fg.style.top = "0";
            fg.style.left = "0";

            if (player.x === x && player.y === y) {
                fg.src = "assets/images/player.png";
                if (player.transparent) fg.style.opacity = 0.5;
            }

            else if (!tile.visible) {
                fg.src = "assets/images/ground.png";
            }

            else {
                switch (tile.type) {
                    case "or": fg.src = "assets/images/gold.png"; break;
                    case "diamant": fg.src = "assets/images/diamond.png"; break;
                    case "champignon": fg.src = "assets/images/mushroom.png"; break;
                    case "piege": fg.src = "assets/images/trape.png"; break;
                    default: fg.src = ""; break;
                }
            }

            // Placement dans la cellule
            cell.appendChild(bg);
            cell.appendChild(fg);

            // Ajout à la grille
            gridDiv.appendChild(cell);
        }
    }

    // Ajout de la grille centrée dans square
    square.appendChild(gridDiv);

    // ---- HUD ----
    document.getElementById("score").textContent = player.score;
    document.getElementById("gold").textContent = player.gold;
    document.getElementById("diamond").textContent = player.diamond;

    const hearts = document.querySelectorAll(".heart");
    hearts.forEach((h, i) => h.style.display = i < player.lives ? "inline" : "none");
}



function checkGameOver(player, grid) {
    if (player.lives <= 0 || player.y >= grid.length) {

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
