
import React from 'react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onSearch: (query: string) => void;
  onHomeClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick, onSearch, onHomeClick }) => {
  return (
    <nav className="sticky top-0 z-50 bg-amber-500 text-stone-900 shadow-lg border-b border-amber-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={onHomeClick}>
            <span className="text-xl sm:text-2xl font-serif font-black tracking-tighter italic">Mix Doces e Queijos</span>
            <span className="hidden lg:inline ml-2 text-[10px] bg-red-600 text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">Araras</span>
          </div>
          
          <div className="hidden md:block flex-1 max-w-md mx-8">
            <div className="relative">
              <input
                type="text"
                className="w-full bg-white text-stone-900 rounded-full py-2 px-4 focus:outline-none focus:ring-4 focus:ring-amber-200 placeholder-stone-400 shadow-inner"
                placeholder="O que você procura hoje?"
                onChange={(e) => onSearch(e.target.value)}
              />
              <span className="absolute right-3 top-2.5">
                <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <button 
              onClick={onCartClick}
              className="relative p-2.5 rounded-full bg-white hover:bg-stone-50 transition-all shadow-md active:scale-90"
            >
              <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="md:hidden p-2 rounded-full hover:bg-amber-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
        <div className="md:hidden pb-3">
            <input
                type="text"
                className="w-full bg-white text-stone-900 rounded-full py-2 px-4 focus:outline-none placeholder-stone-400 text-sm shadow-inner"
                placeholder="Buscar produtos..."
                onChange={(e) => onSearch(e.target.value)}
              />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
