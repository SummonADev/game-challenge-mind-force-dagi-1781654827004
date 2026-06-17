import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Trophy, Zap, AlertCircle } from 'lucide-react';
import { generateSequence, saveScore, cn } from '@/lib/utils';
import { GameStatus, LevelConfig } from '@/types';

const LEVELS: LevelConfig[] = [
  { gridSize: 3, sequenceLength: 3, flashSpeed: 600, allowRotation: false },
  { gridSize: 3, sequenceLength: 4, flashSpeed: 500, allowRotation: false },
  { gridSize: 4, sequenceLength: 4, flashSpeed: 500, allowRotation: false },
  { gridSize: 4, sequenceLength: 5, flashSpeed: 450, allowRotation: false },
  { gridSize: 4, sequenceLength: 6, flashSpeed: 400, allowRotation: true },
  { gridSize: 5, sequenceLength: 7, flashSpeed: 350, allowRotation: true },
  { gridSize: 5, sequenceLength: 9, flashSpeed: 300, allowRotation: true },
  { gridSize: 6, sequenceLength: 10, flashSpeed: 250, allowRotation: true },
  { gridSize: 7, sequenceLength: 12, flashSpeed: 200, allowRotation: true },
  { gridSize: 8, sequenceLength: 15, flashSpeed: 150, allowRotation: true },
];

export default function Game() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [status, setStatus] = useState<GameStatus>('IDLE');
  const [sequence, setSequence] = useState<number[]>([]);
  const [userSequence, setUserSequence] = useState<number[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();

  const config = LEVELS[levelIndex] || LEVELS[LEVELS.length - 1];
  const totalTiles = config.gridSize * config.gridSize;

  const startLevel = useCallback(() => {
    const seq = generateSequence(config.sequenceLength, totalTiles);
    setSequence(seq);
    setUserSequence([]);
    setStatus('MEMORIZING');
    
    if (config.allowRotation) {
      setRotation(prev => prev + 90);
    }

    let i = 0;
    const interval = setInterval(() => {
      if (i >= seq.length) {
        clearInterval(interval);
        setActiveIndex(null);
        setStatus('PLAYING');
        return;
      }
      setActiveIndex(seq[i]);
      setTimeout(() => setActiveIndex(null), config.flashSpeed / 1.5);
      i++;
    }, config.flashSpeed);
  }, [config, totalTiles]);

  useEffect(() => {
    if (status === 'IDLE') {
      const timer = setTimeout(startLevel, 1000);
      return () => clearTimeout(timer);
    }
  }, [status, startLevel]);

  const handleTileClick = (index: number) => {
    if (status !== 'PLAYING') return;

    const nextStep = userSequence.length;
    if (sequence[nextStep] === index) {
      const newSeq = [...userSequence, index];
      setUserSequence(newSeq);

      if (newSeq.length === sequence.length) {
        // Level Success
        const levelPoints = (levelIndex + 1) * 100;
        setScore(prev => prev + levelPoints);
        setStatus('SUCCESS');
        setTimeout(() => {
          setLevelIndex(prev => prev + 1);
          setStatus('IDLE');
        }, 1500);
      }
    } else {
      // Failure
      const newLives = lives - 1;
      setLives(newLives);
      if (newLives <= 0) {
        setStatus('GAME_OVER');
      } else {
        setStatus('FAILURE');
        setTimeout(() => {
          setUserSequence([]);
          startLevel();
        }, 1500);
      }
    }
  };

  const handleGameOver = () => {
    if (userName.trim()) {
      saveScore(userName, score, levelIndex + 1);
      navigate('/leaderboard');
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4">
      {/* Game Header Stats */}
      <div className="w-full max-w-md flex justify-between mb-8 px-4">
        <div className="flex items-center gap-2">
          <Trophy className="text-yellow-500" />
          <span className="font-bold text-xl tracking-tighter">{score.toLocaleString()}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">Level</span>
          <span className="text-3xl font-black italic">{levelIndex + 1}</span>
        </div>
        <div className="flex items-center gap-2">
          {[...Array(3)].map((_, i) => (
            <Heart 
              key={i} 
              className={cn(
                "w-6 h-6 transition-colors", 
                i < lives ? "text-red-600 fill-red-600" : "text-zinc-800 fill-zinc-900"
              )} 
            />
          ))}
        </div>
      </div>

      {/* Game Board Container */}
      <div className="relative">
        <AnimatePresence mode="wait">
          {status === 'GAME_OVER' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-zinc-900 border-2 border-red-600 p-8 rounded-2xl text-center max-w-sm w-full"
            >
              <AlertCircle className="w-16 h-16 text-red-600 mx-auto mb-4 animate-bounce" />
              <h2 className="text-3xl font-black mb-2 uppercase italic tracking-tighter">BRAIN COLLAPSE</h2>
              <p className="text-zinc-400 mb-6">You failed. But you survived {levelIndex + 1} levels.</p>
              
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="ENTER NAME FOR FAME"
                  className="w-full bg-black border border-zinc-700 px-4 py-3 rounded text-center font-bold outline-none focus:border-red-600"
                  value={userName}
                  onChange={(e: any) => setUserName(e.target.value.toUpperCase())}
                  maxLength={12}
                />
                <button
                  onClick={handleGameOver}
                  disabled={!userName}
                  className="w-full bg-white text-black font-black py-4 rounded uppercase hover:bg-zinc-200 transition-colors disabled:opacity-50"
                >
                  Submit to Leaderboard
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              animate={{ rotate: rotation }}
              transition={{ type: 'spring', damping: 20 }}
              className="grid gap-2 p-2 bg-zinc-900/50 rounded-xl border border-zinc-800"
              style={{
                gridTemplateColumns: `repeat(${config.gridSize}, minmax(0, 1fr))`,
                width: `${Math.min(window.innerWidth - 40, 400)}px`,
                height: `${Math.min(window.innerWidth - 40, 400)}px`
              }}
            >
              {[...Array(totalTiles)].map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => handleTileClick(idx)}
                  className={cn(
                    "w-full h-full rounded-lg transition-all duration-100 flex items-center justify-center",
                    activeIndex === idx ? "bg-white shadow-[0_0_20px_white] scale-95" : "bg-zinc-800 hover:bg-zinc-700",
                    status === 'SUCCESS' && "bg-green-500 scale-105",
                    status === 'FAILURE' && "bg-red-900 animate-shake",
                    status === 'MEMORIZING' ? "cursor-wait" : "cursor-pointer active:scale-90"
                  )}
                >
                  {userSequence.indexOf(idx) !== -1 && status === 'PLAYING' && (
                    <div className="w-3 h-3 rounded-full bg-red-600" />
                  )}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Overlay Status Labels */}
        {status === 'MEMORIZING' && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <div className="bg-black/80 px-6 py-2 rounded-full border border-red-600/50 backdrop-blur-sm animate-pulse">
               <span className="text-red-500 font-black uppercase tracking-widest text-sm italic">Memorize...</span>
            </div>
          </div>
        )}

        {status === 'PLAYING' && (
          <div className="absolute -top-12 left-0 right-0 text-center">
            <span className="text-zinc-500 font-black uppercase text-xs tracking-widest italic">Your Turn: {userSequence.length} / {sequence.length}</span>
          </div>
        )}
      </div>

      <div className="mt-12 text-zinc-600 text-[10px] font-bold uppercase tracking-[0.3em]">
         Mental Integrity: {100 - (3 - lives) * 33}%
      </div>
    </div>
  );
}