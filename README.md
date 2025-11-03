15 Puzzle Game

This project is a simple 15 Puzzle Game built using HTML, CSS, and JavaScript.
The goal of the game is to arrange the numbered tiles in order (from 1 to 15) by sliding them into the empty space.

---

🧩 How It Works

- The puzzle consists of 16 tiles (15 numbered + 1 empty).
- Tiles are stored in an array called "tiles".
- The empty tile is represented by "null".
- You can click on any tile that is adjacent (up, down, left, or right) to the empty tile to move it.
- The game checks for a win condition after every move.

---

🧠 Code Overview

"initializeGame()"

Creates a new shuffled game board:

- Generates numbers from 1 to 15.
- Adds a "null" value for the empty space.
- Shuffles the tiles.
- Renders them on the screen.

"shuffle(array)"

Shuffles the tiles randomly using:

array.sort(() => Math.random() - 0.5)

"renderTiles()"

- Clears the current puzzle board.
- Creates a "<div>" for each tile.
- Adds appropriate classes ("tile" or "tile empty").
- Adds click events to movable tiles.
- Renders all tiles inside the main puzzle container.

"moveTile(index)"

- Finds the position of the empty tile.
- Checks if the clicked tile is a valid move (next to the empty one).
- Swaps the clicked tile with the empty tile.
- Re-renders the board and checks for a win condition.

---

🏁 Game Logic Summary

1. Start Game: "initializeGame()" generates and shuffles tiles.
2. Render Board: "renderTiles()" displays them.
3. User Move: Clicking a tile triggers "moveTile()".
4. Check Win: After each move, the program verifies if the tiles are in the correct order.

---

💅 Styling (CSS)

The CSS defines:

- A grid layout for the puzzle board.
- Visual styles for tiles and the empty slot.
- Hover and transition effects for smooth gameplay.

---

🚀 How to Run

1. Clone or download the project files.
2. Open "index.html" in your browser.
3. Start playing the game!

---

📁 File Structure

project/
│
├── index.html       # Game structure
├── style.css        # Game styling
└── script.js        # Game logic

---

🔧 Future Improvements

- Add a move counter and timer.
- Add a “Restart Game” button.
- Add a win animation or popup.
- Improve the shuffle to ensure solvable puzzles.

---
