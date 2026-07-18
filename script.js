// Constantes
const MAX_CARDS_PER_COL = 8;
const POSSIBLE_NEW_CARDS = [2, 4, 8, 16, 32, 64];
const GOAL = 2048;

// Estado del juego
let board = [[], [], [], []]; // 4 columnas
let currentCard = 2;
let score = 0;
let isAnimating = false;

// Elementos del DOM
const deckElement = document.getElementById('deck');
const scoreElement = document.getElementById('score');
const columns = document.querySelectorAll('.column');
const resetBtn = document.getElementById('reset-btn');
const playAgainBtn = document.getElementById('play-again-btn');
const modal = document.getElementById('game-over-modal');
const finalScoreElement = document.getElementById('final-score');

// Inicialización
function initGame() {
    board = [[], [], [], []];
    score = 0;
    isAnimating = false;
    updateScore();
    generateNewCard();
    renderBoard();
    modal.classList.add('hidden');
}

// Generar una nueva carta aleatoria
function generateNewCard() {
    const randomIndex = Math.floor(Math.random() * POSSIBLE_NEW_CARDS.length);
    currentCard = POSSIBLE_NEW_CARDS[randomIndex];
    renderDeck();
}

// Crear un elemento visual de carta
function createCardElement(value, inColumn = false) {
    const card = document.createElement('div');
    card.classList.add('card');
    card.classList.add(`val-${value}`);
    if (inColumn) {
        card.classList.add('in-column');
    }
    
    const numberSpan = document.createElement('span');
    numberSpan.classList.add('card-number');
    numberSpan.textContent = value;
    
    card.appendChild(numberSpan);
    return card;
}

// Renderizar la carta en el mazo
function renderDeck() {
    deckElement.innerHTML = '';
    const cardEl = createCardElement(currentCard);
    deckElement.appendChild(cardEl);
    checkGameOver();
}

// Renderizar todo el tablero
function renderBoard() {
    board.forEach((colData, colIndex) => {
        const colEl = columns[colIndex];
        colEl.innerHTML = ''; // Limpiar visualmente
        
        colData.forEach((val, cardIndex) => {
            const cardEl = createCardElement(val, true);
            // Posicionar visualmente. Cada carta se apila encima de la anterior
            // Usaremos 'bottom' con un desplazamiento
            cardEl.style.bottom = `${cardIndex * 45}px`; 
            cardEl.style.zIndex = cardIndex;
            colEl.appendChild(cardEl);
        });
    });
}

// Actualizar puntuación
function updateScore() {
    scoreElement.textContent = score;
}

// Función recursiva para fusionar cartas
async function processMerge(colIndex) {
    const colData = board[colIndex];
    if (colData.length < 2) return;

    const top1 = colData[colData.length - 1];
    const top2 = colData[colData.length - 2];

    if (top1 === top2) {
        isAnimating = true; // Bloquea clics
        
        // Sumar y actualizar
        const newVal = top1 + top2;
        colData.pop(); // Quitar top1
        colData.pop(); // Quitar top2
        colData.push(newVal); // Agregar nueva
        
        score += newVal;
        updateScore();
        
        // Efecto visual: Volvemos a renderizar
        renderBoard();
        
        // Añadir clase de animación a la nueva carta
        const colEl = columns[colIndex];
        const newCardEl = colEl.lastChild;
        if (newCardEl) {
            newCardEl.classList.add('merge-anim');
            // Quitar clase tras animación
            setTimeout(() => {
                newCardEl.classList.remove('merge-anim');
            }, 300);
        }

        // Esperar un poco para ver la animación
        await new Promise(resolve => setTimeout(resolve, 350));

        // Verificar efecto especial 2048
        if (newVal >= GOAL) {
            board[colIndex] = []; // Limpiar columna
            renderBoard();
            await new Promise(resolve => setTimeout(resolve, 300));
        } else {
            // Llamada recursiva por si sigue habiendo fusiones
            await processMerge(colIndex);
        }
        
        isAnimating = false;
    }
}

// Manejar el clic en una columna
async function handleColumnClick(event) {
    if (isAnimating) return;
    
    const colIndex = parseInt(this.getAttribute('data-col'));
    const colData = board[colIndex];

    // Verificar si la columna está llena y NO va a fusionar
    if (colData.length >= MAX_CARDS_PER_COL) {
        const topVal = colData[colData.length - 1];
        if (topVal !== currentCard) {
            // No se puede colocar aquí
            return;
        }
    }

    // Colocar la carta
    colData.push(currentCard);
    renderBoard();
    
    // Procesar fusiones
    isAnimating = true; // temporal
    await processMerge(colIndex);
    isAnimating = false;
    
    // Siguiente carta
    generateNewCard();
}

// Comprobar Condición de Derrota
function checkGameOver() {
    let canPlay = false;
    
    for (let i = 0; i < 4; i++) {
        const colData = board[i];
        if (colData.length < MAX_CARDS_PER_COL) {
            canPlay = true;
            break;
        } else {
            const topVal = colData[colData.length - 1];
            if (topVal === currentCard) {
                canPlay = true;
                break;
            }
        }
    }
    
    if (!canPlay) {
        showGameOver();
    }
}

function showGameOver() {
    finalScoreElement.textContent = score;
    modal.classList.remove('hidden');
}

// Event Listeners
columns.forEach(col => {
    col.addEventListener('click', handleColumnClick);
});

resetBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

// Arrancar
initGame();
