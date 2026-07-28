import React, { useState } from 'react';
import { ShieldCheck, User, Shirt, MapPin, Trophy, Sparkles, ChevronRight, Activity, ArrowUpRight } from 'lucide-react';
import { NBCClub, PlayerStats } from '../types';

interface ClubsDatabaseProps {
  clubs: NBCClub[];
  onSelectClub: (club: NBCClub) => void;
}

export const ClubsDatabase: React.FC<ClubsDatabaseProps> = ({
  clubs,
  onSelectClub
}) => {
  const [selectedCity, setSelectedCity] = useState<string>('All');

  const cities = ['All', ...Array.from(new Set(clubs.map((c) => c.city)))];

  const filteredClubs = selectedCity === 'All' 
    ? clubs 
    : clubs.filter((c) => c.city === selectedCity);

  return (
    <div className="space-y-6">
      {/* Section Header Bento Tile */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-neutral-900 p-6 sm:p-8 rounded-[2.5rem] border border-neutral-800 shadow-xl">
        <div>
          <div className="flex items-center space-x-2 text-yellow-400 font-black text-xs uppercase tracking-widest mb-1">
            <Trophy className="w-4 h-4 text-yellow-400" />
            <span>NBC Premier League Database 2025/2026</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black uppercase italic tracking-tighter text-white">
            NBC Premier Clubs & Player OVR
          </h2>
          <p className="text-xs text-neutral-400 mt-1 font-medium max-w-xl">
            Official in-game player ratings (OVR), kits, managers, and star stats for Simba SC, Yanga SC, Azam FC, Singida Black Stars & all 16 clubs.
          </p>
        </div>

        {/* City Filter Pills */}
        <div className="flex items-center space-x-1.5 bg-neutral-950 p-1.5 rounded-full border border-neutral-800 text-xs shrink-0 overflow-x-auto">
          <span className="text-neutral-500 font-bold uppercase tracking-wider text-[10px] px-3">City:</span>
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-3.5 py-1.5 rounded-full font-black text-xs uppercase tracking-wider transition-all cursor-pointer ${
                selectedCity === city
                  ? 'bg-yellow-400 text-black shadow-lg font-extrabold'
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Clubs Grid Bento Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredClubs.map((club) => (
          <div
            key={club.id}
            onClick={() => onSelectClub(club)}
            className="bg-neutral-900 border border-neutral-800 rounded-[2.5rem] p-6 sm:p-8 hover:border-yellow-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-950/20 cursor-pointer group flex flex-col justify-between"
          >
            <div>
              {/* Club Top Row Badge & Ratings */}
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-14 h-14 rounded-2xl ${club.badgeBg} ${club.badgeTextColor} flex items-center justify-center font-black text-xl shadow-xl uppercase tracking-wider shrink-0 border border-white/20`}>
                    {club.shortName.slice(0, 3)}
                  </div>
                  <div>
                    <h3 className="font-black text-xl text-white group-hover:text-yellow-400 transition-colors flex items-center uppercase italic tracking-tight">
                      {club.name}
                      <ArrowUpRight className="w-5 h-5 ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-yellow-400" />
                    </h3>
                    <p className="text-xs text-neutral-400 font-bold uppercase tracking-wider">{club.nickname}</p>
                  </div>
                </div>

                {/* Overall Rating Pill */}
                <div className="bg-neutral-950 px-3.5 py-2 rounded-2xl border border-neutral-800 text-right">
                  <span className="text-[9px] text-neutral-500 font-mono font-bold block uppercase tracking-wider">OVR RATING</span>
                  <span className="text-xl font-black text-yellow-400">{club.ovrRating}</span>
                </div>
              </div>

              {/* Ratings Bar Breakdown */}
              <div className="grid grid-cols-3 gap-2 my-5 bg-neutral-950 p-3.5 rounded-2xl border border-neutral-800 text-center text-xs">
                <div>
                  <span className="text-[9px] text-neutral-500 font-mono font-bold block uppercase tracking-wider">ATTACK</span>
                  <span className="font-black text-emerald-400 text-base">{club.attackRating}</span>
                </div>
                <div className="border-x border-neutral-800">
                  <span className="text-[9px] text-neutral-500 font-mono font-bold block uppercase tracking-wider">MIDFIELD</span>
                  <span className="font-black text-blue-400 text-base">{club.midfieldRating}</span>
                </div>
                <div>
                  <span className="text-[9px] text-neutral-500 font-mono font-bold block uppercase tracking-wider">DEFENSE</span>
                  <span className="font-black text-yellow-400 text-base">{club.defenseRating}</span>
                </div>
              </div>

              {/* Star Players Teaser */}
              <div className="space-y-2 my-3">
                <span className="text-[10px] text-neutral-400 font-black uppercase tracking-widest block">
                  Star Players In Game:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {club.starPlayers.slice(0, 3).map((player, idx) => (
                    <span
                      key={idx}
                      className="bg-neutral-950 text-neutral-200 text-xs px-3 py-1.5 rounded-full border border-neutral-800 flex items-center space-x-1.5 font-bold"
                    >
                      <span className="text-yellow-400 font-mono text-[11px]">#{player.number}</span>
                      <span>{player.name}</span>
                      <span className="bg-yellow-400/20 text-yellow-300 text-[10px] px-1.5 py-0.2 rounded-full font-mono font-black">
                        {player.overall}
                      </span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Stadium & City Info */}
              <div className="flex items-center justify-between text-xs text-neutral-400 pt-3 border-t border-neutral-800/80 font-mono">
                <span className="flex items-center">
                  <MapPin className="w-3.5 h-3.5 mr-1 text-neutral-500" />
                  {club.stadium} ({club.stadiumCapacity})
                </span>
                <span className="font-bold">Coach: {club.manager}</span>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-neutral-800 flex items-center justify-between text-xs font-black uppercase tracking-wider text-yellow-400 group-hover:text-yellow-300">
              <span>View Full Roster & Kits</span>
              <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
