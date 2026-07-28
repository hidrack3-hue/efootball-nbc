import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, Send, Plus, Trophy, CheckCircle2, UserCheck, Flame, Filter, Sparkles, AlertCircle } from 'lucide-react';
import { MOCK_PATCH_REQUESTS, MOCK_COMMUNITY_POSTS, MOCK_TOURNAMENTS } from '../data/mockData';
import { PatchRequest, CommunityPost, Tournament } from '../types';

export const CommunityHub: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'requests' | 'discussions' | 'tournaments'>('requests');
  
  // Patch Requests state
  const [requests, setRequests] = useState<PatchRequest[]>(MOCK_PATCH_REQUESTS);
  const [showNewRequestModal, setShowNewRequestModal] = useState(false);
  const [newReqTitle, setNewReqTitle] = useState('');
  const [newReqCategory, setNewReqCategory] = useState('Option File');
  const [newReqPlatform, setNewReqPlatform] = useState('PS4 / PS5');

  // Discussions state
  const [posts, setPosts] = useState<CommunityPost[]>(MOCK_COMMUNITY_POSTS);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [showNewPostForm, setShowNewPostForm] = useState(false);

  // Tournament registration state
  const [tournaments, setTournaments] = useState<Tournament[]>(MOCK_TOURNAMENTS);
  const [selectedTourney, setSelectedTourney] = useState<Tournament | null>(null);
  const [regGamerTag, setRegGamerTag] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regTeam, setRegTeam] = useState('Simba SC');
  const [registeredSuccess, setRegisteredSuccess] = useState(false);

  // Vote handler
  const handleVote = (id: string) => {
    setRequests((prev) =>
      prev.map((req) => {
        if (req.id === id) {
          const hasVoted = req.hasVoted;
          return {
            ...req,
            votes: hasVoted ? req.votes - 1 : req.votes + 1,
            hasVoted: !hasVoted
          };
        }
        return req;
      })
    );
  };

  // Create request handler
  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReqTitle.trim()) return;

    const newReq: PatchRequest = {
      id: `req-${Date.now()}`,
      title: newReqTitle,
      requestedBy: 'You (TZ Gamer)',
      platform: newReqPlatform,
      votes: 1,
      status: 'Under Review',
      category: newReqCategory,
      date: 'Just now',
      hasVoted: true,
      commentsCount: 0
    };

    setRequests([newReq, ...requests]);
    setNewReqTitle('');
    setShowNewRequestModal(false);
  };

  // Like post handler
  const handleLikePost = (id: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const isLiked = p.isLiked;
          return {
            ...p,
            likes: isLiked ? p.likes - 1 : p.likes + 1,
            isLiked: !isLiked
          };
        }
        return p;
      })
    );
  };

  // Create forum post
  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim()) return;

    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      author: 'You (TZ Gamer)',
      authorRole: 'Community Member',
      timestamp: 'Just now',
      title: newPostTitle,
      content: newPostContent,
      category: 'General',
      likes: 1,
      repliesCount: 0,
      isLiked: true
    };

    setPosts([newPost, ...posts]);
    setNewPostTitle('');
    setNewPostContent('');
    setShowNewPostForm(false);
  };

  // Register for tournament
  const handleRegisterTournament = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regGamerTag.trim() || !regPhone.trim() || !selectedTourney) return;

    setTournaments((prev) =>
      prev.map((t) => {
        if (t.id === selectedTourney.id) {
          return {
            ...t,
            participantsCount: t.participantsCount + 1
          };
        }
        return t;
      })
    );

    setRegisteredSuccess(true);
    setTimeout(() => {
      setRegisteredSuccess(false);
      setSelectedTourney(null);
      setRegGamerTag('');
      setRegPhone('');
    }, 2500);
  };

  return (
    <div className="space-y-6">
      
      {/* Community Header Navigation Bento Tile */}
      <div className="bg-neutral-900 p-6 sm:p-8 rounded-[2.5rem] border border-neutral-800 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-rose-500 font-black text-xs uppercase tracking-widest mb-1">
              <MessageSquare className="w-4 h-4 text-rose-500" />
              <span>Tanzanian eFootball & PES Gamer Hub</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase italic tracking-tighter text-white">
              Modding Community & eSports Tournaments
            </h2>
            <p className="text-xs text-neutral-400 mt-0.5 font-medium">
              Request new NBC patches, upvote mods, join PS4/PS5 discussions, or enter local eSports tournaments.
            </p>
          </div>

          <div className="flex items-center space-x-1.5 bg-neutral-950 p-1.5 rounded-full border border-neutral-800 text-xs shrink-0 overflow-x-auto">
            <button
              onClick={() => setActiveSubTab('requests')}
              className={`px-4 py-2 rounded-full font-black text-xs uppercase tracking-wider transition-all cursor-pointer ${
                activeSubTab === 'requests'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Patch Requests ({requests.length})
            </button>
            <button
              onClick={() => setActiveSubTab('discussions')}
              className={`px-4 py-2 rounded-full font-black text-xs uppercase tracking-wider transition-all cursor-pointer ${
                activeSubTab === 'discussions'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Discussions ({posts.length})
            </button>
            <button
              onClick={() => setActiveSubTab('tournaments')}
              className={`px-4 py-2 rounded-full font-black text-xs uppercase tracking-wider transition-all cursor-pointer ${
                activeSubTab === 'tournaments'
                  ? 'bg-yellow-400 text-black font-extrabold shadow-lg'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Tournaments ({tournaments.length})
            </button>
          </div>
        </div>
      </div>

      {/* SUBTAB 1: PATCH REQUESTS & VOTING */}
      {activeSubTab === 'requests' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-white uppercase italic tracking-wider flex items-center space-x-2">
              <Flame className="w-4 h-4 text-rose-500" />
              <span>Upvoted Option File Requests</span>
            </h3>

            <button
              onClick={() => setShowNewRequestModal(true)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-black text-xs uppercase tracking-wider rounded-full flex items-center space-x-1.5 shadow-lg cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Request New Mod</span>
            </button>
          </div>

          {/* New Request Modal */}
          {showNewRequestModal && (
            <div className="bg-neutral-900 border border-blue-500/40 p-6 rounded-[2rem] space-y-4 shadow-2xl">
              <h4 className="font-black text-base text-white uppercase italic tracking-tight">Request NBC Premier League Mod</h4>
              <form onSubmit={handleCreateRequest} className="space-y-3">
                <div>
                  <label className="text-xs text-neutral-400 font-bold uppercase tracking-wider block mb-1">Request Title:</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Simba SC 3rd Kit 2025/2026 Season Pack"
                    value={newReqTitle}
                    onChange={(e) => setNewReqTitle(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-xs text-white font-medium focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="text-neutral-400 font-bold uppercase tracking-wider block mb-1">Category:</label>
                    <select
                      value={newReqCategory}
                      onChange={(e) => setNewReqCategory(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2.5 text-xs text-white font-bold"
                    >
                      <option value="Option File">Option File</option>
                      <option value="Kit Pack">Kit Pack</option>
                      <option value="Audio Patch">Audio Patch</option>
                      <option value="Stadium Mod">Stadium Mod</option>
                      <option value="Facepack">Facepack</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-neutral-400 font-bold uppercase tracking-wider block mb-1">Platform:</label>
                    <select
                      value={newReqPlatform}
                      onChange={(e) => setNewReqPlatform(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2.5 text-xs text-white font-bold"
                    >
                      <option value="PS4 / PS5">PS4 / PS5</option>
                      <option value="PC">PC</option>
                      <option value="Mobile">Mobile</option>
                      <option value="All Platforms">All Platforms</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowNewRequestModal(false)}
                    className="px-4 py-2 bg-neutral-800 text-neutral-300 text-xs font-bold uppercase rounded-full cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-black text-xs uppercase tracking-wider rounded-full cursor-pointer shadow-lg"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Requests List */}
          <div className="space-y-3">
            {requests.map((req) => (
              <div
                key={req.id}
                className="bg-neutral-900 border border-neutral-800 rounded-[2rem] p-5 flex items-center justify-between gap-4 hover:border-neutral-700 transition-colors shadow-lg"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center space-x-2">
                    <span className="bg-neutral-950 text-neutral-300 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border border-neutral-800">
                      {req.category}
                    </span>
                    <span className="bg-blue-950/60 text-blue-300 border border-blue-800/40 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                      {req.platform}
                    </span>
                    <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                      req.status === 'Released'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : req.status === 'In Development'
                        ? 'bg-yellow-400/20 text-yellow-300 border border-yellow-400/30'
                        : 'bg-neutral-950 text-neutral-400'
                    }`}>
                      {req.status}
                    </span>
                  </div>

                  <h4 className="font-black text-base text-white uppercase italic tracking-tight">{req.title}</h4>
                  <p className="text-[11px] text-neutral-400 font-mono font-medium">
                    Requested by {req.requestedBy} • {req.date}
                  </p>
                </div>

                {/* Upvote Button */}
                <button
                  onClick={() => handleVote(req.id)}
                  className={`px-5 py-2.5 rounded-full flex items-center space-x-2 font-black text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    req.hasVoted
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-neutral-950 hover:bg-neutral-800 text-neutral-300 border border-neutral-800'
                  }`}
                >
                  <ThumbsUp className={`w-4 h-4 ${req.hasVoted ? 'fill-white' : ''}`} />
                  <span>{req.votes}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 2: COMMUNITY DISCUSSIONS */}
      {activeSubTab === 'discussions' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-white uppercase italic tracking-wider">
              Tanzania Gaming Community Forum
            </h3>

            <button
              onClick={() => setShowNewPostForm(!showNewPostForm)}
              className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white font-black text-xs uppercase tracking-wider rounded-full cursor-pointer"
            >
              {showNewPostForm ? 'Cancel' : 'New Discussion'}
            </button>
          </div>

          {showNewPostForm && (
            <form onSubmit={handleCreatePost} className="bg-neutral-900 p-5 rounded-[2rem] border border-neutral-800 space-y-3">
              <input
                type="text"
                required
                placeholder="Topic Title..."
                value={newPostTitle}
                onChange={(e) => setNewPostTitle(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-xs text-white font-bold"
              />
              <textarea
                required
                rows={3}
                placeholder="Write your PS4/PS5 or Option File discussion details here..."
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-xs text-white font-medium"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-black text-xs uppercase tracking-wider rounded-full cursor-pointer"
              >
                Post Topic
              </button>
            </form>
          )}

          <div className="space-y-4">
            {posts.map((post) => (
              <div key={post.id} className="bg-neutral-900 border border-neutral-800 rounded-[2rem] p-6 space-y-3 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-black text-xs text-white uppercase">{post.author}</span>
                    <span className="bg-yellow-400/20 text-yellow-300 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-yellow-400/30 uppercase">
                      {post.authorRole}
                    </span>
                  </div>
                  <span className="text-[10px] text-neutral-500 font-mono font-bold">{post.timestamp}</span>
                </div>

                <h4 className="font-black text-base text-white uppercase italic tracking-tight">{post.title}</h4>
                <p className="text-xs text-neutral-300 leading-relaxed font-medium">{post.content}</p>

                {/* Replies preview */}
                {post.replies && post.replies.length > 0 && (
                  <div className="bg-neutral-950 p-4 rounded-2xl space-y-2 border border-neutral-800">
                    {post.replies.map((reply, i) => (
                      <div key={i} className="text-xs border-b border-neutral-800/80 last:border-0 pb-1.5 last:pb-0 font-medium">
                        <span className="font-black text-yellow-400 uppercase">{reply.author}: </span>
                        <span className="text-neutral-300">{reply.content}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-center space-x-4 pt-2 border-t border-neutral-800/80 text-xs">
                  <button
                    onClick={() => handleLikePost(post.id)}
                    className={`flex items-center space-x-1.5 text-xs font-black uppercase tracking-wider transition-colors cursor-pointer ${
                      post.isLiked ? 'text-yellow-400' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{post.likes} Likes</span>
                  </button>

                  <span className="text-neutral-600">•</span>
                  <span className="text-neutral-400 font-bold uppercase">{post.repliesCount} Replies</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 3: TOURNAMENTS */}
      {activeSubTab === 'tournaments' && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-yellow-950/80 via-neutral-900 to-neutral-950 p-6 sm:p-8 rounded-[2.5rem] border border-yellow-500/30 shadow-xl">
            <h3 className="text-lg font-black text-white uppercase italic tracking-tighter flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-yellow-400" />
              <span>eFootball Tanzania Tournaments & Cups 2026</span>
            </h3>
            <p className="text-xs text-neutral-300 mt-1 font-medium">
              Compete in NBC Premier League eSports tournaments on PS5, PC & Mobile for cash prizes (TZS) and eFootball Coins.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tournaments.map((tourney) => (
              <div
                key={tourney.id}
                className="bg-neutral-900 border border-neutral-800 rounded-[2.5rem] p-6 space-y-4 flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="bg-yellow-400 text-black font-black text-[10px] px-3 py-1 rounded-full uppercase tracking-widest">
                      {tourney.status}
                    </span>
                    <span className="text-xs font-black text-yellow-400 font-mono">{tourney.prizePool}</span>
                  </div>

                  <h4 className="font-black text-xl text-white uppercase italic tracking-tight">{tourney.title}</h4>
                  <p className="text-xs text-neutral-400 mt-1 font-bold uppercase tracking-wider">
                    Game: {tourney.game} • Platform: {tourney.platform}
                  </p>

                  <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800 my-4 text-xs space-y-1 font-medium">
                    <p className="text-neutral-300">📅 Date: {tourney.startDate}</p>
                    <p className="text-neutral-300">📍 Venue: {tourney.location}</p>
                    <p className="text-neutral-400 font-mono font-bold">👥 Participants: {tourney.participantsCount} / {tourney.maxParticipants}</p>
                  </div>
                </div>

                {tourney.status === 'Registration Open' ? (
                  <button
                    onClick={() => setSelectedTourney(tourney)}
                    className="w-full py-3 bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xs uppercase tracking-wider rounded-full shadow-lg cursor-pointer transition-transform active:scale-98"
                  >
                    Register Free
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full py-3 bg-neutral-950 text-neutral-600 font-bold text-xs uppercase rounded-full cursor-not-allowed border border-neutral-800"
                  >
                    Registration Closed
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Registration Modal */}
          {selectedTourney && (
            <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-neutral-900 border border-yellow-500/40 rounded-[2.5rem] p-8 max-w-md w-full space-y-4 shadow-2xl animate-in fade-in">
                <h3 className="font-black text-lg text-white uppercase italic tracking-tight">
                  Tournament Entry: {selectedTourney.title}
                </h3>

                {registeredSuccess ? (
                  <div className="bg-emerald-950/90 border border-emerald-500 p-5 rounded-2xl text-xs text-emerald-200 text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                    <p className="font-black text-base text-white uppercase">Registration Confirmed!</p>
                    <p className="text-neutral-300 font-medium">Organizer will send tournament fixture details to your WhatsApp number.</p>
                  </div>
                ) : (
                  <form onSubmit={handleRegisterTournament} className="space-y-3">
                    <div>
                      <label className="text-xs text-neutral-400 font-bold uppercase tracking-wider block mb-1">Gamer Tag / PSN ID:</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. King_Aziz_TZ"
                        value={regGamerTag}
                        onChange={(e) => setRegGamerTag(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-xs text-white font-bold"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-neutral-400 font-bold uppercase tracking-wider block mb-1">WhatsApp / Phone Number:</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +255 7XX XXX XXX"
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-xs text-white font-bold"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-neutral-400 font-bold uppercase tracking-wider block mb-1">Preferred Team:</label>
                      <select
                        value={regTeam}
                        onChange={(e) => setRegTeam(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-xs text-white font-bold"
                      >
                        <option value="Simba SC">Simba SC</option>
                        <option value="Yanga SC">Yanga SC (Young Africans)</option>
                        <option value="Azam FC">Azam FC</option>
                        <option value="Singida BS">Singida Black Stars</option>
                      </select>
                    </div>

                    <div className="flex justify-end space-x-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedTourney(null)}
                        className="px-4 py-2 bg-neutral-800 text-neutral-300 text-xs font-bold uppercase rounded-full cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xs uppercase tracking-wider rounded-full cursor-pointer shadow-lg"
                      >
                        Complete Entry
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
