import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { PatchCard } from './components/PatchCard';
import { PatchDetailsModal } from './components/PatchDetailsModal';
import { ClubsDatabase } from './components/ClubsDatabase';
import { ClubDetailModal } from './components/ClubDetailModal';
import { InstallationGuide } from './components/InstallationGuide';
import { CompatibilityChecker } from './components/CompatibilityChecker';
import { CommunityHub } from './components/CommunityHub';
import { Footer } from './components/Footer';

import { MOCK_PATCHES, MOCK_CLUBS } from './data/mockData';
import { OptionFilePatch, NBCClub, CategoryType, PlatformType } from './types';
import { Download, Filter, Search, Sparkles, HardDrive, ShieldCheck, Volume2, ImageIcon, MapPin, Monitor } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('patches');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [selectedPatchModal, setSelectedPatchModal] = useState<OptionFilePatch | null>(null);
  const [selectedClubModal, setSelectedClubModal] = useState<NBCClub | null>(null);

  // Featured Hero Patch
  const featuredPatch = MOCK_PATCHES[0];

  // Filter Patches
  const filteredPatches = useMemo(() => {
    return MOCK_PATCHES.filter((patch) => {
      // Platform filter
      const matchesPlatform =
        selectedPlatform === 'All' ||
        patch.platform.includes('All' as any) ||
        patch.platform.includes(selectedPlatform as any);

      // Category filter
      const matchesCategory =
        selectedCategory === 'all' || patch.category === selectedCategory;

      // Search filter
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        patch.title.toLowerCase().includes(q) ||
        patch.description.toLowerCase().includes(q) ||
        patch.includedClubs.some((c) => c.toLowerCase().includes(q)) ||
        patch.author.toLowerCase().includes(q);

      return matchesPlatform && matchesCategory && matchesSearch;
    });
  }, [selectedPlatform, selectedCategory, searchQuery]);

  const categoriesList: { id: CategoryType; label: string; icon: any }[] = [
    { id: 'all', label: 'All Files', icon: Download },
    { id: 'option_file', label: 'Option Files', icon: HardDrive },
    { id: 'kit_pack', label: 'Kit Packs', icon: ImageIcon },
    { id: 'stadium', label: 'Stadiums', icon: MapPin },
    { id: 'audio_commentary', label: 'Swahili Audio', icon: Volume2 },
    { id: 'face_pack', label: 'Face Packs', icon: Sparkles },
    { id: 'scoreboard', label: 'TV Graphics', icon: Monitor }
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans antialiased selection:bg-yellow-400 selection:text-black flex flex-col justify-between">
      
      <div>
        {/* Main Header Bar */}
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedPlatform={selectedPlatform}
          setSelectedPlatform={setSelectedPlatform}
        />

        {/* Content Workspace Container */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          
          {/* TAB 1: OPTION FILES & PATCHES HUB */}
          {activeTab === 'patches' && (
            <div className="space-y-8">
              
              {/* Featured Banner */}
              <HeroBanner
                featuredPatch={featuredPatch}
                onDownloadClick={(patch) => setSelectedPatchModal(patch)}
                onGuideClick={() => setActiveTab('guide')}
              />

              {/* Category Filter Pills Bento Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-neutral-900 p-5 rounded-[2rem] border border-neutral-800 shadow-xl">
                <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-yellow-400">
                  <Filter className="w-4 h-4 text-yellow-400" />
                  <span>Category Filter:</span>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                  {categoriesList.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 transition-all whitespace-nowrap cursor-pointer ${
                          selectedCategory === cat.id
                            ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20'
                            : 'bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-800'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Patches Grid */}
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono font-bold text-neutral-400 px-2 uppercase tracking-wider">
                  <span>Showing {filteredPatches.length} Option Files & Mods</span>
                  {selectedPlatform !== 'All' && (
                    <span className="text-yellow-400 font-black">Platform: {selectedPlatform}</span>
                  )}
                </div>

                {filteredPatches.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPatches.map((patch) => (
                      <PatchCard
                        key={patch.id}
                        patch={patch}
                        onSelectPatch={(p) => setSelectedPatchModal(p)}
                        onQuickDownload={(p) => setSelectedPatchModal(p)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 bg-neutral-900 rounded-[2.5rem] border border-neutral-800 space-y-4 p-8 shadow-xl">
                    <Search className="w-12 h-12 text-neutral-600 mx-auto" />
                    <h3 className="text-lg font-black text-white uppercase italic tracking-tight">Hamna Option File au Patch iliyopatikana</h3>
                    <p className="text-xs text-neutral-400 max-w-md mx-auto font-medium">
                      Jaribu kubadilisha jina unalotafuta au bonyeza "All Files" kwenye filter zetu hapo juu.
                    </p>
                    <button
                      onClick={() => { setSelectedCategory('all'); setSelectedPlatform('All'); setSearchQuery(''); }}
                      className="px-6 py-3 bg-yellow-400 text-black font-black text-xs uppercase rounded-full cursor-pointer shadow-lg hover:bg-yellow-300"
                    >
                      Onyesha Faili Zote
                    </button>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 2: NBC CLUBS & PLAYER STATS */}
          {activeTab === 'clubs' && (
            <ClubsDatabase
              clubs={MOCK_CLUBS}
              onSelectClub={(club) => setSelectedClubModal(club)}
            />
          )}

          {/* TAB 3: USB INSTALLATION GUIDE */}
          {activeTab === 'guide' && (
            <InstallationGuide />
          )}

          {/* TAB 4: COMPATIBILITY HELPER */}
          {activeTab === 'checker' && (
            <CompatibilityChecker
              patches={MOCK_PATCHES}
              onSelectPatch={(p) => setSelectedPatchModal(p)}
            />
          )}

          {/* TAB 5: COMMUNITY & REQUESTS */}
          {(activeTab === 'community' || activeTab === 'tournaments') && (
            <CommunityHub />
          )}

        </main>
      </div>

      {/* Global Modals */}
      <PatchDetailsModal
        patch={selectedPatchModal}
        onClose={() => setSelectedPatchModal(null)}
        onOpenGuide={() => {
          setSelectedPatchModal(null);
          setActiveTab('guide');
        }}
      />

      <ClubDetailModal
        club={selectedClubModal}
        onClose={() => setSelectedClubModal(null)}
      />

      {/* Global Footer */}
      <Footer />

    </div>
  );
}
