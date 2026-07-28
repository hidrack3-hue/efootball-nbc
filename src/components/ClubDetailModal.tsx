import React, { useState } from 'react';
import { X, ShieldCheck, User, Shirt, MapPin, Trophy, Sparkles, Activity, Zap, Award } from 'lucide-react';
import { NBCClub, PlayerStats } from '../types';

interface ClubDetailModalProps {
  club: NBCClub | null;
  onClose: () => void;
}

export const ClubDetailModal: React.FC<ClubDetailModalProps> = ({
  club,
  onClose
}) => {
  if (!club) return null;

  const [activeTab, setActiveTab] = useState<'squad' | 'kits' | 'info'>('squad');
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerStats>(club.starPlayers[0]);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-neutral-900 border border-neutral-800 rounded-[2.5rem] max-w-4xl w-full overflow-hidden shadow-2xl relative my-8 animate-in fade-in zoom-in duration-200">
        
        {/* Header Bar */}
        <div className="bg-neutral-950 px-8 py-6 border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className={`w-14 h-14 rounded-2xl ${club.badgeBg} ${club.badgeTextColor} flex items-center justify-center font-black text-2xl shadow-lg uppercase border border-white/20`}>
              {club.shortName.slice(0, 3)}
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-black uppercase italic tracking-tight text-white flex items-center">
                {club.name}
              </h2>
              <p className="text-xs text-yellow-400 font-bold uppercase tracking-wider mt-0.5">{club.nickname} • {club.city}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="bg-neutral-950 px-8 border-b border-neutral-800 flex space-x-6 text-xs font-black uppercase tracking-wider text-neutral-400 overflow-x-auto">
          <button
            onClick={() => setActiveTab('squad')}
            className={`py-4 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'squad'
                ? 'border-yellow-400 text-yellow-400'
                : 'border-transparent hover:text-white'
            }`}
          >
            Squad & Player Ratings ({club.starPlayers.length})
          </button>
          <button
            onClick={() => setActiveTab('kits')}
            className={`py-4 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'kits'
                ? 'border-yellow-400 text-yellow-400'
                : 'border-transparent hover:text-white'
            }`}
          >
            2025/2026 Kits ({club.kits.length})
          </button>
          <button
            onClick={() => setActiveTab('info')}
            className={`py-4 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'info'
                ? 'border-yellow-400 text-yellow-400'
                : 'border-transparent hover:text-white'
            }`}
          >
            Club Bio & Stadium
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto text-neutral-200">
          
          {/* TAB 1: SQUAD & PLAYER RATINGS */}
          {activeTab === 'squad' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Left Roster Selector */}
              <div className="md:col-span-5 space-y-2">
                <h3 className="text-xs font-black text-white uppercase tracking-widest mb-2">
                  Select Player:
                </h3>
                <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                  {club.starPlayers.map((player) => (
                    <div
                      key={player.name}
                      onClick={() => setSelectedPlayer(player)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                        selectedPlayer.name === player.name
                          ? 'bg-blue-600 border-blue-500 text-white shadow-lg'
                          : 'bg-neutral-950 border-neutral-800 text-neutral-300 hover:bg-neutral-800'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="w-8 h-8 rounded-xl bg-neutral-900 border border-neutral-700 flex items-center justify-center text-xs font-mono font-bold text-yellow-400">
                          #{player.number}
                        </span>
                        <div>
                          <p className="text-xs font-bold text-white">{player.name}</p>
                          <p className="text-[10px] text-neutral-400 font-medium">{player.position} • {player.nationality}</p>
                        </div>
                      </div>

                      <div className="w-9 h-9 rounded-xl bg-yellow-400 text-black font-black text-sm flex items-center justify-center shadow">
                        {player.overall}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Player Radar Card */}
              <div className="md:col-span-7 bg-neutral-950 p-6 rounded-[2rem] border border-neutral-800 space-y-4 shadow-xl">
                <div className="flex items-start justify-between border-b border-neutral-800 pb-4">
                  <div>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block font-bold">
                      PES / eFootball PLAYER CARD
                    </span>
                    <h3 className="text-2xl font-black text-white italic uppercase tracking-tight">{selectedPlayer.name}</h3>
                    <p className="text-xs text-yellow-400 font-bold uppercase tracking-wider mt-0.5">
                      {selectedPlayer.position} • Nationality: {selectedPlayer.nationality}
                    </p>
                  </div>
                  <div className="text-center bg-yellow-400 text-black p-3.5 rounded-2xl shadow-lg">
                    <span className="text-[10px] font-black uppercase block tracking-wider">OVR</span>
                    <span className="text-2xl font-black">{selectedPlayer.overall}</span>
                  </div>
                </div>

                {/* Attributes Hex Breakdown */}
                <div className="grid grid-cols-2 gap-3 text-xs font-medium">
                  <div className="bg-neutral-900 p-3 rounded-2xl border border-neutral-800 flex items-center justify-between">
                    <span className="text-neutral-400 font-mono">Pace (PAC)</span>
                    <span className="font-extrabold text-emerald-400">{selectedPlayer.pace}</span>
                  </div>
                  <div className="bg-neutral-900 p-3 rounded-2xl border border-neutral-800 flex items-center justify-between">
                    <span className="text-neutral-400 font-mono">Shooting (SHO)</span>
                    <span className="font-extrabold text-yellow-400">{selectedPlayer.shooting}</span>
                  </div>
                  <div className="bg-neutral-900 p-3 rounded-2xl border border-neutral-800 flex items-center justify-between">
                    <span className="text-neutral-400 font-mono">Passing (PAS)</span>
                    <span className="font-extrabold text-blue-400">{selectedPlayer.passing}</span>
                  </div>
                  <div className="bg-neutral-900 p-3 rounded-2xl border border-neutral-800 flex items-center justify-between">
                    <span className="text-neutral-400 font-mono">Dribbling (DRI)</span>
                    <span className="font-extrabold text-purple-400">{selectedPlayer.dribbling}</span>
                  </div>
                  <div className="bg-neutral-900 p-3 rounded-2xl border border-neutral-800 flex items-center justify-between">
                    <span className="text-neutral-400 font-mono">Defending (DEF)</span>
                    <span className="font-extrabold text-rose-400">{selectedPlayer.defending}</span>
                  </div>
                  <div className="bg-neutral-900 p-3 rounded-2xl border border-neutral-800 flex items-center justify-between">
                    <span className="text-neutral-400 font-mono">Physical (PHY)</span>
                    <span className="font-extrabold text-cyan-400">{selectedPlayer.physical}</span>
                  </div>
                </div>

                {/* Special Skill */}
                <div className="bg-yellow-950/30 border border-yellow-500/30 p-4 rounded-2xl text-xs flex items-center space-x-3">
                  <Zap className="w-5 h-5 text-yellow-400 shrink-0" />
                  <div>
                    <span className="text-yellow-400 font-black uppercase text-[10px] tracking-wider block">In-Game Special Ability</span>
                    <span className="text-neutral-200 font-semibold">{selectedPlayer.specialSkill}</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: KITS SHOWCASE */}
          {activeTab === 'kits' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {club.kits.map((kit) => (
                <div key={kit.type} className="bg-neutral-950 p-6 rounded-[2rem] border border-neutral-800 space-y-3 shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="bg-yellow-400 text-black font-black text-[10px] px-3 py-1 rounded-full uppercase tracking-wider">
                      {kit.type} Uniform
                    </span>
                    <span className="text-xs font-mono text-neutral-400 font-bold">Sponsor: {kit.sponsor}</span>
                  </div>

                  <h4 className="font-black text-lg text-white italic uppercase tracking-tight">{kit.name}</h4>
                  <p className="text-xs text-neutral-400 font-medium">{kit.description}</p>

                  {/* Swatch Colors */}
                  <div className="flex items-center space-x-2 pt-2">
                    <span className="text-[11px] text-neutral-500 font-mono font-bold uppercase">Kit Swatches:</span>
                    {kit.colors.map((c, i) => (
                      <div
                        key={i}
                        className="w-6 h-6 rounded-full border-2 border-neutral-700 shadow"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: CLUB INFO */}
          {activeTab === 'info' && (
            <div className="space-y-4">
              <div className="bg-neutral-950 p-6 rounded-[2rem] border border-neutral-800 space-y-3 shadow-lg">
                <h3 className="text-xs font-black text-yellow-400 uppercase tracking-widest">Club History & Origins:</h3>
                <p className="text-xs text-neutral-300 leading-relaxed font-medium">{club.history}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 space-y-1 shadow-md">
                  <span className="text-neutral-500 font-mono font-bold block uppercase text-[10px] tracking-wider">STADIUM</span>
                  <p className="font-black text-white text-base">{club.stadium}</p>
                  <p className="text-neutral-400 font-medium">Capacity: {club.stadiumCapacity}</p>
                </div>

                <div className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 space-y-1 shadow-md">
                  <span className="text-neutral-500 font-mono font-bold block uppercase text-[10px] tracking-wider">MANAGER</span>
                  <p className="font-black text-white text-base">{club.manager}</p>
                  <p className="text-neutral-400 font-medium">Rivalry: {club.rivalClub}</p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="bg-neutral-950 px-8 py-5 border-t border-neutral-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-black uppercase rounded-full cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
