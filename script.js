const AI = 'B'; // AI plays as Black
const PLAYER = 'W'; // Player plays as White
const EMPTY = '.'; // Empty cell
const MIN = -9999;
const MAX = 9999;

let board = [
    ['.', '.', '.', '.', '.', '.', '.', '.'],
    ['.', '.', '.', '.', '.', '.', '.', '.'],
    ['.', '.', '.', '.', '.', '.', '.', '.'],
    ['.', '.', '.', 'W', 'B', '.', '.', '.'],
    ['.', '.', '.', 'B', 'W', '.', '.', '.'],
    ['.', '.', '.', '.', '.', '.', '.', '.'],
    ['.', '.', '.', '.', '.', '.', '.', '.'],
    ['.', '.', '.', '.', '.', '.', '.', '.']
];

const directions = [
    [-1, -1], [-1, 0], [-1, 1], 
    [0, -1], [0, 1], 
    [1, -1], [1, 0], [1, 1]
];

// Render the board
function renderBoard() {
    let boardHTML = '';
    for (let i = 0; i < 8; i++) {
        boardHTML += '<div class="row">';
        for (let j = 0; j < 8; j++) {
            let cellClass = board[i][j] === AI ? 'black' :
                            board[i][j] === PLAYER ? 'white' : 'empty';
            boardHTML += `<div class="cell ${cellClass}" onclick="playerMove(${i},${j})"></div>`;
        }
        boardHTML += '</div>';
    }
    document.getElementById('game-board').innerHTML = boardHTML;
}

// Check if a move is valid
function isValidMove(row, col, player) {
    if (board[row][col] !== EMPTY) return false;
    let opponent = player === AI ? PLAYER : AI;
    
    for (let [dx, dy] of directions) {
        let x = row + dx, y = col + dy, flipped = false;
        while (x >= 0 && x < 8 && y >= 0 && y < 8 && board[x][y] === opponent) {
            flipped = true;
            x += dx; y += dy;
        }
        if (flipped && x >= 0 && x < 8 && y >= 0 && y < 8 && board[x][y] === player) 
            return true;
    }
    return false;
}

// Apply a move
function applyMove(row, col, player) {
    board[row][col] = player;
    let opponent = player === AI ? PLAYER : AI;

    for (let [dx, dy] of directions) {
        let x = row + dx, y = col + dy;
        let toFlip = [];
        while (x >= 0 && x < 8 && y >= 0 && y < 8 && board[x][y] === opponent) {
            toFlip.push([x, y]);
            x += dx; y += dy;
        }
        if (toFlip.length && x >= 0 && x < 8 && y >= 0 && y < 8 && board[x][y] === player) {
            toFlip.forEach(([fx, fy]) => board[fx][fy] = player);
        }
    }
}

// Minimax with Alpha-Beta Pruning
function minimax(depth, isMax, alpha, beta) {
    if (depth === 3 || !isMoveLeft()) return evaluateBoard();
    
    let best = isMax ? MIN : MAX;

    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            if (isValidMove(i, j, isMax ? AI : PLAYER)) {
                let tempBoard = board.map(row => [...row]);
                applyMove(i, j, isMax ? AI : PLAYER);
                let score = minimax(depth + 1, !isMax, alpha, beta);
                board = tempBoard;
                best = isMax ? Math.max(best, score) : Math.min(best, score);
                if (isMax) alpha = Math.max(alpha, best);
                else beta = Math.min(beta, best);
                if (beta <= alpha) break;
            }
        }
    }
    return best;
}

// AI chooses the best move
function findBestMove() {
    let bestScore = MIN, bestMove = [-1, -1];

    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            if (isValidMove(i, j, AI)) {
                let tempBoard = board.map(row => [...row]);
                applyMove(i, j, AI);
                let moveScore = minimax(0, false, MIN, MAX);
                board = tempBoard;
                if (moveScore > bestScore) {
                    bestScore = moveScore;
                    bestMove = [i, j];
                }
            }
        }
    }
    if (bestMove[0] !== -1) applyMove(bestMove[0], bestMove[1], AI);
}

// Check if any moves are left
function isMoveLeft() {
    return board.some((row, i) => row.some((cell, j) => isValidMove(i, j, PLAYER) || isValidMove(i, j, AI)));
}

// Evaluate board state
function evaluateBoard() {
    return board.flat().reduce((score, cell) => score + (cell === AI ? 1 : cell === PLAYER ? -1 : 0), 0);
}

// Player makes a move
function playerMove(i, j) {
    if (isValidMove(i, j, PLAYER)) {
        applyMove(i, j, PLAYER);
        renderBoard();
        setTimeout(() => { findBestMove(); renderBoard(); }, 500);
    } else {
        alert("Invalid move! Try again.");
    }
}

// Start the game
renderBoard();
