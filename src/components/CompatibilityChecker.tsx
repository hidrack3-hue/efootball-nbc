import React, { useState } from 'react';
import { Sparkles, CheckCircle2, AlertCircle, HardDrive, Monitor, Smartphone, ArrowRight, Download, RefreshCw } from 'lucide-react';
import { OptionFilePatch, PlatformType, GameVersionType } from '../types';

interface CompatibilityCheckerProps {
  patches: OptionFilePatch[];
  onSelectPatch: (patch: OptionFilePatch) => void;
}

export const CompatibilityChecker: React.FC<CompatibilityCheckerProps> = ({
  patches,
  onSelectPatch
}) => {
  const [platform, setPlatform] = useState<PlatformType>('PS5');
  const [gameVersion, setGameVersion] = useState<GameVersionType>('PES 2021');
  const [hasUSB, setHasUSB] = useState<boolean>(true);

  // Calculate compatible patches
  const compatiblePatches = patches.filter((p) => {
    const supportsPlatform = p.platform.includes('All' as any) || p.platform.includes(platform as any);
    const supportsGame = p.gameVersion.includes('All' as any) || p.gameVersion.includes(gameVersion as any);
    return supportsPlatform && supportsGame;
  });

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-[2.5rem] p-6 sm:p-8 space-y-6 shadow-2xl">
      {/* Title */}
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center font-black text-xl shadow-lg border border-purple-400">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl sm:text-3xl font-black uppercase italic tracking-tighter text-white">
            Option File Compatibility Helper
          </h2>
          <p className="text-xs text-neutral-400 font-medium">
            Select your platform and game version to filter compatible Tanzanian Option Files instantly.
          </p>
        </div>
      </div>

      {/* Inputs Form Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-neutral-950 p-6 rounded-[2rem] border border-neutral-800">
        
        {/* Step 1: Device / Console */}
        <div className="space-y-2">
          <label className="text-xs font-black text-yellow-400 uppercase tracking-widest block">
            1. Platform Device:
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            {(['PS4', 'PS5', 'PC', 'Mobile'] as PlatformType[]).map((p) => (
              <button
                key={p}
                onClick={() => setPlatform(p)}
                className={`py-2.5 px-3 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  platform === p
                    ? 'bg-purple-600 text-white shadow-lg border border-purple-400'
                    : 'bg-neutral-900 text-neutral-400 border border-neutral-800 hover:text-white'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Game Version */}
        <div className="space-y-2">
          <label className="text-xs font-black text-yellow-400 uppercase tracking-widest block">
            2. Game Title & Version:
          </label>
          <select
            value={gameVersion}
            onChange={(e) => setGameVersion(e.target.value as GameVersionType)}
            className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-3 text-xs text-white font-bold focus:outline-none focus:border-purple-500"
          >
            <option value="PES 2021">PES 2021 (Season Update)</option>
            <option value="eFootball 2025">eFootball 2025</option>
            <option value="eFootball 2024">eFootball 2024</option>
            <option value="Football Life">SP Football Life 2024/2025</option>
          </select>
        </div>

        {/* Step 3: USB Ready check */}
        <div className="space-y-2">
          <label className="text-xs font-black text-yellow-400 uppercase tracking-widest block">
            3. USB Flash Drive Available?
          </label>
          <div className="flex items-center space-x-2 pt-1">
            <button
              onClick={() => setHasUSB(true)}
              className={`flex-1 py-2.5 px-3 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                hasUSB
                  ? 'bg-emerald-600 text-white shadow'
                  : 'bg-neutral-900 text-neutral-400 border border-neutral-800'
              }`}
            >
              Yes (USB Ready)
            </button>
            <button
              onClick={() => setHasUSB(false)}
              className={`flex-1 py-2.5 px-3 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                !hasUSB
                  ? 'bg-rose-600 text-white shadow'
                  : 'bg-neutral-900 text-neutral-400 border border-neutral-800'
              }`}
            >
              No USB
            </button>
          </div>
        </div>

      </div>

      {/* Diagnostic Result Summary */}
      <div className="bg-gradient-to-r from-purple-950/80 via-neutral-950 to-neutral-950 p-6 rounded-[2rem] border border-purple-500/30 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Compatibility Analysis ({compatiblePatches.length} Compatible Mods Found)</span>
          </h3>
          <span className="text-xs font-mono font-bold text-purple-300">
            {platform} • {gameVersion}
          </span>
        </div>

        <p className="text-xs text-neutral-300 leading-relaxed font-medium">
          {platform === 'PS4' || platform === 'PS5' ? (
            hasUSB ? (
              <span className="text-emerald-300 font-bold">
                ✅ USB Ready! Your PlayStation supports importing this Option File directly via the <strong>/WEPES/</strong> folder on your USB flash drive.
              </span>
            ) : (
              <span className="text-yellow-300 font-bold">
                ⚠️ USB required for PlayStation. Format a USB drive to FAT32 or exFAT to transfer the Option File from PC or phone (OTG).
              </span>
            )
          ) : platform === 'PC' ? (
            <span className="text-purple-300 font-bold">
              💻 On PC, you can install Option Files or use Football Life Sider / livecpk for 1:1 Mkapa Stadium 3D models and crowd chants!
            </span>
          ) : (
            <span className="text-cyan-300 font-bold">
              📱 On eFootball Mobile, download the PNG Kit Packs to import custom kits for Simba SC, Yanga SC & Azam FC.
            </span>
          )}
        </p>
      </div>

      {/* Matching Patches Grid */}
      <div className="space-y-3">
        <h4 className="text-xs font-black text-neutral-400 uppercase tracking-widest">
          Compatible Option Files & Patches:
        </h4>

        {compatiblePatches.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {compatiblePatches.map((patch) => (
              <div
                key={patch.id}
                onClick={() => onSelectPatch(patch)}
                className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 hover:border-purple-500/50 transition-all cursor-pointer flex items-center justify-between group"
              >
                <div>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase block">
                    {patch.category.replace('_', ' ')} • {patch.fileSize}
                  </span>
                  <h5 className="font-black text-sm text-white group-hover:text-purple-300 transition-colors uppercase italic tracking-tight">
                    {patch.title}
                  </h5>
                </div>
                <ArrowRight className="w-5 h-5 text-purple-400 transform group-hover:translate-x-1 transition-transform" />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-xs text-neutral-500 bg-neutral-950 rounded-2xl border border-neutral-800 font-bold uppercase">
            No exact patch match found for this configuration. Try selecting "PES 2021" or "PS5".
          </div>
        )}
      </div>
    </div>
  );
};
