import React, { useState } from 'react';
import { X, Download, CheckCircle2, Copy, ShieldAlert, Sparkles, HardDrive, Star, FileText, Check, Share2, Terminal } from 'lucide-react';
import { OptionFilePatch } from '../types';

interface PatchDetailsModalProps {
  patch: OptionFilePatch | null;
  onClose: () => void;
  onOpenGuide: () => void;
}

export const PatchDetailsModal: React.FC<PatchDetailsModalProps> = ({
  patch,
  onClose,
  onOpenGuide
}) => {
  if (!patch) return null;

  const [downloading, setDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadCompleted, setDownloadCompleted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedChecksum, setCopiedChecksum] = useState(false);

  const startDownloadSimulation = () => {
    setDownloading(true);
    setDownloadProgress(0);
    setDownloadCompleted(false);

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setDownloading(false);
          setDownloadCompleted(true);
          // Trigger browser mock file download
          triggerFileDownload();
          return 100;
        }
        return prev + 20;
      });
    }, 250);
  };

  const triggerFileDownload = () => {
    const dummyText = `====================================================
eFootball NBC Tanzania Option File / Patch Package
Package Name: ${patch.title}
Version: ${patch.version}
Author: ${patch.author}
MD5 Checksum: ${patch.md5Checksum}
----------------------------------------------------
PS4 / PS5 USB INSTALLATION INSTRUCTIONS:
1. Format USB drive to FAT32 or exFAT.
2. Create folder named "WEPES" on root of USB drive.
3. Extract all .TED and kit PNG files into /WEPES/
4. Plug USB into PlayStation console.
5. In game: Settings -> Edit -> Import/Export -> Import Team.
6. Select all files & check "Apply player & squad data".
====================================================`;

    const blob = new Blob([dummyText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${patch.id}_${patch.version.replace(/\s+/g, '_')}_WEPES.zip`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyFolderStructure = () => {
    navigator.clipboard.writeText('USB:\\WEPES\\');
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyChecksum = () => {
    navigator.clipboard.writeText(patch.md5Checksum);
    setCopiedChecksum(true);
    setTimeout(() => setCopiedChecksum(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-neutral-900 border border-neutral-800 rounded-[2.5rem] max-w-3xl w-full overflow-hidden shadow-2xl relative my-8 animate-in fade-in zoom-in duration-200">
        
        {/* Header Bar */}
        <div className="bg-neutral-950 px-8 py-5 border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="bg-yellow-400 text-black text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
              {patch.category.replace('_', ' ')}
            </span>
            <span className="text-neutral-400 text-xs font-mono font-bold">
              {patch.version}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto text-neutral-200">
          
          {/* Banner & Quick Metadata */}
          <div className="relative rounded-[2rem] overflow-hidden border border-neutral-800 shadow-xl">
            <img
              src={patch.previewImage}
              alt={patch.title}
              referrerPolicy="no-referrer"
              className="w-full h-48 sm:h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <h2 className="text-xl sm:text-3xl font-black uppercase italic tracking-tighter text-white">
                {patch.title}
              </h2>
              <p className="text-xs text-yellow-400 font-bold uppercase tracking-wider mt-1">
                Author: {patch.author} • Updated {patch.releaseDate}
              </p>
            </div>
          </div>

          {/* Download Simulator Box */}
          <div className="bg-neutral-950 p-6 rounded-[2rem] border border-neutral-800 space-y-4 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-black text-white uppercase italic tracking-tight flex items-center space-x-2">
                  <HardDrive className="w-4 h-4 text-yellow-400" />
                  <span>Download Package File ({patch.fileSize})</span>
                </h3>
                <p className="text-xs text-neutral-400 mt-0.5 font-medium">
                  Direct ZIP download with full WEPES folder structure for PlayStation & PC
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={handleCopyChecksum}
                  className="px-3 py-1.5 bg-neutral-900 hover:bg-neutral-800 rounded-full text-[11px] font-mono font-bold text-neutral-300 flex items-center space-x-1 border border-neutral-800 cursor-pointer"
                  title="Copy MD5 Checksum"
                >
                  <Copy className="w-3.5 h-3.5 text-yellow-400" />
                  <span>{copiedChecksum ? 'Checksum Copied!' : `MD5: ${patch.md5Checksum.slice(0, 8)}...`}</span>
                </button>
              </div>
            </div>

            {/* Progress or Download Trigger */}
            {downloading ? (
              <div className="space-y-2 py-2">
                <div className="flex justify-between text-xs font-mono font-bold text-neutral-300">
                  <span>Downloading Option File ZIP...</span>
                  <span className="text-yellow-400 font-bold">{downloadProgress}%</span>
                </div>
                <div className="w-full bg-neutral-900 rounded-full h-3 overflow-hidden border border-neutral-800">
                  <div
                    className="bg-yellow-400 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${downloadProgress}%` }}
                  />
                </div>
              </div>
            ) : downloadCompleted ? (
              <div className="bg-emerald-950/80 border border-emerald-500/50 rounded-2xl p-4 text-xs text-emerald-200 flex items-center justify-between">
                <div className="flex items-center space-x-2 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>File downloaded successfully! Extract into <strong>USB:\WEPES\</strong></span>
                </div>
                <button
                  onClick={startDownloadSimulation}
                  className="px-4 py-1.5 bg-emerald-500 text-black font-black uppercase text-[11px] rounded-full cursor-pointer"
                >
                  Download Again
                </button>
              </div>
            ) : (
              <button
                onClick={startDownloadSimulation}
                className="w-full py-3.5 px-4 bg-yellow-400 hover:bg-yellow-300 text-black font-black text-sm uppercase tracking-wider rounded-full shadow-lg flex items-center justify-center space-x-2 transition-transform active:scale-98 cursor-pointer"
              >
                <Download className="w-5 h-5 text-black" />
                <span>Download Option File ({patch.fileSize} ZIP)</span>
              </button>
            )}

            <div className="flex items-center justify-between text-[11px] text-neutral-400 font-mono font-bold border-t border-neutral-800 pt-3">
              <span>Platforms: {patch.platform.join(', ')}</span>
              <span>Downloads: {patch.downloadCount.toLocaleString()}</span>
            </div>
          </div>

          {/* USB Copy Quick Tip */}
          <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800 text-xs flex items-center justify-between text-neutral-300 font-medium">
            <div className="flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-yellow-400 shrink-0" />
              <span>PS4 / PS5 USB Folder Path: <code className="bg-neutral-900 px-2 py-0.5 rounded text-yellow-400 font-mono font-bold">USB:\WEPES\</code></span>
            </div>
            <button
              onClick={handleCopyFolderStructure}
              className="text-yellow-400 hover:text-yellow-300 font-black text-xs uppercase cursor-pointer"
            >
              {copiedLink ? 'Copied!' : 'Copy Path'}
            </button>
          </div>

          {/* Key Features list */}
          <div>
            <h3 className="text-xs font-black text-white mb-2 uppercase tracking-widest flex items-center space-x-1.5">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span>Features & Modifications:</span>
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {patch.features.map((feature, idx) => (
                <li key={idx} className="flex items-start space-x-2 bg-neutral-950 p-3 rounded-2xl border border-neutral-800 text-neutral-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Included Clubs list */}
          <div>
            <h3 className="text-xs font-black text-white mb-2 uppercase tracking-widest">
              Included NBC Premier Clubs:
            </h3>
            <div className="flex flex-wrap gap-2">
              {patch.includedClubs.map((club, idx) => (
                <span
                  key={idx}
                  className="bg-neutral-950 text-neutral-200 text-xs px-3 py-1 rounded-full border border-neutral-800 font-bold"
                >
                  {club}
                </span>
              ))}
            </div>
          </div>

          {/* Changelog */}
          <div>
            <h3 className="text-xs font-black text-white mb-2 uppercase tracking-widest">
              Version Changelog:
            </h3>
            <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800 space-y-1 text-xs text-neutral-400 font-mono font-medium">
              {patch.changelog.map((change, idx) => (
                <p key={idx}>• {change}</p>
              ))}
            </div>
          </div>

          {/* Compatibility Notice */}
          <div className="bg-yellow-950/30 border border-yellow-500/30 p-4 rounded-2xl text-xs text-yellow-200 flex items-start space-x-2 font-medium">
            <ShieldAlert className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
            <p>{patch.compatibilityNote}</p>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="bg-neutral-950 px-8 py-4 border-t border-neutral-800 flex items-center justify-between">
          <button
            onClick={onOpenGuide}
            className="text-xs text-yellow-400 hover:text-yellow-300 font-black uppercase tracking-wider cursor-pointer"
          >
            View Step-by-Step USB Guide
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-black uppercase rounded-full cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
