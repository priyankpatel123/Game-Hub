document.addEventListener('DOMContentLoaded', () => {
    const board = document.getElementById('board');
    const turnsDisplay = document.getElementById('turns');
    const pairsDisplay = document.getElementById('pairs');
    const messageDisplay = document.getElementById('message');
    const restartButton = document.getElementById('restart');
   
    let deck = [];
    let revealed = [];
    let selectedCards = [];
    let pairsFound = 0;
    let turns = 0;
    let canPlay = true;
   
    // Initialize game
    function initGame() {
        // Create deck
        deck = [];
        for (let i = 1; i <= 5; i++) {
            deck.push(i);
            deck.push(i);
        }
       
        // Shuffle deck
        shuffleDeck(deck);
       
        // Reset game state
        revealed = new Array(10).fill(false);
        selectedCards = [];
        pairsFound = 0;
        turns = 0;
        canPlay = true;
       
        // Update displays
        turnsDisplay.textContent = turns;
        pairsDisplay.textContent = `${pairsFound}/5`;
        messageDisplay.className = 'message';
       
        // Create board
        board.innerHTML = '';
        deck.forEach((value, index) => {
            const card = document.createElement('div');
            card.className = 'card hidden';
            card.dataset.index = index;
            card.dataset.value = value;
            card.addEventListener('click', handleCardClick);
            board.appendChild(card);
        });
    }
   
    // Shuffle function (same as before)
    function shuffleDeck(deck) {
        for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [deck[i], deck[j]] = [deck[j], deck[i]];
        }
    }
   
    // Handle card clicks
    function handleCardClick(e) {
        if (!canPlay) return;
       
        const card = e.target;
        const index = parseInt(card.dataset.index);
       
        // Don't allow selecting already revealed cards or the same card twice
        if (revealed[index] || selectedCards.includes(index)) return;
       
        // Reveal card
        card.classList.remove('hidden');
        card.textContent = card.dataset.value;
        selectedCards.push(index);
       
        // Check for match when two cards are selected
        if (selectedCards.length === 2) {
            turns++;
            turnsDisplay.textContent = turns;
           
            const card1 = document.querySelector(`.card[data-index="${selectedCards[0]}"]`);
            const card2 = document.querySelector(`.card[data-index="${selectedCards[1]}"]`);
           
            if (card1.dataset.value === card2.dataset.value) {
                // Match found
                pairsFound++;
                pairsDisplay.textContent = `${pairsFound}/5`;
               
                card1.classList.add('matched');
                card2.classList.add('matched');
                revealed[selectedCards[0]] = true;
                revealed[selectedCards[1]] = true;
               
                showMessage('✅ Match found!', 'success');
               
                if (pairsFound === 5) {
                    showMessage(`🎉 Congratulations! You completed the game in ${turns} turns.`, 'success');
                }
               
                selectedCards = [];
            } else {
                // No match
                canPlay = false;
                showMessage('❌ No match. Try again!', 'error');
               
                setTimeout(() => {
                    card1.classList.add('hidden');
                    card2.classList.add('hidden');
                    card1.textContent = '';
                    card2.textContent = '';
                    selectedCards = [];
                    canPlay = true;
                }, 1000);
            }
        }
    }
   
    // Show message
    function showMessage(text, type) {
        messageDisplay.textContent = text;
        messageDisplay.className = `message show ${type}`;
    }
   
    // Restart game
    restartButton.addEventListener('click', initGame);
   
    // Start the game
    initGame();
});