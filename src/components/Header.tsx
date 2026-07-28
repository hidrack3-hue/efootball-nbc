import React from 'react';
import { Gamepad2, Download, Search, ShieldCheck, Trophy, Sparkles, MessageSquare, Compass, Smartphone } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedPlatform: string;
  setSelectedPlatform: (p: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  selectedPlatform,
  setSelectedPlatform
}) => {
  return (
    <header className="sticky top-0 z-40 bg-neutral-950/95 backdrop-blur-md border-b border-neutral-800 text-white transition-all shadow-2xl">
      {/* Top Notice Ticker Bar */}
      <div className="bg-gradient-to-r from-blue-950 via-neutral-900 to-slate-950 px-4 py-1.5 text-xs text-neutral-300 flex justify-between items-center border-b border-blue-900/30">
        <div className="flex items-center space-x-2 truncate">
          <span className="bg-yellow-400 text-black px-2 py-0.5 rounded-full font-black text-[10px] tracking-wider uppercase">NBC League V3.5</span>
          <span className="text-neutral-300 hidden sm:inline font-semibold tracking-wide">Tanzania's #1 eFootball & PES Option Files — Simba SC, Yanga SC, Azam FC Mods</span>
          <span className="text-neutral-300 sm:hidden font-semibold">Tanzania Mods Hub</span>
        </div>
        <div className="flex items-center space-x-3 text-[11px] font-mono shrink-0">
          <span className="flex items-center text-blue-400 font-bold">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping mr-1.5"></span>
            LIVE UPDATE
          </span>
          <span className="text-neutral-600 hidden md:inline">|</span>
          <span className="text-neutral-300 font-bold hidden md:inline">PS5 • PS4 • PC • MOBILE</span>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo & Brand */}
        <div 
          onClick={() => setActiveTab('patches')}
          className="flex items-center space-x-3 cursor-pointer group shrink-0"
        >
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-black italic text-white shadow-lg shadow-blue-900/50 group-hover:scale-105 transition-transform border border-blue-400/30">
            NB
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl sm:text-2xl font-black tracking-tighter uppercase italic text-white">
                eFootball <span className="text-blue-500">NBC</span>
              </h1>
              <span className="bg-yellow-400 text-black px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider">
                TZ
              </span>
            </div>
            <p className="text-[11px] text-neutral-400 font-bold uppercase tracking-widest hidden sm:block">
              Tanzania Option Files & Modding Hub
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md relative hidden md:block">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="Search Simba, Yanga, Kits, Swahili Audio, Stadiums..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-neutral-900 border border-neutral-700/80 rounded-full pl-10 pr-4 py-2 text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-neutral-500 hover:text-neutral-300 font-bold uppercase"
            >
              Clear
            </button>
          )}
        </div>

        {/* Platform Quick Selector */}
        <div className="flex items-center space-x-2 shrink-0">
          <div className="bg-neutral-900 p-1 rounded-full border border-neutral-800 flex items-center text-xs">
            {['All', 'PS4', 'PS5', 'PC', 'Mobile'].map((p) => (
              <button
                key={p}
                onClick={() => setSelectedPlatform(p)}
                className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  selectedPlatform === p
                    ? 'bg-blue-600 text-white shadow-md font-extrabold'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Search Input */}
      <div className="px-4 pb-2 md:hidden">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="Search Simba, Yanga, Patches, Kits..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-neutral-900 border border-neutral-800 rounded-full pl-9 pr-4 py-2 text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Main Nav Tabs */}
      <div className="max-w-7xl mx-auto px-4 overflow-x-auto no-scrollbar border-t border-neutral-800/80">
        <nav className="flex space-x-2 sm:space-x-3 py-2 text-xs font-bold uppercase tracking-wider text-neutral-400">
          <button
            onClick={() => setActiveTab('patches')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'patches'
                ? 'bg-blue-600 text-white font-black shadow-lg shadow-blue-950 border border-blue-400/40'
                : 'hover:text-white hover:bg-neutral-900'
            }`}
          >
            <Download className="w-4 h-4 text-blue-300" />
            <span>Option Files & Patches</span>
            <span className="bg-yellow-400 text-black text-[9px] px-1.5 py-0.2 rounded-full font-black ml-1 uppercase">
              V3.5
            </span>
          </button>

          <button
            onClick={() => setActiveTab('clubs')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'clubs'
                ? 'bg-amber-500 text-black font-black shadow-lg border border-amber-400'
                : 'hover:text-white hover:bg-neutral-900'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-black" />
            <span>NBC Clubs & Player Stats</span>
          </button>

          <button
            onClick={() => setActiveTab('guide')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'guide'
                ? 'bg-blue-500/20 text-blue-400 font-black border border-blue-500/40'
                : 'hover:text-white hover:bg-neutral-900'
            }`}
          >
            <Compass className="w-4 h-4 text-blue-400" />
            <span>USB Setup & Installation Guide</span>
          </button>

          <button
            onClick={() => setActiveTab('checker')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'checker'
                ? 'bg-purple-500/20 text-purple-300 font-black border border-purple-500/40'
                : 'hover:text-white hover:bg-neutral-900'
            }`}
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Compatibility Helper</span>
          </button>

          <button
            onClick={() => setActiveTab('community')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'community' || activeTab === 'tournaments'
                ? 'bg-rose-500/20 text-rose-300 font-black border border-rose-500/40'
                : 'hover:text-white hover:bg-neutral-900'
            }`}
          >
            <MessageSquare className="w-4 h-4 text-rose-400" />
            <span>Community & Patch Requests</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
