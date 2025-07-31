// src/SnakeGame.js
import React, { useState, useEffect } from 'react';

const gridSize = 10;
const initialSnake = [[0, 0]];
const initialApple = [5, 5];

const SnakeGame = () => {
  const [snake, setSnake] = useState(initialSnake);
  const [apple, setApple] = useState(initialApple);
  const [direction, setDirection] = useState([0, 1]); // moving right
  const [gameOver, setGameOver] = useState(false);

  const moveSnake = () => {
    const newHead = [
      snake[0][0] + direction[0],
      snake[0][1] + direction[1],
    ];

    // Wall or self collision
    if (
      newHead[0] < 0 || newHead[0] >= gridSize ||
      newHead[1] < 0 || newHead[1] >= gridSize ||
      snake.some(segment => segment[0] === newHead[0] && segment[1] === newHead[1])
    ) {
      setGameOver(true);
      return;
    }

    const newSnake = [newHead, ...snake];
    if (newHead[0] === apple[0] && newHead[1] === apple[1]) {
      setApple([
        Math.floor(Math.random() * gridSize),
        Math.floor(Math.random() * gridSize),
      ]);
    } else {
      newSnake.pop(); // move forward
    }

    setSnake(newSnake);
  };

  const handleKeyDown = (e) => {
    switch (e.key) {
      case 'ArrowUp': setDirection([-1, 0]); break;
      case 'ArrowDown': setDirection([1, 0]); break;
      case 'ArrowLeft': setDirection([0, -1]); break;
      case 'ArrowRight': setDirection([0, 1]); break;
      default: break;
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (!gameOver) moveSnake();
    }, 200);
    return () => clearInterval(interval);
  });

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>React Snake Game</h1>
      {gameOver ? <h2>Game Over</h2> : null}
      <div style={{
        display: 'grid',
        gridTemplateRows: `repeat(${gridSize}, 20px)`,
        gridTemplateColumns: `repeat(${gridSize}, 20px)`,
        gap: '2px',
        justifyContent: 'center',
      }}>
        {[...Array(gridSize)].map((_, row) =>
          [...Array(gridSize)].map((_, col) => {
            const isSnake = snake.some(segment => segment[0] === row && segment[1] === col);
            const isApple = apple[0] === row && apple[1] === col;
            return (
              <div key={`${row}-${col}`} style={{
                width: '20px',
                height: '20px',
                backgroundColor: isSnake ? 'green' : isApple ? 'red' : '#eee',
                border: '1px solid #ccc',
              }} />
            );
          })
        )}
      </div>
    </div>
  );
};

export default SnakeGame;
