const words = [
  'californication', 'plataforma5', 'black', 'summer', 'flea',
  'aeroplane', 'peppers', 'unlimited', 'arcadium', 'love',
  'getaway', 'stadium', 'quixoticelixer', 'quarter', 'snow',
  'dylan', 'zephyr', 'funky', 'chili'
];

const wordEl = document.getElementById('word');
const inputEl = document.getElementById('input');
const timeEl = document.getElementById('time');
const scoreEl = document.getElementById('score');
const endGameEl = document.getElementById('end-game-container');
const mainContainer = document.querySelector('.main');

let palabraAleatoria;
let score = 0;
let time = 10;

function randomWords() {
  return words[Math.floor(Math.random() * words.length)];
}

function addToDOM() {
  palabraAleatoria = randomWords();
  wordEl.textContent = palabraAleatoria;
}

inputEl.addEventListener('input', e => {
  const palabraIngresada = e.target.value.trim();

  if (palabraIngresada === palabraAleatoria) {
    addToDOM();
    updateScore();
    e.target.value = '';
    time += 3;
    updateTimeDisplay();
  }
});

function updateTimeDisplay() {
  timeEl.textContent = `${time}s`;
}

const timeInterval = setInterval(actualizarTiempo, 1000);

function actualizarTiempo() {
  time--;
  updateTimeDisplay();

  if (time === 0) {
    clearInterval(timeInterval);
    gameOver();
  }
}

function updateScore() {
  score++;
  scoreEl.textContent = score;
}

function gameOver() {
  mainContainer.style.display = 'none';
  endGameEl.style.display = 'block';

  endGameEl.innerHTML = `
    <h2>⏰ ¡Se acabó el tiempo!</h2>
    <p>Tu puntaje final: <strong>${score}</strong></p>
    <button onclick="location.reload()">Jugar de nuevo</button>
  `;
}

addToDOM();
updateTimeDisplay();