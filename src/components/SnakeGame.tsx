import { useState, useEffect, useCallback, useRef } from 'react';

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const GAME_SPEED = 100;

export default function SnakeGame({ onScoreChange }: { onScoreChange: (score: number) => void }) {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  
  const directionRef = useRef<Direction>(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setIsPaused(false);
    setScore(0);
    setHasStarted(true);
    onScoreChange(0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && hasStarted && !isGameOver) {
        setIsPaused(p => !p);
        return;
      }

      if (!hasStarted) {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key.toLowerCase())) {
          setHasStarted(true);
        } else {
          return;
        }
      }

      if (isPaused || isGameOver) return;

      const key = e.key.toLowerCase();
      const currentDir = directionRef.current;

      if ((key === 'arrowup' || key === 'w') && currentDir !== 'DOWN') {
        directionRef.current = 'UP';
      } else if ((key === 'arrowdown' || key === 's') && currentDir !== 'UP') {
        directionRef.current = 'DOWN';
      } else if ((key === 'arrowleft' || key === 'a') && currentDir !== 'RIGHT') {
        directionRef.current = 'LEFT';
      } else if ((key === 'arrowright' || key === 'd') && currentDir !== 'LEFT') {
        directionRef.current = 'RIGHT';
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasStarted, isPaused, isGameOver]);

  useEffect(() => {
    if (!hasStarted || isPaused || isGameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = { ...head };
        const currentDir = directionRef.current;

        switch (currentDir) {
          case 'UP': newHead.y -= 1; break;
          case 'DOWN': newHead.y += 1; break;
          case 'LEFT': newHead.x -= 1; break;
          case 'RIGHT': newHead.x += 1; break;
        }

        if (
          newHead.x < 0 || 
          newHead.x >= GRID_SIZE || 
          newHead.y < 0 || 
          newHead.y >= GRID_SIZE
        ) {
          setIsGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          const newScore = score + 10;
          setScore(newScore);
          onScoreChange(newScore);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        setDirection(currentDir);
        return newSnake;
      });
    };

    const gameLoop = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameLoop);
  }, [hasStarted, isPaused, isGameOver, food, score, generateFood, onScoreChange]);

  return (
    <div className="relative flex flex-col items-center w-full">
      <div 
        className="relative bg-[#020202] border-4 border-[#00ffff] shadow-[8px_8px_0px_#ff00ff] overflow-hidden"
        style={{ 
          width: '100%', 
          maxWidth: '500px', 
          aspectRatio: '1/1',
        }}
      >
        {/* Grid Background */}
        <div 
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(#ff00ff 1px, transparent 1px), linear-gradient(90deg, #ff00ff 1px, transparent 1px)`,
            backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`
          }}
        />

        {/* Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className="absolute"
              style={{
                left: `${(segment.x / GRID_SIZE) * 100}%`,
                top: `${(segment.y / GRID_SIZE) * 100}%`,
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                backgroundColor: isHead ? '#ffffff' : '#00ffff',
                border: '1px solid #020202',
                zIndex: isHead ? 10 : 5,
              }}
            />
          );
        })}

        {/* Food */}
        <div
          className="absolute flex items-center justify-center animate-pulse"
          style={{
            left: `${(food.x / GRID_SIZE) * 100}%`,
            top: `${(food.y / GRID_SIZE) * 100}%`,
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
            backgroundColor: '#ff00ff',
            border: '2px solid #ffffff'
          }}
        />

        {/* Overlays */}
        {!hasStarted && !isGameOver && (
          <div className="absolute inset-0 bg-[#020202]/90 flex flex-col items-center justify-center text-center p-6 z-20 border-4 border-[#ff00ff] m-4">
            <h2 className="text-5xl font-bold text-[#00ffff] mb-4 glitch-text" data-text="INIT_SEQ">INIT_SEQ</h2>
            <p className="text-[#ff00ff] mb-8 text-xl">AWAITING_INPUT...<br/>[WASD] OR [ARROWS]</p>
            <button 
              onClick={() => setHasStarted(true)}
              className="px-8 py-4 bg-[#00ffff] text-[#020202] font-bold text-2xl hover:bg-[#ff00ff] hover:text-[#ffffff] transition-none border-2 border-[#ffffff]"
            >
              EXECUTE
            </button>
          </div>
        )}

        {isPaused && !isGameOver && hasStarted && (
          <div className="absolute inset-0 bg-[#020202]/80 flex items-center justify-center z-20">
            <h2 className="text-6xl font-bold text-[#ff00ff] tracking-widest glitch-text" data-text="HALTED">HALTED</h2>
          </div>
        )}

        {isGameOver && (
          <div className="absolute inset-0 bg-[#ff00ff]/90 flex flex-col items-center justify-center z-20 border-8 border-[#00ffff]">
            <h2 className="text-6xl font-bold text-[#020202] mb-4 glitch-text" data-text="FATAL_ERR">FATAL_ERR</h2>
            <p className="text-3xl text-[#ffffff] mb-8 bg-[#020202] px-4 py-2">DATA_LOST: {score}</p>
            <button 
              onClick={resetGame}
              className="px-8 py-4 bg-[#020202] text-[#00ffff] font-bold text-2xl hover:bg-[#ffffff] hover:text-[#ff00ff] transition-none border-4 border-[#00ffff]"
            >
              REBOOT_SYS
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
