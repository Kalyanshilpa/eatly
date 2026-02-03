import React from 'react';
import { UtensilsCrossed } from 'lucide-react';

export default function Navbar({ view, setView }) {
  return (
    <nav className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex justify-between items-center z-50">
      <div className="font-black text-xl text-orange-600 flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
        <UtensilsCrossed size={24} /> <span>EATLY</span>
      </div>
      <div className="flex gap-4">
        {['home', 'customer', 'restaurant'].map(v => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`text-[10px] font-black uppercase tracking-widest transition-all ${view === v ? 'text-orange-600' : 'text-slate-400 hover:text-slate-600'}`}
          >
            {v.charAt(0).toUpperCase() + v.slice(1)}
          </button>
        ))}
      </div>
    </nav>
  );
}
