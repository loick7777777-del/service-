'use strict';
document.addEventListener('DOMContentLoaded', () => {
  // Easter Egg - Jeux cachés avec le logo
  let logoClickCount = 0;
  let logoClickTimer = null;
  const logo = document.querySelector('.logo-img');
  
  if (logo) {
    logo.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Reset timer
      clearTimeout(logoClickTimer);
      
      logoClickCount++;
      
      // Effet visuel sur le logo
      logo.style.transform = 'scale(1.1) rotate(5deg)';
      setTimeout(() => {
        logo.style.transform = '';
      }, 200);
      
      // Si 7 clics en 3 secondes
      if (logoClickCount === 7) {
        logoClickCount = 0;
        showGameSelector();
      }
      
      // Reset après 3 secondes
      logoClickTimer = setTimeout(() => {
        logoClickCount = 0;
      }, 3000);
    });
  }
  
  // Fonction pour afficher le sélecteur de jeux
  function showGameSelector() {
    // Créer l'overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.95);
      z-index: 10000;
      display: flex;
      justify-content: center;
      align-items: center;
      animation: fadeIn 0.3s ease;
    `;
    
    // Contenu du sélecteur
    const content = document.createElement('div');
    content.style.cssText = `
      background: linear-gradient(135deg, #1a1a2e, #16213e);
      border: 2px solid #c9a84c;
      border-radius: 20px;
      padding: 40px;
      max-width: 500px;
      width: 90%;
      text-align: center;
      color: white;
      box-shadow: 0 20px 60px rgba(201, 168, 76, 0.3);
    `;
    
    content.innerHTML = `
      <h2 style="font-family: 'Playfair Display', serif; font-size: 2rem; margin-bottom: 20px; color: #c9a84c;">
        🎮 Easter Egg Activé !
      </h2>
      <p style="margin-bottom: 30px; opacity: 0.9;">
        Choisissez votre jeu :
      </p>
      <div style="display: grid; gap: 15px;">
        <button onclick="startSnakeGame()" style="
          background: linear-gradient(135deg, #c9a84c, #f4e4bc);
          color: #1a1a2e;
          border: none;
          padding: 15px 30px;
          border-radius: 10px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
          🐍 Serpent Classique
        </button>
        <button onclick="startMemoryGame()" style="
          background: linear-gradient(135deg, #c9a84c, #f4e4bc);
          color: #1a1a2e;
          border: none;
          padding: 15px 30px;
          border-radius: 10px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
          🧠 Mémoire
        </button>
        <button onclick="startPongGame()" style="
          background: linear-gradient(135deg, #c9a84c, #f4e4bc);
          color: #1a1a2e;
          border: none;
          padding: 15px 30px;
          border-radius: 10px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
          🏓 Pong
        </button>
        <button onclick="closeGameSelector()" style="
          background: transparent;
          color: #c9a84c;
          border: 1px solid #c9a84c;
          padding: 10px 20px;
          border-radius: 10px;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 10px;
        " onmouseover="this.style.background='rgba(201, 168, 76, 0.1)'" onmouseout="this.style.background='transparent'">
          Fermer
        </button>
      </div>
    `;
    
    overlay.appendChild(content);
    document.body.appendChild(overlay);
    
    // Fermer avec Echap
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        closeGameSelector();
        document.removeEventListener('keydown', handleEscape);
      }
    };
    document.addEventListener('keydown', handleEscape);
    
    // Fermer en cliquant sur l'overlay
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeGameSelector();
      }
    });
    
    window.closeGameSelector = () => {
      overlay.style.animation = 'fadeOut 0.3s ease';
      setTimeout(() => {
        document.body.removeChild(overlay);
      }, 300);
      document.removeEventListener('keydown', handleEscape);
    };
  }
  
  // Fonctions pour démarrer les jeux
  window.startSnakeGame = () => {
    closeGameSelector();
    createSnakeGame();
  };
  
  window.startMemoryGame = () => {
    closeGameSelector();
    createMemoryGame();
  };
  
  window.startPongGame = () => {
    closeGameSelector();
    createPongGame();
  };
  
  // Jeu du Serpent - Amélioré
  window.createSnakeGame = () => {
    const gameOverlay = document.createElement('div');
    gameOverlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.95);
      z-index: 10000;
      display: flex;
      justify-content: center;
      align-items: center;
    `;
    
    gameOverlay.innerHTML = `
      <div style="text-align: center;">
        <h2 style="color: #c9a84c; font-family: 'Playfair Display', serif; margin-bottom: 20px;">
          🐍 Serpent Classique
        </h2>
        <canvas id="snakeCanvas" width="400" height="400" style="border: 2px solid #c9a84c; background: #1a1a2e; max-width: 90vw; max-height: 90vw;"></canvas>
        <div style="margin-top: 20px; color: white;">
          <p>Score: <span id="snakeScore">0</span> | Meilleur: <span id="snakeHighScore">0</span></p>
          <p style="font-size: 0.9rem; opacity: 0.7;">Flèches ou flèches tactiles | Espace pour pause</p>
        </div>
        <div id="snakeControls" style="display: grid; grid-template-columns: repeat(3, 60px); gap: 10px; justify-content: center; margin: 20px auto;">
          <div></div>
          <button data-direction="up" style="
            background: linear-gradient(135deg, #c9a84c, #f4e4bc);
            color: #1a1a2e;
            border: none;
            width: 60px;
            height: 60px;
            border-radius: 10px;
            font-size: 1.5rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
          ">↑</button>
          <div></div>
          <button data-direction="left" style="
            background: linear-gradient(135deg, #c9a84c, #f4e4bc);
            color: #1a1a2e;
            border: none;
            width: 60px;
            height: 60px;
            border-radius: 10px;
            font-size: 1.5rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
          ">←</button>
          <button data-direction="down" style="
            background: linear-gradient(135deg, #c9a84c, #f4e4bc);
            color: #1a1a2e;
            border: none;
            width: 60px;
            height: 60px;
            border-radius: 10px;
            font-size: 1.5rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
          ">↓</button>
          <button data-direction="right" style="
            background: linear-gradient(135deg, #c9a84c, #f4e4bc);
            color: #1a1a2e;
            border: none;
            width: 60px;
            height: 60px;
            border-radius: 10px;
            font-size: 1.5rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
          ">→</button>
        </div>
        <button id="snakeRestart" style="
          background: transparent;
          color: #c9a84c;
          border: 1px solid #c9a84c;
          padding: 10px 20px;
          border-radius: 10px;
          margin: 10px;
          cursor: pointer;
        ">Nouveau</button>
        <button onclick="this.parentElement.parentElement.remove()" style="
          background: transparent;
          color: #c9a84c;
          border: 1px solid #c9a84c;
          padding: 10px 20px;
          border-radius: 10px;
          margin: 10px;
          cursor: pointer;
        ">Fermer</button>
      </div>
    `;
    
    document.body.appendChild(gameOverlay);
    
    const canvas = document.getElementById('snakeCanvas');
    const ctx = canvas.getContext('2d');
    const scoreElement = document.getElementById('snakeScore');
    const highScoreElement = document.getElementById('snakeHighScore');
    const restartBtn = document.getElementById('snakeRestart');
    
    let snake = [{x: 200, y: 200}];
    let direction = {x: 20, y: 0};
    let nextDirection = {x: 20, y: 0};
    let food = {x: 100, y: 100};
    let score = 0;
    let highScore = localStorage.getItem('snakeHighScore') || 0;
    let gameRunning = true;
    let isPaused = false;
    let gameLoopId = null;
    
    highScoreElement.textContent = highScore;
    
    function generateFood() {
      do {
        food = {
          x: Math.floor(Math.random() * 20) * 20,
          y: Math.floor(Math.random() * 20) * 20
        };
      } while (snake.some(segment => segment.x === food.x && segment.y === food.y));
    }
    
    function drawSnake() {
      ctx.fillStyle = '#c9a84c';
      snake.forEach((segment, index) => {
        ctx.fillRect(segment.x, segment.y, 18, 18);
        if (index === 0) {
          // Tête du serpent
          ctx.fillStyle = '#f4e4bc';
          ctx.fillRect(segment.x + 2, segment.y + 2, 14, 14);
          ctx.fillStyle = '#c9a84c';
        }
      });
    }
    
    function drawFood() {
      ctx.fillStyle = '#f4e4bc';
      ctx.fillRect(food.x + 2, food.y + 2, 16, 16);
    }
    
    function moveSnake() {
      direction = {...nextDirection};
      const head = {x: snake[0].x + direction.x, y: snake[0].y + direction.y};
      
      // Vérifier les collisions
      if (head.x < 0 || head.x >= 400 || head.y < 0 || head.y >= 400) {
        gameOver();
        return;
      }
      
      // Vérifier si le serpent se mord lui-même
      if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        gameOver();
        return;
      }
      
      // Vérifier si le serpent mange la nourriture
      if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreElement.textContent = score;
        generateFood();
      } else {
        snake.pop();
      }
      
      snake.unshift(head);
    }
    
    function gameOver() {
      gameRunning = false;
      if (score > highScore) {
        highScore = score;
        localStorage.setItem('snakeHighScore', highScore);
        highScoreElement.textContent = highScore;
      }
      setTimeout(() => {
        alert('Game Over! Score: ' + score + (score > highScore - 10 ? ' 🏆 Nouveau record!' : ''));
        if (gameLoopId) cancelAnimationFrame(gameLoopId);
      }, 100);
    }
    
    function gameLoop() {
      if (!gameRunning || isPaused) return;
      
      ctx.fillStyle = '#1a1a2e';
      ctx.fillRect(0, 0, 400, 400);
      
      moveSnake();
      drawSnake();
      drawFood();
      
      gameLoopId = requestAnimationFrame(() => setTimeout(gameLoop, 100));
    }
    
    function restartGame() {
      snake = [{x: 200, y: 200}];
      direction = {x: 20, y: 0};
      nextDirection = {x: 20, y: 0};
      score = 0;
      scoreElement.textContent = score;
      gameRunning = true;
      isPaused = false;
      generateFood();
      gameLoop();
    }
    
    restartBtn.addEventListener('click', restartGame);
    
    // Contrôles tactiles
    const controlsContainer = document.getElementById('snakeControls');
    const controlButtons = controlsContainer.querySelectorAll('[data-direction]');
    
    controlButtons.forEach(button => {
      button.addEventListener('click', () => {
        if (!gameRunning) return;
        
        const direction = button.dataset.direction;
        switch(direction) {
          case 'up':
            if (direction.y === 0) nextDirection = {x: 0, y: -20};
            break;
          case 'down':
            if (direction.y === 0) nextDirection = {x: 0, y: 20};
            break;
          case 'left':
            if (direction.x === 0) nextDirection = {x: -20, y: 0};
            break;
          case 'right':
            if (direction.x === 0) nextDirection = {x: 20, y: 0};
            break;
        }
      });
      
      // Effet tactile
      button.addEventListener('touchstart', () => {
        button.style.transform = 'scale(0.95)';
      });
      
      button.addEventListener('touchend', () => {
        button.style.transform = 'scale(1)';
      });
    });
    
    // Swipe gestures pour mobile
    let touchStartX = 0;
    let touchStartY = 0;
    
    canvas.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      e.preventDefault();
    });
    
    canvas.addEventListener('touchend', (e) => {
      if (!gameRunning) return;
      
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      
      const deltaX = touchEndX - touchStartX;
      const deltaY = touchEndY - touchStartY;
      
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        // Swipe horizontal
        if (deltaX > 30 && direction.x === 0) {
          nextDirection = {x: 20, y: 0}; // Droite
        } else if (deltaX < -30 && direction.x === 0) {
          nextDirection = {x: -20, y: 0}; // Gauche
        }
      } else {
        // Swipe vertical
        if (deltaY > 30 && direction.y === 0) {
          nextDirection = {x: 0, y: 20}; // Bas
        } else if (deltaY < -30 && direction.y === 0) {
          nextDirection = {x: 0, y: -20}; // Haut
        }
      }
      e.preventDefault();
    });
    
    const handleSnakeKeydown = (e) => {
      if (!gameRunning) return;
      
      switch(e.key) {
        case 'ArrowUp':
          if (direction.y === 0) nextDirection = {x: 0, y: -20};
          break;
        case 'ArrowDown':
          if (direction.y === 0) nextDirection = {x: 0, y: 20};
          break;
        case 'ArrowLeft':
          if (direction.x === 0) nextDirection = {x: -20, y: 0};
          break;
        case 'ArrowRight':
          if (direction.x === 0) nextDirection = {x: 20, y: 0};
          break;
        case ' ':
          isPaused = !isPaused;
          if (!isPaused) gameLoop();
          break;
      }
      e.preventDefault();
    };
    
    document.addEventListener('keydown', handleSnakeKeydown);
    
    // Nettoyer quand on ferme le jeu
    gameOverlay.addEventListener('remove', () => {
      document.removeEventListener('keydown', handleSnakeKeydown);
      if (gameLoopId) cancelAnimationFrame(gameLoopId);
    });
    
    generateFood();
    gameLoop();
  };
  
  // Jeu de Mémoire - Amélioré
  window.createMemoryGame = () => {
    const gameOverlay = document.createElement('div');
    gameOverlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.95);
      z-index: 10000;
      display: flex;
      justify-content: center;
      align-items: center;
    `;
    
    gameOverlay.innerHTML = `
      <div style="text-align: center;">
        <h2 style="color: #c9a84c; font-family: 'Playfair Display', serif; margin-bottom: 20px;">
          🧠 Jeu de Mémoire
        </h2>
        <div id="memoryGrid" style="display: grid; grid-template-columns: repeat(4, 70px); gap: 8px; margin-bottom: 20px; justify-content: center;"></div>
        <div style="color: white;">
          <p>Coups: <span id="memoryMoves">0</span> | Temps: <span id="memoryTime">0</span>s</p>
          <p>Paires trouvées: <span id="memoryPairs">0</span>/6 | Meilleur: <span id="memoryBest">-</span></p>
        </div>
        <button id="memoryRestart" style="
          background: transparent;
          color: #c9a84c;
          border: 1px solid #c9a84c;
          padding: 10px 20px;
          border-radius: 10px;
          margin: 10px;
          cursor: pointer;
        ">Nouveau</button>
        <button onclick="this.parentElement.parentElement.remove()" style="
          background: transparent;
          color: #c9a84c;
          border: 1px solid #c9a84c;
          padding: 10px 20px;
          border-radius: 10px;
          margin: 10px;
          cursor: pointer;
        ">Fermer</button>
      </div>
    `;
    
    document.body.appendChild(gameOverlay);
    
    const grid = document.getElementById('memoryGrid');
    const movesElement = document.getElementById('memoryMoves');
    const timeElement = document.getElementById('memoryTime');
    const pairsElement = document.getElementById('memoryPairs');
    const bestElement = document.getElementById('memoryBest');
    const restartBtn = document.getElementById('memoryRestart');
    
    const symbols = ['🎮', '🎯', '🎪', '🎨', '🎭', '🎰'];
    let cards = [];
    let flippedCards = [];
    let matchedPairs = 0;
    let moves = 0;
    let gameStartTime = Date.now();
    let timeInterval = null;
    let isProcessing = false;
    let bestScore = localStorage.getItem('memoryBestScore');
    
    if (bestScore) {
      bestElement.textContent = bestScore + ' coups';
    }
    
    function shuffleArray(array) {
      const newArray = [...array];
      for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
      }
      return newArray;
    }
    
    function createCard(symbol, index) {
      const card = document.createElement('div');
      const isMobile = window.innerWidth <= 768;
      const cardSize = isMobile ? 70 : 80;
      
      card.style.cssText = `
        width: ${cardSize}px;
        height: ${cardSize}px;
        background: linear-gradient(135deg, #c9a84c, #f4e4bc);
        border: 2px solid #c9a84c;
        border-radius: 10px;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: ${isMobile ? '1.5rem' : '2rem'};
        cursor: pointer;
        transition: all 0.3s ease;
        transform-style: preserve-3d;
        position: relative;
        user-select: none;
        -webkit-user-select: none;
        -webkit-tap-highlight-color: transparent;
      `;
      card.dataset.symbol = symbol;
      card.dataset.index = index;
      card.dataset.flipped = 'false';
      card.textContent = '';
      
      // Ajouter l'effet de flip
      card.addEventListener('click', () => flipCard(card));
      
      // Effets tactiles
      card.addEventListener('touchstart', () => {
        if (card.dataset.flipped === 'false') {
          card.style.transform = 'scale(0.95)';
        }
      });
      
      card.addEventListener('touchend', () => {
        card.style.transform = card.dataset.flipped === 'true' ? 'rotateY(180deg)' : 'scale(1)';
      });
      
      return card;
    }
    
    function flipCard(card) {
      if (isProcessing || card.dataset.flipped === 'true') return;
      
      card.dataset.flipped = 'true';
      card.style.transform = 'rotateY(180deg)';
      card.style.background = 'linear-gradient(135deg, #f4e4bc, #ffffff)';
      card.textContent = card.dataset.symbol;
      
      flippedCards.push(card);
      
      if (flippedCards.length === 2) {
        isProcessing = true;
        moves++;
        movesElement.textContent = moves;
        
        setTimeout(() => {
          if (flippedCards[0].dataset.symbol === flippedCards[1].dataset.symbol) {
            // Paire trouvée
            matchedPairs++;
            pairsElement.textContent = matchedPairs;
            flippedCards.forEach(c => {
              c.style.background = 'linear-gradient(135deg, #2d7a3c, #3a9a4e)';
              c.style.border = '2px solid #2d7a3c';
            });
            
            if (matchedPairs === 6) {
              clearInterval(timeInterval);
              const finalTime = Math.floor((Date.now() - gameStartTime) / 1000);
              
              if (!bestScore || moves < parseInt(bestScore)) {
                bestScore = moves;
                localStorage.setItem('memoryBestScore', bestScore);
                bestElement.textContent = bestScore + ' coups';
              }
              
              setTimeout(() => {
                alert(`🎉 Félicitations! Vous avez gagné en ${moves} coups et ${finalTime} secondes!${moves === parseInt(bestScore) ? ' 🏆 Nouveau record!' : ''}`);
              }, 500);
            }
          } else {
            // Paire incorrecte
            flippedCards.forEach(c => {
              c.dataset.flipped = 'false';
              c.style.transform = 'rotateY(0deg)';
              c.style.background = 'linear-gradient(135deg, #c9a84c, #f4e4bc)';
              c.textContent = '';
            });
          }
          flippedCards = [];
          isProcessing = false;
        }, 1000);
      }
    }
    
    function startGame() {
      // Vider la grille
      grid.innerHTML = '';
      cards = [];
      flippedCards = [];
      matchedPairs = 0;
      moves = 0;
      gameStartTime = Date.now();
      isProcessing = false;
      
      // Mettre à jour les compteurs
      movesElement.textContent = moves;
      pairsElement.textContent = matchedPairs;
      
      // Créer les cartes
      const cardSymbols = shuffleArray([...symbols, ...symbols]);
      cardSymbols.forEach((symbol, index) => {
        const card = createCard(symbol, index);
        cards.push(card);
        grid.appendChild(card);
      });
      
      // Démarrer le timer
      clearInterval(timeInterval);
      timeInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - gameStartTime) / 1000);
        timeElement.textContent = elapsed;
      }, 1000);
    }
    
    restartBtn.addEventListener('click', startGame);
    
    // Nettoyer quand on ferme le jeu
    gameOverlay.addEventListener('remove', () => {
      clearInterval(timeInterval);
    });
    
    startGame();
  };
  
  // Jeu Pong - Amélioré
  window.createPongGame = () => {
    const gameOverlay = document.createElement('div');
    gameOverlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.95);
      z-index: 10000;
      display: flex;
      justify-content: center;
      align-items: center;
    `;
    
    gameOverlay.innerHTML = `
      <div style="text-align: center;">
        <h2 style="color: #c9a84c; font-family: 'Playfair Display', serif; margin-bottom: 20px;">
          🏓 Pong
        </h2>
        <canvas id="pongCanvas" width="600" height="400" style="border: 2px solid #c9a84c; background: #1a1a2e; max-width: 95vw; max-height: 60vh;"></canvas>
        <div style="margin-top: 20px; color: white;">
          <p>Joueur: <span id="pongPlayerScore">0</span> | Ordinateur: <span id="pongAIScore">0</span> | Meilleur: <span id="pongHighScore">0</span></p>
          <p style="font-size: 0.9rem; opacity: 0.7;">Flèches, touches tactiles ou swipe | Espace pour pause | N pour nouveau</p>
        </div>
        <div id="pongControls" style="display: flex; justify-content: center; gap: 20px; margin: 20px auto;">
          <button id="pongUp" style="
            background: linear-gradient(135deg, #c9a84c, #f4e4bc);
            color: #1a1a2e;
            border: none;
            width: 80px;
            height: 40px;
            border-radius: 10px;
            font-size: 1.2rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
          ">↑</button>
          <button id="pongDown" style="
            background: linear-gradient(135deg, #c9a84c, #f4e4bc);
            color: #1a1a2e;
            border: none;
            width: 80px;
            height: 40px;
            border-radius: 10px;
            font-size: 1.2rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
          ">↓</button>
        </div>
        <button id="pongRestart" style="
          background: transparent;
          color: #c9a84c;
          border: 1px solid #c9a84c;
          padding: 10px 20px;
          border-radius: 10px;
          margin: 10px;
          cursor: pointer;
        ">Nouveau</button>
        <button onclick="this.parentElement.parentElement.remove()" style="
          background: transparent;
          color: #c9a84c;
          border: 1px solid #c9a84c;
          padding: 10px 20px;
          border-radius: 10px;
          margin: 10px;
          cursor: pointer;
        ">Fermer</button>
      </div>
    `;
    
    document.body.appendChild(gameOverlay);
    
    const canvas = document.getElementById('pongCanvas');
    const ctx = canvas.getContext('2d');
    const playerScoreElement = document.getElementById('pongPlayerScore');
    const aiScoreElement = document.getElementById('pongAIScore');
    const highScoreElement = document.getElementById('pongHighScore');
    const restartBtn = document.getElementById('pongRestart');
    
    let playerScore = 0;
    let aiScore = 0;
    let highScore = localStorage.getItem('pongHighScore') || 0;
    let gameRunning = true;
    let isPaused = false;
    let gameLoopId = null;
    
    highScoreElement.textContent = highScore;
    
    const paddle = {
      width: 12,
      height: 80,
      player: { x: 30, y: 160 },
      ai: { x: 558, y: 160 }
    };
    
    const ball = {
      x: 300,
      y: 200,
      radius: 8,
      speedX: 5,
      speedY: 3,
      maxSpeed: 12,
      trail: []
    };
    
    function resetBall() {
      ball.x = 300;
      ball.y = 200;
      ball.speedX = Math.abs(ball.speedX) * (Math.random() > 0.5 ? 1 : -1);
      ball.speedY = (Math.random() - 0.5) * 6;
      ball.trail = [];
    }
    
    function drawPaddle(paddle) {
      ctx.fillStyle = '#c9a84c';
      ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
      
      // Effet de brillance
      ctx.fillStyle = '#f4e4bc';
      ctx.fillRect(paddle.x + 2, paddle.y + 2, 4, paddle.height - 4);
    }
    
    function drawBall() {
      // Trail effect
      ball.trail.forEach((point, index) => {
        ctx.fillStyle = `rgba(244, 228, 188, ${index * 0.1})`;
        ctx.beginPath();
        ctx.arc(point.x, point.y, ball.radius * (index * 0.1), 0, Math.PI * 2);
        ctx.fill();
      });
      
      // Balle principale
      ctx.fillStyle = '#f4e4bc';
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
      ctx.fill();
      
      // Effet de brillance
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ball.x - 2, ball.y - 2, ball.radius * 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    
    function updateBall() {
      // Ajouter à la trail
      ball.trail.push({x: ball.x, y: ball.y});
      if (ball.trail.length > 10) {
        ball.trail.shift();
      }
      
      ball.x += ball.speedX;
      ball.y += ball.speedY;
      
      // Rebond sur les murs
      if (ball.y - ball.radius < 0 || ball.y + ball.radius > 400) {
        ball.speedY = -ball.speedY;
        ball.y = ball.y - ball.radius < 0 ? ball.radius : 400 - ball.radius;
      }
      
      // Score
      if (ball.x < 0) {
        aiScore++;
        aiScoreElement.textContent = aiScore;
        checkHighScore();
        resetBall();
      }
      if (ball.x > 600) {
        playerScore++;
        playerScoreElement.textContent = playerScore;
        checkHighScore();
        resetBall();
      }
      
      // Collision avec les paddles
      // Paddle joueur
      if (ball.x - ball.radius < paddle.player.x + paddle.width &&
          ball.y > paddle.player.y &&
          ball.y < paddle.player.y + paddle.height &&
          ball.speedX < 0) {
        
        // Calculer l'angle de rebond
        const relativeIntersectY = (paddle.player.y + paddle.height / 2) - ball.y;
        const normalizedRelativeIntersectionY = relativeIntersectY / (paddle.height / 2);
        const bounceAngle = normalizedRelativeIntersectionY * Math.PI / 4;
        
        ball.speedX = Math.abs(ball.speedX) * 1.05; // Accélération
        ball.speedY = -Math.sin(bounceAngle) * 8;
        
        // Limiter la vitesse
        if (Math.abs(ball.speedX) > ball.maxSpeed) {
          ball.speedX = ball.maxSpeed * Math.sign(ball.speedX);
        }
      }
      
      // Paddle AI
      if (ball.x + ball.radius > paddle.ai.x &&
          ball.y > paddle.ai.y &&
          ball.y < paddle.ai.y + paddle.height &&
          ball.speedX > 0) {
        
        const relativeIntersectY = (paddle.ai.y + paddle.height / 2) - ball.y;
        const normalizedRelativeIntersectionY = relativeIntersectY / (paddle.height / 2);
        const bounceAngle = normalizedRelativeIntersectionY * Math.PI / 4;
        
        ball.speedX = -Math.abs(ball.speedX) * 1.05;
        ball.speedY = -Math.sin(bounceAngle) * 8;
        
        if (Math.abs(ball.speedX) > ball.maxSpeed) {
          ball.speedX = -ball.maxSpeed;
        }
      }
    }
    
    function updateAI() {
      const aiSpeed = 6;
      const aiReactionDistance = 200;
      
      // L'IA ne réagit que quand la balle est proche
      if (ball.x > 600 - aiReactionDistance && ball.speedX > 0) {
        const paddleCenter = paddle.ai.y + paddle.height / 2;
        
        if (ball.y < paddleCenter - 20) {
          paddle.ai.y -= aiSpeed;
        } else if (ball.y > paddleCenter + 20) {
          paddle.ai.y += aiSpeed;
        }
      }
      
      // Limiter le paddle AI
      if (paddle.ai.y < 0) paddle.ai.y = 0;
      if (paddle.ai.y + paddle.height > 400) paddle.ai.y = 320;
    }
    
    function checkHighScore() {
      if (playerScore > highScore) {
        highScore = playerScore;
        localStorage.setItem('pongHighScore', highScore);
        highScoreElement.textContent = highScore;
      }
    }
    
    function drawNet() {
      ctx.strokeStyle = '#c9a84c';
      ctx.setLineDash([10, 10]);
      ctx.beginPath();
      ctx.moveTo(300, 0);
      ctx.lineTo(300, 400);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    
    function gameLoop() {
      if (!gameRunning || isPaused) return;
      
      ctx.fillStyle = '#1a1a2e';
      ctx.fillRect(0, 0, 600, 400);
      
      drawNet();
      drawPaddle(paddle.player);
      drawPaddle(paddle.ai);
      drawBall();
      updateBall();
      updateAI();
      
      gameLoopId = requestAnimationFrame(gameLoop);
    }
    
    function restartGame() {
      playerScore = 0;
      aiScore = 0;
      playerScoreElement.textContent = playerScore;
      aiScoreElement.textContent = aiScore;
      gameRunning = true;
      isPaused = false;
      resetBall();
      gameLoop();
    }
    
    restartBtn.addEventListener('click', restartGame);
    
    // Contrôles tactiles pour Pong
    const upBtn = document.getElementById('pongUp');
    const downBtn = document.getElementById('pongDown');
    let touchInterval = null;
    
    // Fonction pour déplacer le paddle
    function movePaddle(direction) {
      if (!gameRunning) return;
      
      const playerSpeed = 25;
      if (direction === 'up' && paddle.player.y > 0) {
        paddle.player.y -= playerSpeed;
      } else if (direction === 'down' && paddle.player.y + paddle.height < 400) {
        paddle.player.y += playerSpeed;
      }
    }
    
    // Contrôles boutons
    upBtn.addEventListener('touchstart', () => {
      movePaddle('up');
      touchInterval = setInterval(() => movePaddle('up'), 50);
    });
    
    upBtn.addEventListener('touchend', () => {
      if (touchInterval) {
        clearInterval(touchInterval);
        touchInterval = null;
      }
    });
    
    downBtn.addEventListener('touchstart', () => {
      movePaddle('down');
      touchInterval = setInterval(() => movePaddle('down'), 50);
    });
    
    downBtn.addEventListener('touchend', () => {
      if (touchInterval) {
        clearInterval(touchInterval);
        touchInterval = null;
      }
    });
    
    // Swipe gestures sur le canvas
    let touchStartY = 0;
    
    canvas.addEventListener('touchstart', (e) => {
      touchStartY = e.touches[0].clientY;
      e.preventDefault();
    });
    
    canvas.addEventListener('touchmove', (e) => {
      if (!gameRunning) return;
      
      const touchY = e.touches[0].clientY;
      const deltaY = touchStartY - touchY;
      
      // Déplacer le paddle proportionnellement au swipe
      paddle.player.y -= deltaY * 0.5;
      
      // Limiter le paddle
      if (paddle.player.y < 0) paddle.player.y = 0;
      if (paddle.player.y + paddle.height > 400) paddle.player.y = 320;
      
      touchStartY = touchY;
      e.preventDefault();
    });
    
    // Effets visuels tactiles
    [upBtn, downBtn].forEach(btn => {
      btn.addEventListener('touchstart', () => {
        btn.style.transform = 'scale(0.95)';
      });
      
      btn.addEventListener('touchend', () => {
        btn.style.transform = 'scale(1)';
      });
    });
    
    const handlePongKeydown = (e) => {
      if (!gameRunning) return;
      
      const playerSpeed = 25;
      
      switch(e.key) {
        case 'ArrowUp':
          if (paddle.player.y > 0) paddle.player.y -= playerSpeed;
          break;
        case 'ArrowDown':
          if (paddle.player.y + paddle.height < 400) paddle.player.y += playerSpeed;
          break;
        case ' ':
          isPaused = !isPaused;
          if (!isPaused) gameLoop();
          break;
        case 'n':
        case 'N':
          restartGame();
          break;
      }
      e.preventDefault();
    };
    
    document.addEventListener('keydown', handlePongKeydown);
    
    // Nettoyer quand on ferme le jeu
    gameOverlay.addEventListener('remove', () => {
      document.removeEventListener('keydown', handlePongKeydown);
      if (gameLoopId) cancelAnimationFrame(gameLoopId);
    });
    
    gameLoop();
  };
  
  // Ajouter les animations CSS
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; }
    }
  `;
  document.head.appendChild(style);
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const bars = toggle.querySelectorAll('span');
      const isOpen = navLinks.classList.contains('open');
      bars[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
      bars[1].style.opacity = isOpen ? '0' : '';
      bars[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
    });
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }));
  }

  const reveals = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach(el => revealObs.observe(el));

  const counters = document.querySelectorAll('.stat-item h4, .hero-stat .num');
  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const final = el.textContent;
      const num = parseFloat(final.replace(/[^0-9.]/g, ''));
      if (isNaN(num)) return;
      const suffix = final.replace(/[0-9.]/g, '');
      let start = 0;
      const increment = num / 100;
      const timer = setInterval(() => {
        start += increment;
        if (start >= num) { el.textContent = final; clearInterval(timer); }
        else el.textContent = Math.floor(start) + suffix;
      }, 16);
      counterObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObs.observe(c));

  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const orig = btn.innerHTML;
      btn.innerHTML = 'Envoi en cours...';
      btn.disabled = true;
      await new Promise(r => setTimeout(r, 1800));
      btn.innerHTML = '✓ Message envoyé !';
      btn.style.background = 'linear-gradient(135deg, #2d7a3c, #3a9a4e)';
      form.reset();
      setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; btn.disabled = false; }, 4000);
    });
  }
});