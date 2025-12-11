const gameForm = document.getElementById("gameForm");
const gameList = document.getElementById("gameList");

let games = JSON.parse(localStorage.getItem("games")) || [];
renderGames();
gameForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const genre = document.getElementById("genre").value;

    const newGame = {
        id: Date.now(),
        title,
        genre
    };

    games.push(newGame);
    saveGames();
    renderGames();

    gameForm.reset();
});
function saveGames() {
    localStorage.setItem("games", JSON.stringify(games));
}
function renderGames() {
    gameList.innerHTML = "";

    games.forEach((game) => {
        const card = document.createElement("div");
        card.classList.add("game-card");

        card.innerHTML = `
            <div class="game-info">
                <strong>${game.title}</strong><br>
                <span>${game.genre}</span>
            </div>

            <div class="game-actions">
                <button class="btn-edit" onclick="editGame(${game.id})">Editar</button>
                <button class="btn-delete" onclick="deleteGame(${game.id})">Excluir</button>
            </div>
        `;

        gameList.appendChild(card);
    });
}
function editGame(id) {
    const game = games.find(g => g.id === id);

    const newTitle = prompt("Novo título:", game.title);
    const newGenre = prompt("Novo gênero:", game.genre);

    if (newTitle && newGenre) {
        game.title = newTitle;
        game.genre = newGenre;
        saveGames();
        renderGames();
    }
}
function deleteGame(id) {
    games = games.filter(g => g.id !== id);
    saveGames();
    renderGames();
}
