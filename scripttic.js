document.addEventListener("DOMContentLoaded", () => {
    const board = document.getElementById("board");
    const status = document.getElementById("status");
    const restartBtn = document.getElementById("restart");

    let cells = Array(9).fill(null);
    let currentPlayer = "X";
    let gameOver = false;

    function createBoard() {
        board.innerHTML = "";
        cells.forEach((cell, index) => {
            const cellElement = document.createElement("div");
            cellElement.classList.add("cell");
            cellElement.dataset.index = index;
            cellElement.textContent = cell || "";
            cellElement.addEventListener("click", () => handleMove(index));
            board.appendChild(cellElement);
        });
    }

    function handleMove(index) {
        if (!cells[index] && !gameOver) {
            cells[index] = currentPlayer;
            createBoard();
            if (checkWinner()) {
                status.textContent = `${currentPlayer} Wins! 🎉`;
                gameOver = true;
                return;
            }
            if (!cells.includes(null)) {
                status.textContent = "It's a Draw! 😐";
                gameOver = true;
                return;
            }
            currentPlayer = "O";
            status.textContent = "AI's Turn (O)";
            setTimeout(aiMove, 500);
        }
    }

    function aiMove() {
        if (gameOver) return;
        let bestMove = minimax(cells, "O").index;
        cells[bestMove] = "O";
        createBoard();
        if (checkWinner()) {
            status.textContent = "AI Wins! 🤖";
            gameOver = true;
            return;
        }
        if (!cells.includes(null)) {
            status.textContent = "It's a Draw! 😐";
            gameOver = true;
            return;
        }
        currentPlayer = "X";
        status.textContent = "Your Turn (X)";
    }

    function checkWinner() {
        const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        return winPatterns.some(pattern => {
            const [a, b, c] = pattern;
            return cells[a] && cells[a] === cells[b] && cells[a] === cells[c];
        });
    }

    function minimax(newBoard, player) {
        const availableSpots = newBoard.map((cell, index) => cell === null ? index : null).filter(val => val !== null);

        if (checkWin(newBoard, "X")) return { score: -10 };
        if (checkWin(newBoard, "O")) return { score: 10 };
        if (availableSpots.length === 0) return { score: 0 };

        let moves = [];
        for (let i = 0; i < availableSpots.length; i++) {
            let move = {};
            move.index = availableSpots[i];
            newBoard[availableSpots[i]] = player;

            if (player === "O") {
                move.score = minimax(newBoard, "X").score;
            } else {
                move.score = minimax(newBoard, "O").score;
            }
            newBoard[availableSpots[i]] = null;
            moves.push(move);
        }

        let bestMove;
        if (player === "O") {
            let bestScore = -Infinity;
            for (let i = 0; i < moves.length; i++) {
                if (moves[i].score > bestScore) {
                    bestScore = moves[i].score;
                    bestMove = i;
                }
            }
        } else {
            let bestScore = Infinity;
            for (let i = 0; i < moves.length; i++) {
                if (moves[i].score < bestScore) {
                    bestScore = moves[i].score;
                    bestMove = i;
                }
            }
        }
        return moves[bestMove];
    }

    function checkWin(board, player) {
        return [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(pattern =>
            pattern.every(index => board[index] === player)
        );
    }

    restartBtn.addEventListener("click", () => {
        cells = Array(9).fill(null);
        currentPlayer = "X";
        gameOver = false;
        status.textContent = "Your Turn (X)";
        createBoard();
    });

    createBoard();
});
