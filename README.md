
# Tic-Tac-Toe with BFS and DFS

## Part 1C Features

1. **Undo:** The Undo button uses a stack to store previous game states. It restores the board and the current player's turn.

2. **Scoreboard:** The scoreboard keeps track of X wins, O wins, and draws. The scores remain when a new game is started.

3. **Highlight Winning Line:** When a player wins, the three cells that make up the winning line are highlighted.

## Part 1B Written Answers

**1. BFS and DFS visit the same number of states. What is different about the order?**

BFS visits the board states level by level. It checks all states that are one move away before moving on to states that are two moves away. DFS follows one path as far as it can before going back and checking another path.

**2. Why keep a visited Set, and what is stored in it?**

The visited Set prevents the search from processing the same board arrangement more than once. It stores a JSON string representation of each board that has already been visited.

## Project Files

- `testingbfsdfs.js` contains the BFS and DFS search functions and the board conversion function.
- `html-visualizer/index.html` contains the webpage and buttons.
- `html-visualizer/index.js` contains the game logic.
- `html-visualizer/style.css` contains the webpage styling.
- `app.js` contains the separate binary-tree warm-up exercise.

## Running the Project

Open `html-visualizer/index.html` using a local development server that supports JavaScript modules.

Use Start to begin a game. Restart clears the board and starts a new game. Undo reverses the most recent move. Run BFS and Run DFS to search from the current board and display the number of visited states.
