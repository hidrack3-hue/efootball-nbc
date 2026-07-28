import React from 'react';
import { Download, Sparkles, CheckCircle2, ShieldAlert, Play, ArrowRight, Zap, Trophy, HardDrive, Smartphone } from 'lucide-react';
import { OptionFilePatch } from '../types';

interface HeroBannerProps {
  featuredPatch: OptionFilePatch;
  onDownloadClick: (patch: OptionFilePatch) => void;
  onGuideClick: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  featuredPatch,
  onDownloadClick,
  onGuideClick
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 my-6">
      {/* 1. Main Hero Bento Card: Featured Patch */}
      <div className="lg:col-span-8 bg-gradient-to-br from-blue-700 via-blue-900 to-slate-950 rounded-[2.5rem] p-6 sm:p-10 flex flex-col justify-between border border-blue-500/30 relative overflow-hidden shadow-2xl min-h-[380px]">
        {/* Glow shape */}
        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-blue-500 rounded-full opacity-25 blur-3xl pointer-events-none" />
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none select-none text-9xl font-black italic tracking-tighter hidden sm:block">
          NBC
        </div>

        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider inline-block shadow">
              New Version 3.5
            </span>
            <span className="bg-white/10 backdrop-blur-md text-blue-100 border border-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
              185 MB ZIP • Tested PS5 / PS4
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black leading-none mb-4 uppercase italic tracking-tighter text-white">
            NBC Premier<br />
            <span className="text-yellow-400">League AIO</span>
          </h2>

          <p className="text-blue-100/90 max-w-lg text-xs sm:text-sm leading-relaxed font-medium mb-6">
            Get the complete Tanzanian football experience on PS5, PS4, PC & Mobile! Custom kits, commentary in Kiswahili, Mkapa Stadium, and 100% accurate player faces for all 16 clubs.
          </p>
        </div>

        {/* Feature badges & action buttons */}
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap gap-2 text-[11px] font-bold">
            <span className="bg-blue-950/80 text-blue-200 border border-blue-400/30 px-3 py-1 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-yellow-400" />
              Simba & Yanga Official Kits
            </span>
            <span className="bg-blue-950/80 text-blue-200 border border-blue-400/30 px-3 py-1 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-yellow-400" />
              Swahili Commentary Audio
            </span>
            <span className="bg-blue-950/80 text-blue-200 border border-blue-400/30 px-3 py-1 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-yellow-400" />
              No Jailbreak Required
            </span>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onDownloadClick(featuredPatch)}
              className="bg-white text-black hover:bg-yellow-400 px-6 sm:px-8 py-3.5 rounded-2xl font-black text-xs sm:text-sm uppercase tracking-wider transition-all hover:scale-105 shadow-xl flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4 text-black" />
              <span>Download Patch V3.5</span>
            </button>
            <button
              onClick={onGuideClick}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-6 sm:px-8 py-3.5 rounded-2xl font-black text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2"
            >
              <HardDrive className="w-4 h-4 text-yellow-400" />
              <span>USB Setup Guide</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Team Spotlights Bento Column */}
      <div className="lg:col-span-4 flex flex-col gap-4">
        {/* Simba SC Bento Card */}
        <div className="bg-red-600 rounded-[2.5rem] p-6 flex flex-col justify-end border-4 border-red-500 shadow-xl relative overflow-hidden min-h-[180px] group cursor-pointer hover:scale-[1.02] transition-transform">
          <div className="absolute top-4 left-6 opacity-20 text-6xl font-black italic select-none text-white tracking-tighter">
            SIMBA
          </div>
          <div className="relative z-10">
            <span className="bg-white text-red-600 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider inline-block mb-1">
              Msimbazi Lions
            </span>
            <h3 className="text-3xl font-black uppercase italic text-white tracking-tight">Simba SC</h3>
            <p className="text-red-100 text-xs font-bold uppercase tracking-widest opacity-90">
              2025/26 Kit Pack + Faces (Chama, Pacome)
            </p>
          </div>
        </div>

        {/* Yanga SC Bento Card */}
        <div className="bg-yellow-400 rounded-[2.5rem] p-6 flex flex-col justify-end border-4 border-yellow-300 shadow-xl relative overflow-hidden min-h-[180px] group cursor-pointer hover:scale-[1.02] transition-transform">
          <div className="absolute top-4 left-6 opacity-20 text-6xl font-black italic select-none text-black tracking-tighter">
            YANGA
          </div>
          <div className="relative z-10">
            <span className="bg-black text-yellow-400 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider inline-block mb-1">
              Jangwani Green
            </span>
            <h3 className="text-3xl font-black uppercase italic text-black tracking-tight">Yanga SC</h3>
            <p className="text-black text-xs font-bold uppercase tracking-widest opacity-90">
              Wananchi Edition Mod + Chants
            </p>
          </div>
        </div>
      </div>

      {/* 3. Bottom Bento Row: Stats + Platform Support + Azam Mini Card */}
      <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Community Stats Bento Tile */}
        <div className="md:col-span-4 bg-neutral-900 rounded-[2.5rem] p-6 border border-neutral-800 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <div>
              <div className="text-4xl font-black text-blue-500 tracking-tight">15K+</div>
              <div className="text-[10px] uppercase tracking-widest text-neutral-400 font-bold">Active TZ Gamers</div>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center text-green-400 text-xs font-mono font-bold bg-green-500/10 px-2.5 py-1 rounded-full border border-green-500/20">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse mr-1.5" />
                432 Online
              </span>
            </div>
          </div>
          <div className="w-full space-y-2 mt-4 text-[11px] font-mono">
            <div className="flex justify-between items-center border-b border-neutral-800 pb-1.5 text-neutral-300">
              <span className="opacity-60">Latest Option File</span>
              <span className="text-blue-400 font-bold">NBC Premier V3.5</span>
            </div>
            <div className="flex justify-between items-center text-neutral-300">
              <span className="opacity-60">Daily Downloads</span>
              <span className="font-bold text-white">1,480+ ZIPs</span>
            </div>
          </div>
        </div>

        {/* Platform Support Pill */}
        <div className="md:col-span-4 bg-neutral-900 rounded-[2.5rem] p-6 border border-neutral-800 flex flex-col justify-between">
          <span className="text-xs font-black uppercase tracking-widest text-neutral-400 mb-2 block">
            Supported Platforms
          </span>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-neutral-950 p-3 rounded-2xl border border-neutral-800 text-center">
              <span className="text-sm font-black text-white block">PLAYSTATION</span>
              <span className="text-[10px] text-blue-400 font-mono font-bold">PS5 & PS4 USB</span>
            </div>
            <div className="bg-neutral-950 p-3 rounded-2xl border border-neutral-800 text-center">
              <span className="text-sm font-black text-white block">PC & MOBILE</span>
              <span className="text-[10px] text-yellow-400 font-mono font-bold">eFootball 2025</span>
            </div>
          </div>
        </div>

        {/* Azam FC / Stadium Render Mini Card */}
        <div className="md:col-span-4 bg-blue-600 rounded-[2.5rem] p-6 flex items-center gap-4 border-4 border-blue-500 shadow-lg text-white">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center font-black text-2xl text-yellow-400 shrink-0 border border-white/20">
            AFC
          </div>
          <div>
            <span className="bg-white/20 text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
              Azam Complex
            </span>
            <h3 className="text-xl font-black uppercase italic tracking-tight">Azam FC Mod</h3>
            <p className="text-blue-100 text-xs opacity-90 line-clamp-1">
              Chamazi Stadium 1:1 Render
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
