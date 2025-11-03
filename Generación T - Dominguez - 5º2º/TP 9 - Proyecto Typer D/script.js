const words = [
    'californication', 'plataforma5', 'black', 'summer', 'flea',
    'aeroplane', 'peppers', 'unlimited', 'arcadium', 'love',
    'getaway', 'stadium', 'quixoticelixer', 'quarter', 'snow',
    'dylan', 'zephyr', 'funky', 'chili'
];

let palabraAleatoria;
let time = 10;
let score = 0;
let interval;

const wordDOM = document.getElementById('word');
const inputDOM = document.getElementById('input');
const timeDOM = document.getElementById('time');
const scoreDOM = document.getElementById('score');
const endGameContainer = document.getElementById('end-game-container');
const mainContainer = document.querySelector('.main');

function randomWords() {
    const randomIndex = Math.floor(Math.random() * words.length);
    return words[randomIndex];
}

function addToDOM() {
    palabraAleatoria = randomWords();
    wordDOM.textContent = palabraAleatoria;
}

inputDOM.addEventListener('input', (e) => {
    const palabraIngresada = e.target.value.trim();
    if (palabraIngresada === palabraAleatoria) {
        score++;
        updateScore();
        time += 3;
        inputDOM.value = '';
        addToDOM();
    }
});

function actualizarTiempo() {
    interval = setInterval(() => {
        time--;
        timeDOM.textContent = time;
        if (time <= 0) {
            clearInterval(interval);
            gameOver();
        }
    }, 1000);
}

function updateScore() {
    scoreDOM.textContent = score;
}

function gameOver() {
    mainContainer.style.display = 'none';
    endGameContainer.style.display = 'block';
    endGameContainer.innerHTML = `
        <h1>¡Se terminó el tiempo!</h1>
        <p>Tu puntaje final: ${score}</p>
        <button onclick="restartGame()">Volver a jugar</button>
    `;
}

function restartGame() {
    score = 0;
    time = 10;
    updateScore();
    timeDOM.textContent = time;
    inputDOM.value = '';
    addToDOM();
    mainContainer.style.display = 'block';
    endGameContainer.style.display = 'none';
    clearInterval(interval);
    actualizarTiempo();
}

addToDOM();
actualizarTiempo();