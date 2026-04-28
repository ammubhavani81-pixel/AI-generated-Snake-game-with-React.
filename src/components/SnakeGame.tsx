import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCcw, Play } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<number>(0);
  const lastUpdateRef = useRef<number>(0);

  const generateFood = useCallback((currentSnake: { x: number, y: number }[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = { ...prevSnake[0] };
      head.x += direction.x;
      head.y += direction.y;

      // Check collisions with walls
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setGameOver(true);
        return prevSnake;
      }

      // Check collisions with self
      if (prevSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [head, ...prevSnake];

      // Check food
      if (head.x === food.x && head.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ': // Space to pause/resume
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const playLoop = (time: number) => {
      if (!lastUpdateRef.current) lastUpdateRef.current = time;
      const deltaTime = time - lastUpdateRef.current;
      
      const speed = Math.max(80, BASE_SPEED - Math.floor(score / 50) * 5);

      if (deltaTime > speed) {
        moveSnake();
        lastUpdateRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(playLoop);
    };

    gameLoopRef.current = requestAnimationFrame(playLoop);
    return () => cancelAnimationFrame(gameLoopRef.current);
  }, [moveSnake, score]);

  useEffect(() => {
    if (score > bestScore) setBestScore(score);
  }, [score, bestScore]);

  return (
    <div className="flex flex-col items-center gap-6 p-4">
      <div className="flex justify-between w-full max-w-[400px] mb-2 px-2">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-white/50 font-mono">Score</span>
          <span className="text-2xl font-bold font-mono text-neon-cyan neon-glow-cyan">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-white/50 font-mono">Best</span>
          <span className="text-2xl font-bold font-mono text-neon-pink neon-glow-pink flex items-center gap-2">
            <Trophy size={16} />
            {bestScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      <div className="relative p-1 bg-dark-surface rounded-xl neon-border-cyan overflow-hidden group">
        <div className="relative bg-black/40 grid grid-cols-20 grid-rows-20 w-[320px] h-[320px] sm:w-[400px] sm:h-[400px]">
          {/* Food */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="absolute rounded-full bg-neon-pink shadow-[0_0_10px_#ff00ff]"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${food.x * (100 / GRID_SIZE)}%`,
              top: `${food.y * (100 / GRID_SIZE)}%`,
            }}
          />
          
          {/* Snake */}
          {snake.map((segment, i) => (
            <motion.div
              key={`${i}-${segment.x}-${segment.y}`}
              layout
              className={`absolute border-[0.5px] border-black/20 ${
                i === 0 ? 'bg-neon-cyan shadow-[0_0_15px_#00ffff] z-10 rounded-sm' : 'bg-neon-cyan/70'
              }`}
              style={{
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                left: `${segment.x * (100 / GRID_SIZE)}%`,
                top: `${segment.y * (100 / GRID_SIZE)}%`,
                opacity: 1 - (i / snake.length) * 0.5,
              }}
            />
          ))}

          {/* Grid lines (subtle) */}
          <div className="absolute inset-0 pointer-events-none opacity-5">
            {Array.from({ length: GRID_SIZE }).map((_, i) => (
              <div
                key={`line-${i}`}
                className="absolute bg-white"
                style={{ width: '1px', height: '100%', left: `${(i / GRID_SIZE) * 100}%` }}
              />
            ))}
            {Array.from({ length: GRID_SIZE }).map((_, i) => (
              <div
                key={`line-v-${i}`}
                className="absolute bg-white"
                style={{ height: '1px', width: '100%', top: `${(i / GRID_SIZE) * 100}%` }}
              />
            ))}
          </div>

          {/* Overlays */}
          <AnimatePresence>
            {(gameOver || isPaused) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center z-20"
              >
                {gameOver ? (
                  <>
                    <h2 className="text-4xl font-black italic tracking-tighter text-neon-pink neon-glow-pink mb-2">GAME OVER</h2>
                    <p className="text-xs text-white/60 mb-6 font-mono">CRITICAL SYSTEM FAILURE</p>
                    <button
                      onClick={resetGame}
                      className="flex items-center gap-2 px-6 py-3 bg-neon-pink text-black font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-transform active:scale-95"
                    >
                      <RefreshCcw size={18} />
                      Restart
                    </button>
                  </>
                ) : (
                  <>
                    <h2 className="text-4xl font-black italic tracking-tighter text-neon-cyan neon-glow-cyan mb-2">PAUSED</h2>
                    <p className="text-xs text-white/60 mb-6 font-mono">WAITING FOR INPUT</p>
                    <button
                      onClick={() => setIsPaused(false)}
                      className="flex items-center gap-2 px-6 py-3 bg-neon-cyan text-black font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-transform active:scale-95"
                    >
                      <Play size={18} fill="black" />
                      Resume
                    </button>
                    <p className="mt-8 text-[10px] text-white/40 uppercase tracking-[0.2em]">Press SPACE to Toggle</p>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      <div className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-medium flex gap-8">
        <span>[ARROW_KEYS] MOVE</span>
        <span>[SPACE] PAUSE</span>
      </div>
    </div>
  );
}
