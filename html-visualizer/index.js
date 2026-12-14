
import { bfs, dfs, toSearchBoard } from "../testingbfsdfs.js";

class GameState {
    constructor() {
        this.reset();
    }

    reset() {
        this.count = 0;
        this.board = [
            ["", "", ""],
            ["", "", ""],
            ["", "", ""]
        ];
        this.whichPlayer = "X";
    }

    makeMove(row, col) {
        if (this.board[row][col] !== "") {
            return false;
        }

        this.board[row][col] = this.whichPlayer;
        this.count++;
        this.whichPlayer = this.whichPlayer === "X" ? "O" : "X";
        return true;
    }

    checkWinner() {
        const b = this.board;

        for (let i = 0; i < 3; i++) {
            if (b[i][0] && b[i][0] === b[i][1] && b[i][1] === b[i][2]) {
                return b[i][0];
            }

            if (b[0][i] && b[0][i] === b[1][i] && b[1][i] === b[2][i]) {
                return b[0][i];
            }
        }

        if (b[0][0] && b[0][0] === b[1][1] && b[1][1] === b[2][2]) {
            return b[0][0];
        }

        if (b[0][2] && b[0][2] === b[1][1] && b[1][1] === b[2][0]) {
            return b[0][2];
        }

        return null;
    }

    getCurrentPlayer() {
        return this.whichPlayer;
    }

    getBoard() {
        return this.board;
    }

    getCount() {
        return this.count;
    }

    restore(snapshot) {
        this.board = snapshot.board.map(row => [...row]);
        this.count = snapshot.count;
        this.whichPlayer = snapshot.whichPlayer;
    }
}

const game = new GameState();

const boardElement = document.querySelector(".board");
const cells = [...document.querySelectorAll(".board td")];
const statusElement = document.querySelector("#status");

const scores = {
    X: 0,
    O: 0,
    draws: 0
};

const moveHistory = [];

let gameStarted = false;
let gameOver = false;
let recordedResult = null;

const winningLines = [
    [[0, 0], [0, 1], [0, 2]],
    [[1, 0], [1, 1], [1, 2]],
    [[2, 0], [2, 1], [2, 2]],
    [[0, 0], [1, 0], [2, 0]],
    [[0, 1], [1, 1], [2, 1]],
    [[0, 2], [1, 2], [2, 2]],
    [[0, 0], [1, 1], [2, 2]],
    [[0, 2], [1, 1], [2, 0]]
];

function findWinningLine() {
    const board = game.getBoard();

    return winningLines.find(line => {
        const [first, second, third] =
            line.map(([row, col]) => board[row][col]);

        return first !== "" && first === second && second === third;
    }) || null;
}

function renderBoard(winningLine = null) {
    cells.forEach(cell => {
        const row = Number(cell.dataset.row);
        const col = Number(cell.dataset.col);

        cell.textContent = game.getBoard()[row][col];
        cell.classList.remove("winning-cell");
    });

    if (winningLine) {
        winningLine.forEach(([row, col]) => {
            const cell = cells.find(item =>
                Number(item.dataset.row) === row &&
                Number(item.dataset.col) === col
            );

            if (cell) {
                cell.classList.add("winning-cell");
            }
        });
    }
}

function renderScores() {
    document.querySelector("#x-score").textContent = scores.X;
    document.querySelector("#o-score").textContent = scores.O;
    document.querySelector("#draw-score").textContent = scores.draws;
}

function updateTurnStatus() {
    statusElement.textContent = `Turn: ${game.getCurrentPlayer()}`;
}

function startNewGame() {
    game.reset();
    moveHistory.length = 0;
    gameStarted = true;
    gameOver = false;
    recordedResult = null;

    renderBoard();
    updateTurnStatus();
}

function saveState() {
    moveHistory.push({
        board: game.getBoard().map(row => [...row]),
        count: game.getCount(),
        whichPlayer: game.getCurrentPlayer()
    });
}

function recordGameResult(result) {
    if (result === "X" || result === "O") {
        scores[result]++;
    } else {
        scores.draws++;
    }

    recordedResult = result;
    renderScores();
}

function handleMove(row, col) {
    if (!gameStarted || gameOver) {
        return;
    }

    if (game.getBoard()[row][col] !== "") {
        return;
    }

    saveState();
    game.makeMove(row, col);

    const winner = game.checkWinner();

    if (winner) {
        gameOver = true;
        renderBoard(findWinningLine());
        statusElement.textContent = `${winner} wins!`;
        recordGameResult(winner);
        return;
    }

    if (game.getCount() === 9) {
        gameOver = true;
        renderBoard();
        statusElement.textContent = "It's a draw!";
        recordGameResult("draw");
        return;
    }

    renderBoard();
    updateTurnStatus();
}

boardElement.addEventListener("click", event => {
    const cell = event.target.closest("td");

    if (!cell || !boardElement.contains(cell)) {
        return;
    }

    handleMove(
        Number(cell.dataset.row),
        Number(cell.dataset.col)
    );
});

document.querySelector("#start-button").addEventListener("click", startNewGame);

document.querySelector("#restart-button").addEventListener("click", startNewGame);

document.querySelector("#undo-button").addEventListener("click", () => {
    if (!gameStarted || moveHistory.length === 0) {
        return;
    }

    if (recordedResult !== null) {
        if (recordedResult === "X" || recordedResult === "O") {
            scores[recordedResult]--;
        } else {
            scores.draws--;
        }

        recordedResult = null;
        renderScores();
    }

    const previousState = moveHistory.pop();

    game.restore(previousState);
    gameOver = false;

    renderBoard();
    updateTurnStatus();
});

document.querySelector("#bfs-button").addEventListener("click", () => {
    const count = bfs(toSearchBoard(game.getBoard()));

    document.querySelector("#bfs-result").textContent =
        `BFS visited states: ${count}`;
});

document.querySelector("#dfs-button").addEventListener("click", () => {
    const count = dfs(toSearchBoard(game.getBoard()));

    document.querySelector("#dfs-result").textContent =
        `DFS visited states: ${count}`;
});

renderBoard();
renderScores();
