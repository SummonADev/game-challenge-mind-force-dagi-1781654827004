import { Link } from 'react-router-dom';
import { Brain, Trophy, Home } from 'lucide-react';

export default function Header() {
  return (
    <header className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Brain className="w-8 h-8 text-red-600 group-hover:rotate-12 transition-transform" />
          <span className="font-black text-xl tracking-tighter uppercase italic">Neuro-Torture</span>
        </Link>
        
        <nav className="flex items-center gap-6">
          <Link to="/" className="text-gray-400 hover:text-white flex items-center gap-1 text-sm font-bold uppercase">
            <Home className="w-4 h-4" /> Home
          </Link>
          <Link to="/leaderboard" className="text-gray-400 hover:text-white flex items-center gap-1 text-sm font-bold uppercase">
            <Trophy className="w-4 h-4" /> Leaderboard
          </Link>
        </nav>
      </div>
    </header>
  );
}