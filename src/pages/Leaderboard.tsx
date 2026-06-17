import { useState, useEffect } from 'react';
import { Trophy, Medal, Brain, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getScores } from '@/lib/utils';
import { ScoreEntry } from '@/types';
import { motion } from 'framer-motion';

export default function Leaderboard() {
  const [scores, setScores] = useState<ScoreEntry[]>([]);

  useEffect(() => {
    setScores(getScores());
  }, []);

  return (
    <div className="max-w-xl mx-auto w-full p-6 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full"
      >
        <div className="flex items-center justify-between mb-8">
           <Link to="/" className="text-zinc-500 hover:text-white transition-colors">
             <ArrowLeft className="w-6 h-6" />
           </Link>
           <h1 className="text-3xl font-black uppercase italic tracking-tighter flex items-center gap-3">
             <Trophy className="text-yellow-500" /> Hall of Sanity
           </h1>
           <div className="w-6" />
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
          {scores.length > 0 ? (
            <div className="divide-y divide-zinc-800">
              {scores.map((score, index) => (
                <div key={score.id} className="p-4 flex items-center justify-between group hover:bg-zinc-800/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-8 text-xl font-black text-zinc-600 italic">
                      #{index + 1}
                    </div>
                    <div>
                      <div className="font-black text-lg text-white group-hover:text-red-500 transition-colors uppercase">
                        {score.name}
                      </div>
                      <div className="text-xs text-zinc-500 font-bold uppercase">
                        Survived {score.level} levels • {new Date(score.date).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-black tracking-tighter text-yellow-500 italic">
                      {score.score.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">
                      Points
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center">
              <Brain className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
              <p className="text-zinc-500 font-bold uppercase tracking-widest text-sm">
                No survivors recorded yet.
              </p>
              <Link 
                to="/game"
                className="mt-6 inline-block text-red-500 font-black uppercase text-xs hover:underline underline-offset-4"
              >
                Be the first to fail
              </Link>
            </div>
          )}
        </div>

        <div className="mt-8 grid grid-cols-3 gap-4">
           {[1, 2, 3].map((pos) => (
             <div key={pos} className="bg-zinc-900/30 p-4 rounded-xl border border-zinc-800/50 flex flex-col items-center">
                <Medal className={cn("w-8 h-8 mb-2", pos === 1 ? "text-yellow-500" : pos === 2 ? "text-zinc-400" : "text-amber-700")} />
                <span className="text-[10px] font-black text-zinc-500 uppercase">Tier {pos}</span>
             </div>
           ))}
        </div>
      </motion.div>
    </div>
  );
}