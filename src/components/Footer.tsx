import React from 'react';
import { Gamepad2, Heart, ShieldAlert, Trophy, HardDrive, Download } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-800 text-neutral-400 text-xs py-12 px-4 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Col 1: Brand Bento Box */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-[2rem] p-6 space-y-3 md:col-span-1 shadow-lg">
          <div className="flex items-center space-x-2">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black shadow-lg">
              <Gamepad2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-black text-lg text-white uppercase italic tracking-tight">
              eFootball <span className="text-yellow-400">NBC</span>
            </span>
          </div>

          <p className="text-neutral-400 text-xs leading-relaxed font-medium">
            Dedicated mobile & web platform for PlayStation, PC, and mobile football gamers in Tanzania. Access custom Option Files, Simba, Yanga, Azam FC & NBC Premier League patches.
          </p>

          <p className="text-[11px] text-neutral-500 font-mono font-bold">
            © 2026 eFootball NBC Tanzania Community.
          </p>
        </div>

        {/* Col 2: Supported Platforms Bento Box */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-[2rem] p-6 space-y-2 shadow-lg">
          <h4 className="font-black text-white text-xs uppercase tracking-widest text-yellow-400">
            Platforms & Games
          </h4>
          <ul className="space-y-2 text-neutral-400 text-xs font-medium">
            <li className="flex items-center space-x-1.5"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span><span>PlayStation 5 (USB Import)</span></li>
            <li className="flex items-center space-x-1.5"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span><span>PlayStation 4 / Slim / Pro</span></li>
            <li className="flex items-center space-x-1.5"><span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span><span>PC (PES 2021 & Sider)</span></li>
            <li className="flex items-center space-x-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span><span>eFootball Mobile (Android)</span></li>
            <li className="flex items-center space-x-1.5"><span className="w-1.5 h-1.5 rounded-full bg-yellow-400"></span><span>Taifa Stars AFCON Patches</span></li>
          </ul>
        </div>

        {/* Col 3: Popular Clubs Bento Box */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-[2rem] p-6 space-y-2 shadow-lg">
          <h4 className="font-black text-white text-xs uppercase tracking-widest text-yellow-400">
            NBC Premier Clubs
          </h4>
          <ul className="space-y-2 text-neutral-400 text-xs font-medium">
            <li className="flex items-center space-x-1.5"><span className="w-1.5 h-1.5 rounded-full bg-red-500"></span><span>Simba SC (Wekundu wa Msimbazi)</span></li>
            <li className="flex items-center space-x-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span><span>Young Africans SC (Yanga SC)</span></li>
            <li className="flex items-center space-x-1.5"><span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span><span>Azam FC (Wanalambalamba)</span></li>
            <li className="flex items-center space-x-1.5"><span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span><span>Singida Black Stars FC</span></li>
            <li className="flex items-center space-x-1.5"><span className="w-1.5 h-1.5 rounded-full bg-neutral-400"></span><span>Coastal Union & KMC FC</span></li>
          </ul>
        </div>

        {/* Col 4: Disclaimer Bento Box */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-[2rem] p-6 space-y-3 shadow-lg flex flex-col justify-between">
          <div>
            <h4 className="font-black text-white text-xs uppercase tracking-widest text-yellow-400 mb-2">
              Disclaimer
            </h4>
            <div className="bg-neutral-950 p-3.5 rounded-2xl border border-neutral-800 text-[11px] leading-relaxed text-neutral-400 space-y-1 font-medium">
              <p className="flex items-start space-x-1.5">
                <ShieldAlert className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                <span>
                  Non-Commercial Community Fan Project. eFootball & PES are registered trademarks of Konami. NBC Premier League is managed by TFF.
                </span>
              </p>
            </div>
          </div>
          <p className="text-[11px] text-neutral-500 font-bold flex items-center pt-2">
            Made with <Heart className="w-3.5 h-3.5 text-rose-500 mx-1 fill-rose-500" /> for Tanzanian Gamers.
          </p>
        </div>

      </div>
    </footer>
  );
};
