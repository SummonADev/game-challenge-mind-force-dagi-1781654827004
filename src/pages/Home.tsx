import { Link } from 'react-router-dom';
import { Play, AlertTriangle, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl"
      >
        <div className="mb-8 flex justify-center">
          <div className="relative">
             <Brain className="w-24 h-24 text-red-600" />
             <div className="absolute -top-2 -right-2 animate-pulse">
                <Zap className="w-8 h-8 text-yellow-400 fill-yellow-400" />
             </div>
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-black mb-6 leading-none tracking-tighter uppercase">
          TEST YOUR <br /><span className="text-red-600">LIMITS</span>
        </h1>

        <p className="text-xl text-gray-400 mb-10 font-medium">
          The most frustrating sequence memory game ever built. <br />
          95% of players quit by Level 7. Will you be the 5%?
        </p>

        <div className="grid gap-4 sm:grid-cols-2 max-w-md mx-auto mb-12">
          <div className="bg-zinc-900/50 p-4 border border-zinc-800 rounded-xl flex items-center gap-3">
            <AlertTriangle className="text-red-500 w-5 h-5 flex-shrink-0" />
            <span className="text-xs text-left uppercase font-bold tracking-widest text-zinc-400">
              Warning: Causes extreme mental fatigue
            </span>
          </div>
          <div className="bg-zinc-900/50 p-4 border border-zinc-800 rounded-xl flex items-center gap-3">
            <Zap className="text-yellow-500 w-5 h-5 flex-shrink-0" />
            <span className="text-xs text-left uppercase font-bold tracking-widest text-zinc-400">
              Victory Points for every level survived
            </span>
          </div>
        </div>

        <Link 
          to="/game"
          className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-10 py-5 rounded-full text-2xl font-black transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(220,38,38,0.4)]"
        >
          <Play className="fill-current" /> START ENGINE
        </Link>
      </motion.div>
    </div>
  );
}

function Brain({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.48-2.04Z" />
      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.48-2.04Z" />
    </svg>
  );
}