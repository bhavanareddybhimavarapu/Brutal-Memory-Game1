const grid = document.getElementById('game-grid');
const moveDisplay = document.getElementById('move-count');
const matchDisplay = document.getElementById('match-count');
const bestDisplay = document.getElementById('best-score');
const resetBtn = document.getElementById('reset-btn');

const emojis = ['🐙', '🐙', '🦖', '🦖', '🤡', '🤡', '🍄', '🍄', '🥑', '🥑', '🍕', '🍕'];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let isLockBoard = false;

function initGame() {
    grid.innerHTML = '';
    moves = 0;
    matchedPairs = 0;
    moveDisplay.textContent = moves;
    matchDisplay.textContent = matchedPairs;
    
    // Load Best Score
    const savedBest = localStorage.getItem('bestScore');
    bestDisplay.textContent = savedBest ? savedBest : "—";

    // Shuffle
    const shuffled = [...emojis].sort(() => Math.random() - 0.5);

    // Create Cards
    shuffled.forEach(emoji => {
        const card = document.createElement('div');
        card.classList.add('card', 'hidden');
        card.dataset.value = emoji;
        card.textContent = emoji;
        card.addEventListener('click', flipCard);
        grid.appendChild(card);
    });
}

function flipCard() {
    if (isLockBoard || this === flippedCards[0] || this.classList.contains('matched')) return;

    this.classList.remove('hidden');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        moves++;
        moveDisplay.textContent = moves;
        checkMatch();
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.value === card2.dataset.value) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        matchDisplay.textContent = matchedPairs;
        flippedCards = [];
        
        if (matchedPairs === 6) {
            handleWin();
        }
    } else {
        isLockBoard = true;
        setTimeout(() => {
            card1.classList.add('hidden');
            card2.classList.add('hidden');
            flippedCards = [];
            isLockBoard = false;
        }, 800);
    }
}

function handleWin() {
    // Confetti effect!
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });

    const currentBest = localStorage.getItem('bestScore');
    if (!currentBest || moves < parseInt(currentBest)) {
        localStorage.setItem('bestScore', moves);
        bestDisplay.textContent = moves;
        alert("NEW HIGH SCORE! 🏆");
    } else {
        alert("YOU WON! 🎉");
    }
}

resetBtn.addEventListener('click', initGame);
window.onload = initGame; // Ensures it runs as soon as VS Code opens it