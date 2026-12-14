
/*
BFS and DFS visit the same number of unique reachable Tic-Tac-Toe
board states, but they visit them in a different order.

BFS visits states level by level. DFS follows one path as far as
possible before going back and checking another path.

The visited Set prevents the search from processing the same board
more than once. It stores a JSON string representation of each board
that has already been visited.
*/

export function toSearchBoard(board2D) {
    return board2D.flat().map(cell => {
        if (cell === "") {
            return null;
        }

        return cell.toLowerCase();
    });
}

export function getNextState(board, player) {
    const states = [];

    for (let i = 0; i < 9; i++) {
        if (board[i] === null) {
            const next = [...board];
            next[i] = player;
            states.push(next);
        }
    }

    return states;
}

export function getNextPlayer(board) {
    const xCount = board.filter(cell => cell === "x").length;
    const oCount = board.filter(cell => cell === "o").length;

    return xCount === oCount ? "x" : "o";
}

export function isGameOver(board) {
    const wins = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    const winner = wins.some(([a, b, c]) =>
        board[a] !== null &&
        board[a] === board[b] &&
        board[b] === board[c]
    );

    return winner || board.every(cell => cell !== null);
}

export function bfs(startboard) {
    const queue = [[...startboard]];
    const visited = new Set();
    let head = 0;

    while (head < queue.length) {
        const board = queue[head++];
        const key = JSON.stringify(board);

        if (visited.has(key)) {
            continue;
        }

        visited.add(key);

        if (isGameOver(board)) {
            continue;
        }

        const player = getNextPlayer(board);
        queue.push(...getNextState(board, player));
    }

    return visited.size;
}

export function dfs(startboard) {
    const stack = [[...startboard]];
    const visited = new Set();

    while (stack.length > 0) {
        const board = stack.pop();
        const key = JSON.stringify(board);

        if (visited.has(key)) {
            continue;
        }

        visited.add(key);

        if (isGameOver(board)) {
            continue;
        }

        const player = getNextPlayer(board);
        stack.push(...getNextState(board, player));
    }

    return visited.size;
}

