import React from 'react';
import { Download, Star, HardDrive, ShieldCheck, Check, Copy, ExternalLink, Sparkles, Volume2, Image as ImageIcon, MapPin, Monitor } from 'lucide-react';
import { OptionFilePatch } from '../types';

interface PatchCardProps {
  patch: OptionFilePatch;
  onSelectPatch: (patch: OptionFilePatch) => void;
  onQuickDownload: (patch: OptionFilePatch) => void;
}

export const PatchCard: React.FC<PatchCardProps> = ({
  patch,
  onSelectPatch,
  onQuickDownload
}) => {
  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'option_file':
        return { label: 'Option File', bg: 'bg-blue-600 text-white border-blue-400/40', icon: HardDrive };
      case 'kit_pack':
        return { label: 'Kit Pack', bg: 'bg-yellow-400 text-black border-yellow-300', icon: ImageIcon };
      case 'stadium':
        return { label: 'Stadium Mod', bg: 'bg-emerald-500 text-black border-emerald-400', icon: MapPin };
      case 'audio_commentary':
        return { label: 'Swahili Audio', bg: 'bg-rose-600 text-white border-rose-400', icon: Volume2 };
      case 'face_pack':
        return { label: 'Face Pack', bg: 'bg-purple-600 text-white border-purple-400', icon: Sparkles };
      case 'scoreboard':
        return { label: 'TV Graphics', bg: 'bg-cyan-500 text-black border-cyan-400', icon: Monitor };
      default:
        return { label: 'Patch Mod', bg: 'bg-neutral-800 text-neutral-200 border-neutral-700', icon: HardDrive };
    }
  };

  const badgeInfo = getCategoryBadge(patch.category);
  const CategoryIcon = badgeInfo.icon;

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-[2rem] overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-950/30 flex flex-col group">
      {/* Top Preview Image & Tags */}
      <div className="relative h-48 overflow-hidden bg-neutral-950 cursor-pointer" onClick={() => onSelectPatch(patch)}>
        <img
          src={patch.previewImage}
          alt={patch.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent" />

        {/* Category Badge & Featured Tag */}
        <div className="absolute top-3 left-3 flex items-center space-x-1.5 flex-wrap gap-1">
          <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border shadow-md backdrop-blur-md ${badgeInfo.bg}`}>
            <CategoryIcon className="w-3.5 h-3.5 mr-1" />
            {badgeInfo.label}
          </span>
          {patch.isFeatured && (
            <span className="bg-yellow-400 text-black text-[10px] font-black px-2.5 py-1 rounded-full shadow uppercase tracking-wider">
              Popular
            </span>
          )}
        </div>

        {/* File Size & Version Tag */}
        <div className="absolute bottom-3 right-3 bg-neutral-950/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono font-bold text-neutral-300 border border-neutral-800">
          {patch.fileSize} • {patch.version}
        </div>
      </div>

      {/* Main Details Section */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Rating & Downloads */}
          <div className="flex items-center justify-between text-xs text-neutral-400 mb-2">
            <div className="flex items-center space-x-1 text-yellow-400 font-black">
              <Star className="w-3.5 h-3.5 fill-yellow-400" />
              <span>{patch.rating}</span>
              <span className="text-neutral-500 font-normal">({patch.downloadCount.toLocaleString()} downloads)</span>
            </div>
            <span className="text-[10px] text-neutral-500 font-mono uppercase">{patch.releaseDate}</span>
          </div>

          <h3 
            onClick={() => onSelectPatch(patch)}
            className="font-black text-lg text-white group-hover:text-blue-400 transition-colors cursor-pointer line-clamp-1 uppercase italic tracking-tight"
          >
            {patch.title}
          </h3>

          <p className="text-xs text-neutral-400 line-clamp-2 mt-1.5 leading-relaxed font-medium">
            {patch.description}
          </p>

          {/* Platform Support Pills */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {patch.platform.map((p) => (
              <span key={p} className="bg-neutral-950 text-neutral-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-neutral-800 uppercase tracking-wider">
                {p}
              </span>
            ))}
            <span className="bg-blue-950/80 text-blue-300 border border-blue-800/50 text-[10px] font-mono px-2.5 py-0.5 rounded-full">
              {patch.gameVersion.join(' • ')}
            </span>
          </div>
        </div>

        {/* Card Action Buttons */}
        <div className="pt-3 border-t border-neutral-800/80 flex items-center gap-2">
          <button
            onClick={() => onSelectPatch(patch)}
            className="flex-1 py-2.5 px-3 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-neutral-200 text-xs font-bold uppercase tracking-wider text-center border border-neutral-800 transition-all cursor-pointer"
          >
            Included Clubs
          </button>

          <button
            onClick={() => onQuickDownload(patch)}
            className="py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer shadow-lg shadow-blue-950"
            title="Download Patch ZIP"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </button>
        </div>
      </div>
    </div>
  );
};
