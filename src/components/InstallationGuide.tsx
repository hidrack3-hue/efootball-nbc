import React, { useState } from 'react';
import { HardDrive, CheckCircle2, AlertTriangle, Monitor, Smartphone, Download, HelpCircle, Copy, Check, Terminal, Play, ArrowRight } from 'lucide-react';
import { INSTALLATION_STEPS } from '../data/mockData';

export const InstallationGuide: React.FC = () => {
  const [selectedPlatform, setSelectedPlatform] = useState<'PS4_PS5' | 'PC' | 'MOBILE'>('PS4_PS5');
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [copiedTxt, setCopiedTxt] = useState(false);

  const steps = INSTALLATION_STEPS[selectedPlatform] || [];

  const toggleStep = (stepNumber: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepNumber)
        ? prev.filter((s) => s !== stepNumber)
        : [...prev, stepNumber]
    );
  };

  const downloadGuideTxt = () => {
    const guideText = `====================================================
eFootball NBC Tanzania - Installation Guide (${selectedPlatform})
====================================================
${steps.map((s) => `STEP ${s.stepNumber}: ${s.title}\n${s.description}\nTip: ${s.tip || 'N/A'}\n`).join('\n----------------------------------------------------\n')}
====================================================`;

    const blob = new Blob([guideText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `eFootball_NBC_Guide_${selectedPlatform}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setCopiedTxt(true);
    setTimeout(() => setCopiedTxt(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner Bento Tile */}
      <div className="bg-gradient-to-br from-blue-950 via-neutral-900 to-neutral-950 p-6 sm:p-8 rounded-[2.5rem] border border-blue-500/30 shadow-2xl space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[10px] font-black bg-blue-600 text-white border border-blue-400 uppercase tracking-widest mb-2 shadow">
              <HardDrive className="w-3.5 h-3.5 mr-1" />
              USB Setup & Import
            </span>
            <h2 className="text-2xl sm:text-4xl font-black uppercase italic tracking-tighter text-white">
              Installation & USB Setup Guide
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 mt-1 max-w-2xl leading-relaxed font-medium">
              Step-by-step instructions to import Simba SC, Yanga SC, and Azam FC Option Files on <strong className="text-yellow-400">PlayStation 5, PS4, PC & Mobile</strong> without errors.
            </p>
          </div>

          <button
            onClick={downloadGuideTxt}
            className="px-5 py-3 bg-white text-black hover:bg-yellow-400 font-black text-xs uppercase tracking-wider rounded-2xl shadow-xl flex items-center space-x-2 shrink-0 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4 text-black" />
            <span>{copiedTxt ? 'Guide Saved!' : 'Download Guide (TXT)'}</span>
          </button>
        </div>

        {/* Platform Selector Tabs */}
        <div className="flex flex-wrap gap-2 pt-3 border-t border-neutral-800">
          <button
            onClick={() => { setSelectedPlatform('PS4_PS5'); setCompletedSteps([]); }}
            className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider flex items-center space-x-2 transition-all cursor-pointer ${
              selectedPlatform === 'PS4_PS5'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-950 border border-blue-400'
                : 'bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            <HardDrive className="w-4 h-4" />
            <span>PlayStation 4 / PS5 (USB Import)</span>
          </button>

          <button
            onClick={() => { setSelectedPlatform('PC'); setCompletedSteps([]); }}
            className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider flex items-center space-x-2 transition-all cursor-pointer ${
              selectedPlatform === 'PC'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-950 border border-purple-400'
                : 'bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            <Monitor className="w-4 h-4" />
            <span>PC (PES 2021 & Sider)</span>
          </button>

          <button
            onClick={() => { setSelectedPlatform('MOBILE'); setCompletedSteps([]); }}
            className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider flex items-center space-x-2 transition-all cursor-pointer ${
              selectedPlatform === 'MOBILE'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-950 border border-emerald-400'
                : 'bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Mobile (Android Kit Pack)</span>
          </button>
        </div>
      </div>

      {/* Steps List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs font-mono text-neutral-400 px-2 font-bold uppercase tracking-wider">
          <span>Installation Steps ({completedSteps.length} of {steps.length} completed)</span>
          <span className="text-yellow-400 font-bold">
            {Math.round((completedSteps.length / steps.length) * 100)}% Progress
          </span>
        </div>

        {steps.map((step) => {
          const isDone = completedSteps.includes(step.stepNumber);
          return (
            <div
              key={step.stepNumber}
              onClick={() => toggleStep(step.stepNumber)}
              className={`p-6 rounded-[2rem] border transition-all cursor-pointer ${
                isDone
                  ? 'bg-emerald-950/30 border-emerald-500/50 text-neutral-200'
                  : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700'
              }`}
            >
              <div className="flex items-start space-x-4">
                <button className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 font-black text-xs ${
                  isDone
                    ? 'bg-emerald-500 text-black'
                    : 'bg-neutral-950 text-neutral-400 border border-neutral-800'
                }`}>
                  {isDone ? <CheckCircle2 className="w-5 h-5" /> : step.stepNumber}
                </button>

                <div className="space-y-2 flex-1">
                  <h3 className={`font-black text-lg uppercase italic tracking-tight ${isDone ? 'line-through text-neutral-500' : 'text-white'}`}>
                    Step {step.stepNumber}: {step.title}
                  </h3>
                  <p className="text-xs text-neutral-300 leading-relaxed font-medium">
                    {step.description}
                  </p>

                  {step.tip && (
                    <div className="bg-neutral-950 p-3 rounded-2xl border border-neutral-800 text-xs text-yellow-300 flex items-start space-x-2 mt-2 font-medium">
                      <Terminal className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                      <span><strong>Tip:</strong> {step.tip}</span>
                    </div>
                  )}

                  {step.warning && (
                    <div className="bg-rose-950/40 p-3 rounded-2xl border border-rose-500/30 text-xs text-rose-300 flex items-start space-x-2 mt-2 font-medium">
                      <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span><strong>Warning:</strong> {step.warning}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Common Troubleshooter Bento Box */}
      <div className="bg-neutral-900 p-6 sm:p-8 rounded-[2.5rem] border border-neutral-800 space-y-4 shadow-xl">
        <h3 className="text-base font-black text-white uppercase italic tracking-tight flex items-center space-x-2">
          <HelpCircle className="w-5 h-5 text-yellow-400" />
          <span>Troubleshooting & FAQs:</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 space-y-1">
            <h4 className="font-black text-yellow-400 uppercase">1. PS5 Error: "Maximum image limit reached"</h4>
            <p className="text-neutral-300 leading-relaxed font-medium">
              Nenda kwenye Edit Menu &rarr; Delete Images &rarr; Futana na Uniform zote za zamani (Delete All Uniforms), kisha ingiza Option File mpya ya NBC V3.5.
            </p>
          </div>

          <div className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 space-y-1">
            <h4 className="font-black text-yellow-400 uppercase">2. Live Update Overwrites Simba / Yanga Roster</h4>
            <p className="text-neutral-300 leading-relaxed font-medium">
              In Exhibition mode, press the <code className="bg-neutral-800 px-1.5 py-0.5 rounded text-yellow-400 font-mono">R3</code> button on your controller to turn off Live Update.
            </p>
          </div>

          <div className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 space-y-1">
            <h4 className="font-black text-yellow-400 uppercase">3. USB Drive Not Detected on PS4 / PS5</h4>
            <p className="text-neutral-300 leading-relaxed font-medium">
              Format your USB flash drive to <code className="bg-neutral-800 px-1.5 py-0.5 rounded text-yellow-400 font-mono">FAT32</code> or <code className="bg-neutral-800 px-1.5 py-0.5 rounded text-yellow-400 font-mono">exFAT</code> and name the root folder <code className="bg-neutral-800 px-1.5 py-0.5 rounded text-yellow-400 font-mono">WEPES</code> in uppercase.
            </p>
          </div>

          <div className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 space-y-1">
            <h4 className="font-black text-yellow-400 uppercase">4. PC Sider Not Loading Player Faces</h4>
            <p className="text-neutral-300 leading-relaxed font-medium">
              Open <code className="bg-neutral-800 px-1.5 py-0.5 rounded text-yellow-400 font-mono">sider.ini</code> with Notepad and place <code className="bg-neutral-800 px-1.5 py-0.5 rounded text-emerald-300 font-mono">cpk.root = ".\livecpk\NBC_Premier_League"</code> at the top.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
