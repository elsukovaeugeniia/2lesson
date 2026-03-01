import "./css/style.css";
import goblinImg from './img/goblin.png';

// Класс GameField — создание и управление игровым полем
class GameField {
  constructor(size) {
    this.size = size;
    this.cells = [];
    this.createField();
  }

  createField() {
    const gameField = document.getElementById('game-field');
    for (let i = 0; i < this.size * this.size; i++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      gameField.append(cell);
      this.cells.push(cell);
    }
  }

  getRandomCell() {
    return this.cells[Math.floor(Math.random() * this.cells.length)];
  }
}

// Класс Goblin — управление появлением и исчезновением гоблина
class Goblin {
  constructor(imgSrc) {
    this.img = document.createElement('img');
    this.img.className = 'character';
    this.img.src = imgSrc;
    this.img.alt = 'Гоблин';
  }

  show(cell) {
    cell.append(this.img);
  }

  hide() {
    this.img.remove();
  }
}

// Класс GameLogic — основная логика игры (счёт, завершение, таймер)
class GameLogic {
  constructor(gameField, goblin) {
    this.gameField = gameField;
    this.goblin = goblin;
    this.score = 0;
    this.misses = 0;
    this.maxMisses = 5;
    this.intervalId = null;
    this.createScoreElement();
  }

  createScoreElement() {
    const scoreElement = document.createElement('div');
    scoreElement.id = 'score';
    scoreElement.style.cssText = `
      position: absolute;
      top: 10px;
      left: 50%;
      transform: translateX(-50%);
      font-size: 24px;
      color: white;
    `;
    scoreElement.textContent = `Счёт: ${this.score}`;
    document.body.appendChild(scoreElement);
  }

  updateScore() {
    document.getElementById('score').textContent = `Счёт: ${this.score}`;
  }

  start() {
    this.intervalId = setInterval(() => this.showGoblin(), 1000);
  }

  showGoblin() {
    const cell = this.gameField.getRandomCell();
    this.goblin.show(cell);
    setTimeout(() => this.goblin.hide(), 1000);
  }

  handleClick(cell) {
    if (cell.contains(this.goblin.img)) {
      this.score++;
      this.updateScore();
      this.goblin.hide();
    } else {
      this.misses++;
      if (this.misses >= this.maxMisses) {
        this.endGame();
      }
    }
  }

  endGame() {
    clearInterval(this.intervalId);
    alert(`Игра окончена! Ваш счёт: ${this.score}`);
    document.getElementById('score').remove();
  }
}

// Инициализация игры
const FIELD_SIZE = 4;
const gameField = new GameField(FIELD_SIZE);
const goblin = new Goblin(goblinImg);
const gameLogic = new GameLogic(gameField, goblin);

// Добавляем обработчик кликов на все ячейки
gameField.cells.forEach(cell => {
  cell.addEventListener('click', () => gameLogic.handleClick(cell));
});

gameLogic.start();