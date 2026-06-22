import React, { useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { User, LiveRoom, DailyTask, ActivityFeedItem, Transaction } from "./types";
import {
  initialLiveRooms,
  initialDailyTasks,
  initialActivityFeed,
  initialTransactions,
  getUserTier,
  getCreatorTier,
  getRequiredXpForLevel,
} from "./data";
import {
  GiftingSheet,
  DailyMissions,
  AIVideoDashboard,
  LiveTranscription,
  PayoutDashboard,
  VerificationPanel,
  LoginModal,
  LiveStreamModal,
} from "./components";
import {
  Home as HomeIcon,
  Compass,
  PlusCircle,
  MessageSquare,
  User as UserIcon,
  Search,
  Sliders,
  Wallet,
  ArrowUpRight,
  ShieldCheck,
  Bell,
  Star,
  Users,
  Award,
  Zap,
  Flame,
  Globe,
  Share2,
  Tv,
  CheckCircle,
} from "lucide-react";

export default function App() {
  // Global user log state
  const [user, setUser] = useState<User>({
    id: "user123",
    username: "mesgebudebeli97",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
    userLevel: 25, // Start as Gold VIP tier is awesome!
    userXp: 18450,
    creatorLevel: 12, // Featured streamer eligibility!
    creatorXp: 2150,
    coins: 25000,
    diamonds: 1250,
    earningsUsd: 125.0, // Pre-populated wallet balances matching user specifications
    bonusBalance: 450,
    verificationLevel: "Fully Verified",
    country: "Ethiopia",
    agencyName: "Alpha Streaming House",
    daysRemaining: 27,
    friendsCount: 154,
    followingCount: 88,
    followersCount: 12340, // 12K+ followers!
    visitorsToday: 142,
    visitorsWeekly: 940,
    visitorsMonthly: 3820,
  });

  // Authentication Dialog overlay
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // App core navigation selectors
  const [activeTab, setActiveTab] = useState<"home" | "explore" | "create" | "messages" | "profile">("home");
  const [activeHomeFilter, setActiveHomeFilter] = useState<"Following" | "Explore" | "New" | "Nearby">("Explore");
  const [countryFilter, setCountryFilter] = useState<string>("Global");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Notification Feed Simulator state
  const [notifications, setNotifications] = useState([
    { id: "n1", text: "Mesgebu Debeli went LIVE now with jazz rhythms!", scoreText: "Smart score: 90", isFav: true, read: false },
    { id: "n2", text: "New trending challenge and double coin PK battle starts in 5m!", scoreText: "Smart score: 40", isFav: false, read: false },
    { id: "n3", text: "Weekly Gifter Leaderboard awards announced: MVP Verified active!", scoreText: "Smart score: 70", isFav: true, read: false },
  ]);
  const [showNotificationPopup, setShowNotificationPopup] = useState(false);

  // Active watching stream
  const [activeStream, setActiveStream] = useState<LiveRoom | null>(null);

  // State arrays
  const [tasks, setTasks] = useState<DailyTask[]>(initialDailyTasks);
  const [feed, setFeed] = useState<ActivityFeedItem[]>(initialActivityFeed);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);

  // Quick withdrawal wizard
  const [showQuickWithdrawModal, setShowQuickWithdrawModal] = useState(false);
  const [withdrawalMethod, setWithdrawalMethod] = useState("Commercial Bank of Ethiopia");

  // Sharing dialogue
  const [showShareModal, setShowShareModal] = useState(false);
  const [sharingUrl, setSharingUrl] = useState("");

  // Helper level-xp progressions calculator
  const handleClaimReward = (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task || task.claimed) return;

    // Award rewards
    setUser((prev) => {
      const newCoins = prev.coins + task.coinReward;
      const newXp = prev.userXp + task.xpReward;
      
      // Calculate level up
      let currentLvl = prev.userLevel;
      let currentXp = newXp;
      let neededXp = getRequiredXpForLevel(currentLvl + 1);

      while (currentXp >= neededXp) {
        currentXp -= neededXp;
        currentLvl += 1;
        neededXp = getRequiredXpForLevel(currentLvl + 1);
        alert(`🎉 LEVEL UP! You reached User Level ${currentLvl}! You unlocked new badges & frames!`);
      }

      return {
        ...prev,
        coins: newCoins,
        userXp: currentXp,
        userLevel: currentLvl,
      };
    });

    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, claimed: true } : t))
    );

    // Add transaction log entry
    const newTx: Transaction = {
      id: "tx_" + Date.now(),
      type: "reward",
      amount: task.coinReward,
      currency: "Coins",
      status: "Completed",
      date: new Date().toISOString().split("T")[0],
      method: `Mission: ${task.title.substring(0, 15)}...`,
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  const handleIncrementTaskProgress = (taskId: string, amt: number) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const newProg = Math.min(t.progress + amt, t.maxProgress);
          return {
            ...t,
            progress: newProg,
            completed: newProg >= t.maxProgress,
          };
        }
        return t;
      })
    );
  };

  // Virtual Gifting Sheet success outcomes
  const handleSendGiftSuccess = (coinsCost: number, diamondsEarned: number, giftName: string) => {
    setUser((prev) => ({
      ...prev,
      coins: prev.coins - coinsCost,
      userXp: prev.userXp + Math.floor(coinsCost / 5), // viewer earns user XP on sending gifts!
    }));

    // Add activity feed simulation of the gift event
    const newFeed: ActivityFeedItem = {
      id: "feed_" + Date.now(),
      type: "stream",
      user: user.username,
      details: `sent a beautiful ${giftName} to the stream!`,
      timestamp: "Just now",
    };
    setFeed((prev) => [newFeed, ...prev]);
  };

  // Payout actions: Withdraw USD
  const handleSecureWithdraw = (usdAmt: number, channel: string) => {
    setUser((prev) => ({
      ...prev,
      earningsUsd: prev.earningsUsd - usdAmt,
    }));

    const newTx: Transaction = {
      id: "tx_" + Date.now(),
      type: "withdraw",
      amount: usdAmt,
      currency: "USD",
      status: "Completed",
      date: new Date().toISOString().split("T")[0],
      method: channel,
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  // Payout actions: Buy Coins
  const handleDepositCoins = (coinsQty: number, etbCost: number, channel: string) => {
    setUser((prev) => ({
      ...prev,
      coins: prev.coins + coinsQty,
    }));

    const newTx: Transaction = {
      id: "tx_" + Date.now(),
      type: "deposit",
      amount: etbCost,
      currency: "ETB",
      status: "Completed",
      date: new Date().toISOString().split("T")[0],
      method: channel,
    };
    setTransactions((prev) => [newTx, ...prev]);
    alert(`Success! Purchased ${coinsQty.toLocaleString()} Coins via Telebirr pin.`);
  };

  // Trigger quick withdrawal simulation from header
  const handleQuickWithdrawConfirm = () => {
    handleSecureWithdraw(125.0, withdrawalMethod);
    setShowQuickWithdrawModal(false);
    alert(`Quick Withdraw Complete! $125.00 has been transferred to your registered ${withdrawalMethod}.`);
  };

  const handleShareStreamAction = (roomToShare: LiveRoom) => {
    const urlStr = `mezgebu.live/live/${roomToShare.hostName.toLowerCase().replace(/ /g, "_")}`;
    setSharingUrl(urlStr);
    setShowShareModal(true);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(sharingUrl);
    alert(`Copied link to clipboard! ${sharingUrl}`);
    setShowShareModal(false);
  };

  const handleVerifySubmission = (newLevel: "Face" | "Agency" | "Fully Verified") => {
    setUser((prev) => ({
      ...prev,
      verificationLevel: newLevel,
    }));
  };

  const handleDirectXpIncrement = (xpQty: number) => {
    setUser((prev) => {
      const nextXp = prev.userXp + xpQty;
      let cl = prev.userLevel;
      let limit = getRequiredXpForLevel(cl + 1);
      while (nextXp >= limit) {
        cl += 1;
        limit = getRequiredXpForLevel(cl + 1);
        alert(`🎉 LEVEL UP! You reached User Level ${cl}!`);
      }
      return {
        ...prev,
        userXp: nextXp,
        userLevel: cl,
      };
    });
  };

  // Filter Live rooms based on Country and Search string
  const filteredRooms = initialLiveRooms.filter((rm) => {
    const matchesCountry = countryFilter === "Global" ? true : rm.country.toLowerCase() === countryFilter.toLowerCase();
    const matchesSearch = rm.hostName.toLowerCase().includes(searchQuery.toLowerCase()) || rm.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCountry && matchesSearch;
  });

  return (
    <div id="mbo-live-master-wrapper" className="min-h-screen bg-[#060413] text-slate-100 font-sans selection:bg-purple-600/30 selection:text-white relative">
      
      {/* Background neon ambient glows */}
      <div className="absolute top-10 left-10 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-[400px] h-[400px] bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />

      {/* HEADER SECTION (mezgebu live Top Navigation & Global HUD) */}
      <header className="sticky top-0 bg-slate-950/80 backdrop-blur-xl border-b border-purple-500/10 z-30 px-4 py-3 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          
          {/* Logo & Brand */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setActiveTab("home")}>
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-yellow-500 flex items-center justify-center font-black text-slate-950 text-sm italic tracking-widest shadow-inner shadow-yellow-500/30">
                M
              </div>
              <div>
                <h1 className="text-sm font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-300">
                  MBO LIVE
                </h1>
                <p className="text-[9px] text-yellow-400 font-black uppercase tracking-widest font-mono">
                  MEZGEBU LIVE NET
                </p>
              </div>
            </div>

            {/* Micro login / stats action on header */}
            <div className="flex items-center space-x-2 md:hidden">
              <button
                onClick={() => setShowNotificationPopup(!showNotificationPopup)}
                className="p-1.5 bg-slate-900 border border-purple-500/25 rounded-md relative text-slate-300"
              >
                <Bell className="w-3.5 h-3.5" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-bounce" />
              </button>
              <button
                onClick={() => setIsLoginOpen(true)}
                className="px-2.5 py-1 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xxs rounded transition-colors"
              >
                Entrance Portal
              </button>
            </div>
          </div>

          {/* Search bar inside header */}
          <div className="flex-1 max-w-md mx-auto md:mx-6">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
              <input
                id="header-global-search-query"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search hosts, music categories, gaming tags, agency groups..."
                className="w-full bg-slate-950/60 border border-purple-500/10 hover:border-purple-500/30 focus:border-yellow-500/80 rounded-xl py-1.5 pl-9 pr-3 text-xs text-slate-200 outline-none transition-colors duration-200"
              />
            </div>
          </div>

          {/* Desktop HUD: Notification bell, current level progress and portal link */}
          <div className="hidden md:flex items-center space-x-3 text-xs">
            {/* XP progress tag */}
            <div className="flex flex-col text-right">
              <div className="flex items-center justify-end space-x-1">
                <span className="text-[9px] text-slate-450 uppercase font-black">Level Progress</span>
                <span className="text-[10px] font-black text-yellow-500">🏆 {user.userLevel}</span>
              </div>
              <div className="text-[9px] font-mono text-cyan-400">
                {user.userXp} / {getRequiredXpForLevel(user.userLevel + 1)} XP
              </div>
            </div>

            <button
              onClick={() => setShowNotificationPopup(!showNotificationPopup)}
              className="p-2 bg-slate-900 border border-purple-500/25 rounded-lg hover:border-yellow-500 relative text-slate-300 transition-colors"
              title="Smart Notifications Priority Feed"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse border border-slate-950" />
            </button>

            <button
              id="header-register-trigger"
              onClick={() => setIsLoginOpen(true)}
              className="px-4 py-1.5 border border-purple-500/30 hover:border-yellow-400 text-yellow-400 font-extrabold rounded-lg transition-transform text-xs"
            >
              MBO Registration
            </button>
          </div>
        </div>
      </header>

      {/* SMART NOTIFICATIONS MODAL SELECTOR POPUP */}
      {showNotificationPopup && (
        <div id="smart-notification-box" className="absolute top-16 right-4 sm:right-10 w-80 bg-slate-950 border-2 border-purple-500/30 rounded-2xl p-4 shadow-2xl z-50 text-slate-100">
          <div className="flex items-center justify-between pb-2 border-b border-purple-500/10 mb-2">
            <span className="text-xs font-black text-yellow-400 tracking-wider flex items-center">
              <Bell className="w-3.5 h-3.5 mr-1" />
              <span>SMART PRIORITY INBOX</span>
            </span>
            <button onClick={() => setShowNotificationPopup(false)} className="text-slate-400 hover:text-white text-xs">✕</button>
          </div>
          <div className="space-y-2 max-h-[220px] overflow-y-auto">
            {notifications.map((not) => (
              <div key={not.id} className="p-2 bg-slate-900 rounded-lg text-[11px] border border-purple-500/5 relative hover:border-purple-500/20">
                <p className="text-slate-200">{not.text}</p>
                <div className="flex items-center justify-between mt-1 text-[9px] text-cyan-400 font-mono">
                  <span>{not.scoreText} (Based on Watch frequency)</span>
                  {not.isFav && <span className="text-yellow-400">⭐ VIP Favorite</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MAIN VIEWPORT BODY CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 py-6 pb-24">
        
        {/* VIEW 1: HOME PAGE (STREAMING PLATFORM INDEX) */}
        {activeTab === "home" && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Top Sub Filters Navigation (Following, Explore, New, Nearby, Search, Notifications) */}
            <div className="flex overflow-x-auto pb-1 gap-1.5 scrollbar-hide border-b border-purple-500/5">
              {["Following", "Explore", "New", "Nearby"].map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveHomeFilter(item as any)}
                  className={`py-1.5 px-4 rounded-full text-xs font-bold transition-all duration-300 ${
                    activeHomeFilter === item
                      ? "bg-purple-600 text-white shadow-lg shadow-purple-900/40"
                      : "bg-slate-950/40 border border-purple-500/5 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Country Filters (Ethiopia 🇪🇹, Nigeria 🇳🇬, Kenya 🇰🇪, Ghana 🇬🇭, Global 🌍) */}
            <div className="flex overflow-x-auto pb-2 gap-2">
              {[
                { name: "Global", flag: "🌍" },
                { name: "Ethiopia", flag: "🇪🇹" },
                { name: "Nigeria", flag: "🇳🇬" },
                { name: "Kenya", flag: "🇰🇪" },
                { name: "Ghana", flag: "🇬🇭" },
              ].map((c) => (
                <button
                  key={c.name}
                  id={`country-filter-${c.name.toLowerCase()}`}
                  onClick={() => setCountryFilter(c.name)}
                  className={`py-1 px-3.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-colors border ${
                    countryFilter === c.name
                      ? "bg-gradient-to-r from-purple-900/50 to-indigo-900/50 border-yellow-500 text-yellow-400"
                      : "bg-slate-950/40 border-purple-500/5 text-slate-350 hover:bg-slate-800/40"
                  }`}
                >
                  <span>{c.flag}</span>
                  <span>{c.name}</span>
                </button>
              ))}
            </div>

            {/* Broadcast categories statistics label */}
            <div className="flex items-center justify-between text-xs text-slate-450 uppercase tracking-wider font-extrabold bg-slate-950/40 p-3 rounded-xl border border-purple-500/5">
              <span>ACTIVE LIVESTREAMING STAGES ({filteredRooms.length})</span>
              <span className="text-yellow-400 font-mono">1 USD = 120 ETB conversion active</span>
            </div>

            {/* Live Room Cards Grid Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredRooms.map((room) => (
                <div
                  key={room.id}
                  id={`stream-room-card-${room.id}`}
                  onClick={() => setActiveStream(room)}
                  className="bg-slate-900/55 backdrop-blur-md border border-purple-500/10 hover:border-yellow-500/80 rounded-2xl overflow-hidden cursor-pointer group transition-all duration-300 relative hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-950/30"
                >
                  {/* LIVE badge & View count indicator on stream image backdrop */}
                  <div className="relative h-44 bg-slate-950/80 flex items-center justify-center overflow-hidden">
                    <img
                      src={room.hostAvatar}
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-300"
                      alt="cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/60 pointer-events-none" />

                    {/* LIVE pill badge */}
                    <div className="absolute top-2.5 left-2.5 h-5 bg-red-650 text-[9px] font-black uppercase text-white px-2 py-0.5 rounded-full flex items-center space-x-1 shadow">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                      <span>LIVE</span>
                    </div>

                    {/* Country tag overlay */}
                    <div className="absolute top-2.5 right-2.5 bg-slate-950/80 border border-purple-500/10 text-white rounded text-[10px] px-1.5 py-0.5 font-bold flex items-center space-x-1">
                      <span>{room.countryFlag}</span>
                      <span className="uppercase text-[8px] tracking-wider">{room.country.substring(0,3)}</span>
                    </div>

                    {/* Gifting icons prompt */}
                    <div className="absolute inset-x-0 bottom-2.5 px-3 flex items-center justify-between text-white">
                      <span className="text-[10px] bg-slate-950/80 backdrop-blur-md px-2 py-0.5 rounded-full font-mono text-cyan-400 font-black flex items-center">
                        <Users className="w-2.5 h-2.5 text-cyan-400 mr-1" />
                        {room.viewerCount.toLocaleString()} Viewers
                      </span>
                      <span className="text-[9px] bg-yellow-400 text-slate-950 font-black px-1.5 py-0.5 rounded">
                        ★ {room.category}
                      </span>
                    </div>
                  </div>

                  {/* Room Details block */}
                  <div className="p-3.5 space-y-2">
                    <h4 className="text-xs font-extrabold text-slate-100 truncate group-hover:text-yellow-400 transition-colors">
                      {room.title}
                    </h4>
                    
                    <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-purple-500/5">
                      <span className="font-bold text-slate-350">{room.hostName}</span>
                      
                      <div className="flex space-x-1">
                        {room.faceVerified && (
                          <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 text-[8px] font-black px-1.5 py-0.5 rounded" title="AI Face Verification Approved">
                            ✓ Face
                          </span>
                        )}
                        {room.agencyVerified && (
                          <span className="bg-purple-500/15 text-purple-400 border border-purple-500/20 text-[8px] font-black px-1.5 py-0.5 rounded" title="Agency Verified Stream Broker">
                            ✓ Agency
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Additional specifications metrics: score level */}
                    <div className="flex items-center justify-between text-[10px] text-slate-450 font-mono mt-2 pt-1 border-t border-slate-800 bg-slate-950/40 p-1.5 rounded-lg">
                      <span className="text-yellow-400 font-extrabold font-sans">Trending: #{room.trendingScore || 85}</span>
                      {room.premiumHost && (
                        <span className="text-pink-400 font-bold uppercase text-[8px] tracking-widest flex items-center">
                          <CrownIcon /> Premium Host
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 2: EXPLORE PAGE (AI VIDEO ANALYSIS & LEADERBOARD) */}
        {activeTab === "explore" && (
          <div className="space-y-6 animate-fadeIn">
            {/* Split layout: AI diagnostics on left, global rankings leaderboard on right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              <div className="lg:col-span-8">
                <AIVideoDashboard />
              </div>

              {/* Gifter / Viewers weekly leaderboards as requested */}
              <div id="weekly-leaderboards" className="lg:col-span-4 bg-slate-900 border border-purple-500/10 rounded-2xl p-4 text-slate-100 shadow-xl space-y-4">
                <div>
                  <h3 className="font-black text-white text-xs tracking-widest uppercase text-yellow-400 flex items-center space-x-1 mb-2">
                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400 animate-pulse" />
                    <span>MBO Gifter Leaderboard</span>
                  </h3>
                  <p className="text-[10px] text-slate-500 font-sans">Top dynamic spenders and active contributors this week</p>
                </div>

                <div className="space-y-2.5">
                  {[
                    { rank: 1, user: "Dave1 (Dragon Lord)", gifts: "35,100 Coins", reward: "Exclusive Gold Ring Frame", flag: "🇺🇸" },
                    { rank: 2, user: "Abyssinia_Star", gifts: "24,500 Coins", reward: "Cyber Crown Badge", flag: "🇪🇹" },
                    { rank: 3, user: "Okafor_Lagos", gifts: "18,900 coins", reward: "Custom entrance theme", flag: "🇳🇬" },
                  ].map((lead) => (
                    <div key={lead.rank} className="p-2 bg-slate-950 rounded-xl flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-2.5">
                        <span className={`w-5 h-5 rounded-md flex items-center justify-center font-bold text-[10px] ${
                          lead.rank === 1 ? "bg-yellow-400 text-slate-950 font-black" : "bg-slate-800 text-slate-300"
                        }`}>
                          #{lead.rank}
                        </span>
                        <div>
                          <div className="font-bold text-slate-100 flex items-center space-x-1">
                            <span>{lead.user}</span>
                            <span>{lead.flag}</span>
                          </div>
                          <div className="text-[9px] text-slate-500">Reward: {lead.reward}</div>
                        </div>
                      </div>
                      <span className="font-mono text-yellow-400 font-extrabold text-[10px]">
                        {lead.gifts}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Stream Streaks reward details */}
                <div className="p-3 bg-purple-950/20 border border-purple-500/10 rounded-xl">
                  <h4 className="text-[10px] uppercase font-black tracking-widest text-pink-400 mb-1 flex items-center">
                    <Flame className="w-3.5 h-3.5 text-pink-500 mr-1 animate-pulse" />
                    <span>Stream Streaks</span>
                  </h4>
                  <ul className="text-[10px] text-slate-400 space-y-1 font-mono">
                    <li>✓ 3 Days Streak: +100 Coins reward</li>
                    <li>✓ 7 Days Streak: Premium Flame Badge</li>
                    <li>✓ 30 Days Streak: Exclusive Animated profile frame</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: CREATE PAGE (SPEECH TRANSCRIPTION SYSTEM) */}
        {activeTab === "create" && (
          <div className="space-y-6 animate-fadeIn">
            <LiveTranscription />
          </div>
        )}

        {/* VIEW 4: MESSAGES / SOCIAL HUB (BOTTOM TAB SUPPORT) */}
        {activeTab === "messages" && (
          <div className="space-y-6 animate-fadeIn">
            {/* Social Hub UI details: Friend listings, online status, suggest list, suggestions, visitors */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Friends online list on left */}
              <div className="md:col-span-4 bg-slate-900 border border-purple-500/10 rounded-2xl p-4 text-slate-100 shadow-xl space-y-4">
                <div>
                  <h3 className="font-black text-white text-xs tracking-widest uppercase">My Active Connections</h3>
                  <div className="text-[10px] text-slate-500 mt-1">Friends & follow proposals pending response</div>
                </div>

                <div className="space-y-3.5 max-h-[290px] overflow-y-auto pr-1">
                  {[
                    { name: "Sintayehu Tesfaye", status: "Online", badge: `🥉 Lv.${user.userLevel - 5}`, id: "f1", flag: "🇪🇹" },
                    { name: "Almaz K (Bunna Streamer)", status: "Offline", badge: `🥈 Lv.${user.userLevel - 1}`, id: "f2", flag: "🇪🇹" },
                    { name: "Tariq Zayed", status: "Online", badge: "🥇 Lv.32", id: "f3", flag: "🌍" },
                  ].map((friend) => (
                    <div key={friend.id} className="p-2.5 bg-slate-950 rounded-xl flex items-center justify-between">
                      <div className="flex items-center space-x-2.5">
                        <div className="relative">
                          <div className="w-8 h-8 bg-purple-700 text-white rounded-full flex items-center justify-center font-bold text-xs uppercase">
                            {friend.name.substring(0, 2)}
                          </div>
                          <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border border-slate-950 ${
                            friend.status === "Online" ? "bg-emerald-500" : "bg-slate-600"
                          }`} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-200">
                            {friend.name} {friend.flag}
                          </div>
                          <div className="text-[9px] text-slate-500 font-mono">
                            {friend.badge} • Status: {friend.status}
                          </div>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => alert(`Opening peer secure private chat with ${friend.name}...`)}
                        className="px-2.5 py-1 bg-purple-600/20 text-purple-300 hover:bg-purple-600 hover:text-white transition-colors text-[9px] font-bold rounded-lg"
                      >
                        Message
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Feed activity updates and guest suggestions on right */}
              <div className="md:col-span-8 space-y-4">
                
                {/* Followers list & suggest requests details */}
                <div className="bg-slate-900 border border-purple-500/10 rounded-2xl p-4">
                  <h4 className="font-bold text-xs text-white uppercase tracking-widest mb-3">Live Feed Activity Stream</h4>
                  <div className="space-y-3">
                    {feed.map((act) => (
                      <div key={act.id} className="p-3 bg-slate-950 border border-purple-500/5 rounded-xl flex items-center justify-between text-xs">
                        <div className="flex items-center space-x-2">
                          <Award className="w-4 h-4 text-purple-400" />
                          <p className="text-slate-200">
                            <span className="font-extrabold text-yellow-400 mr-1">{act.user}</span>
                            {act.details} {act.target && <span className="font-bold text-cyan-400">@{act.target}</span>}
                          </p>
                        </div>
                        <span className="text-[9px] text-slate-550 font-mono font-medium">{act.timestamp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Visitors statistic tracking box, daily to monthly */}
                <div className="bg-slate-900 border border-purple-500/10 rounded-2xl p-4">
                  <h4 className="font-bold text-xs text-white uppercase tracking-widest mb-3">Creator Profile Visitors</h4>
                  <div className="grid grid-cols-3 gap-2.5 text-center">
                    <div className="bg-slate-950 p-3 rounded-xl border border-purple-500/5">
                      <div className="text-xl font-black text-white font-mono">{user.visitorsToday}</div>
                      <div className="text-[9px] text-slate-500 uppercase font-black">Today's Visitors</div>
                    </div>
                    <div className="bg-slate-950 p-3 rounded-xl border border-purple-500/5">
                      <div className="text-xl font-black text-white font-mono">{user.visitorsWeekly}</div>
                      <div className="text-[9px] text-slate-500 uppercase font-black">Weekly traffic</div>
                    </div>
                    <div className="bg-slate-950 p-3 rounded-xl border border-purple-500/5">
                      <div className="text-xl font-black text-white font-mono">{user.visitorsMonthly}</div>
                      <div className="text-[9px] text-slate-500 uppercase font-black">Monthly Reach</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 5: PROFILE VIEW (ME PAGE AND SENSITIVE WALLETS) */}
        {activeTab === "profile" && (
          <div className="space-y-6 animate-fadeIn">
            {/* PROFILE HEADER BLOCK (photo, username, verification, withdraw button, agency) */}
            <div id="me-profile-header-card" className="bg-slate-900 border border-purple-500/20 rounded-3xl p-5 text-slate-100 shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Back ambient decoration */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-800/5 to-yellow-500/5 pointer-events-none" />

              <div className="flex items-center space-x-4 z-10">
                <div className="relative">
                  <img src={user.avatar} className="w-16 h-16 rounded-full border-2 border-yellow-500 object-cover" alt="avatar" />
                  <span className="absolute -bottom-1 -right-1 bg-purple-600 text-[10px] px-1.5 py-0.5 rounded-full border border-slate-950 font-black">
                    Lv.{user.userLevel}
                  </span>
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h2 className="text-lg font-black text-white">{user.username}</h2>
                    {user.verificationLevel !== "None" && (
                      <span className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[9px] font-black uppercase px-2 py-0.5 rounded-full">
                        Face Verified ✓
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-400 font-mono mt-0.5">
                    User ID: {user.id} • {user.country} 🇪🇹
                  </div>
                  <div className="text-[10px] text-yellow-400 font-bold tracking-widest uppercase mt-1">
                    Agency Sponsor: {user.agencyName}
                  </div>
                </div>
              </div>

              {/* QUICK WITHDRAW BUTTON SHORTCUT ON HEADER AS REQUESTED */}
              <div className="flex flex-col md:text-right space-y-1.5 z-10 pt-2 md:pt-0 border-t md:border-t-0 border-purple-500/5">
                <div className="text-xs text-slate-400">
                  Wallet Balance: <span className="font-extrabold text-yellow-400">${user.earningsUsd.toFixed(2)} USD</span>
                </div>
                <div className="text-[10px] text-slate-400">Followers: <span className="font-bold text-white">12.3K</span></div>
                
                <button
                  id="header-quick-withdraw"
                  onClick={() => setShowQuickWithdrawModal(true)}
                  className="px-5 py-2 bg-gradient-to-r from-yellow-500 to-purple-650 text-slate-950 font-black text-xs rounded-xl hover:brightness-110 shadow-lg shadow-yellow-500/15 transition-all uppercase tracking-wider"
                >
                  Quick Withdraw
                </button>
              </div>
            </div>

            {/* Wallet Dashboard component (ETB bank layout, Telebirr CBE Awash options, recent payments log) */}
            <PayoutDashboard
              walletBalanceCoins={user.coins}
              walletBalanceDiamonds={user.diamonds}
              earningsUsd={user.earningsUsd}
              transactions={transactions}
              onWithdraw={handleSecureWithdraw}
              onDepositCoins={handleDepositCoins}
            />

            {/* Daily Missions visual container progress bars */}
            <DailyMissions
              tasks={tasks}
              onClaimReward={handleClaimReward}
              onIncrementTaskProgress={handleIncrementTaskProgress}
            />

            {/* EXPONENTIAL LEVEL SYSTEM REWARDS TABLE */}
            <div className="bg-slate-900 border border-purple-500/15 rounded-2xl p-5">
              <div className="pb-3 border-b border-purple-500/5 mb-4 flex items-center justify-between">
                <h3 className="font-black text-slate-100 text-xs uppercase tracking-widest text-purple-300">
                  User Rewards & Multipliers Map
                </h3>
                <button
                  onClick={() => handleDirectXpIncrement(100)}
                  className="text-[10px] bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded font-bold hover:bg-cyan-500 hover:text-slate-950"
                >
                  + Add 100 XP (Simulator)
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                  { range: "Bronze (Lv.1-10)", badge: "🥉", perk: "Basic Frame & Daily +5%" },
                  { range: "Silver (Lv.11-20)", badge: "🥈", perk: "Custom Chat Color & Earning +10%" },
                  { range: "Gold (Lv.21-30)", badge: "👑", perk: "Premium Chat Effects & Earning +20%" },
                  { range: "Platinum (Lv.31-40)", badge: "⭐", perk: "Animated profiles & Priority lobbies" },
                  { range: "Diamond (Lv.41-50)", badge: "💎", perk: "VIP chat bubbles & Exclusive Gifts" },
                  { range: "Elite (Lv.51-60)", badge: "🏆", perk: "E-entrance themes & Verified Stars" },
                ].map((tier, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl border text-center relative ${
                      idx === 2 ? "bg-purple-900/10 border-yellow-500/60 shadow" : "bg-slate-950/60 border-purple-500/5"
                    }`}
                  >
                    {idx === 2 && (
                      <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-yellow-400 text-slate-950 font-black text-[8px] px-1.5 py-0.5 rounded uppercase tracking-wider">
                        My Tier
                      </span>
                    )}

                    <span className="text-2xl block mb-1">{tier.badge}</span>
                    <h5 className="text-[11px] font-black text-slate-100">{tier.range}</h5>
                    <p className="text-[9px] text-slate-500 mt-1">{tier.perk}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* MBO Live Verification status page snippet shortcut */}
            <VerificationPanel
              currentVerification={user.verificationLevel}
              daysRemaining={user.daysRemaining}
              agencyName={user.agencyName}
              onVerifyNow={handleVerifySubmission}
            />

            {/* Creator Center Dashboard components */}
            <div className="bg-slate-900/80 border border-purple-500/10 rounded-2xl p-5 space-y-4">
              <h3 className="font-bold text-white text-md">Creator Multiplier Dashboard</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-slate-950 rounded-xl">
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Daily PK Battles</div>
                  <div className="text-md font-bold text-pink-400 mt-1">✓ Matching Enabled</div>
                  <button onClick={() => alert("Searching suitable active host matchmaking rivals...")} className="mt-2 text-[9px] text-yellow-400 hover:underline">Start Match</button>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl">
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Stream Streak Earning</div>
                  <div className="text-md font-bold text-yellow-400 mt-1">Multipliers: 1.1x active</div>
                  <div className="text-[9px] text-slate-500 mt-1">Streak level: 5 consecutive broadcasts</div>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl">
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Agency Target Target</div>
                  <div className="text-md font-bold text-emerald-400 mt-1">94% Completed</div>
                  <div className="w-full h-1 bg-slate-800 rounded mt-2 overflow-hidden">
                    <div className="h-full bg-emerald-400" style={{ width: "94%" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* QUICK WITHDRAW CONFIRMATION DIALOG MODAL SIMULATOR AS REQUESTED */}
      {showQuickWithdrawModal && (
        <div id="quick-withdraw-modal" className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm bg-slate-900 border-2 border-yellow-500 rounded-3xl p-6 text-slate-100 shadow-2xl relative">
            <button
              onClick={() => setShowQuickWithdrawModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              ✕
            </button>
            <h4 className="font-extrabold text-white text-md uppercase tracking-wide flex items-center space-x-1.5 mb-2 text-yellow-400">
              <span>💳 QUICK WITHDRAW REQUEST</span>
            </h4>
            <p className="text-xs text-slate-400 mb-4 font-sans leading-relaxed">
              Instantly secure and prefill funds using your previously configured withdrawal account parameters.
            </p>

            <div className="space-y-3 bg-slate-950 p-4 border border-purple-500/10 rounded-xl text-xs mb-5">
              <div className="flex justify-between">
                <span className="text-slate-500 uppercase font-black tracking-wider text-[9px]">Withdraw to</span>
                <span className="text-slate-200 font-bold">{withdrawalMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 uppercase font-black tracking-wider text-[9px]">Earnings Balance</span>
                <span className="text-cyan-400 font-mono font-bold">${user.earningsUsd.toFixed(2)} USD</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-slate-800">
                <span className="text-slate-550 uppercase font-black tracking-wider text-[9px]">Prefilled Value</span>
                <span className="text-yellow-400 font-mono font-black">$125.00 USD</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-550 uppercase font-black tracking-wider text-[9px]">Converted ETB</span>
                <span className="text-emerald-400 font-mono font-bold">15,000 ETB</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                id="quick-withdraw-confirm-action"
                onClick={handleQuickWithdrawConfirm}
                className="flex-1 py-2.5 bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition"
              >
                Confirm Withdraw
              </button>
              <button
                onClick={() => setShowQuickWithdrawModal(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded-xl"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STREAM SHARING DIALOG POPUP AS REQUESTED */}
      {showShareModal && (
        <div id="stream-sharing-popup" className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-xs bg-slate-900 border border-purple-500/30 rounded-2xl p-5 text-slate-100 text-center shadow-xl relative">
            <button
              onClick={() => setShowShareModal(false)}
              className="absolute top-3 right-3 text-slate-400 hover:text-white"
            >
              ✕
            </button>
            <h4 className="text-xs font-black uppercase tracking-wider text-purple-300 mb-3">
              📤 Share Live Broadcast
            </h4>

            <div className="grid grid-cols-4 gap-2 mb-4">
              {[
                { name: "Facebook", bg: "bg-blue-600/10 text-blue-400" },
                { name: "Telegram", bg: "bg-sky-500/20 text-sky-400" },
                { name: "WhatsApp", bg: "bg-emerald-500/10 text-emerald-400" },
                { name: "X (Twitter)", bg: "bg-slate-850 text-white" },
              ].map((plat) => (
                <button
                  key={plat.name}
                  onClick={() => {
                    alert(`Live link shared to ${plat.name}!`);
                    setShowShareModal(false);
                  }}
                  className={`p-2 rounded-xl border border-purple-500/5 ${plat.bg} text-[10px] font-black uppercase`}
                >
                  {plat.name.substring(0,3)}
                </button>
              ))}
            </div>

            <div className="bg-slate-950 p-2.5 rounded-lg border border-purple-500/5 mb-3 text-[10px] font-mono text-slate-300 select-all truncate">
              {sharingUrl}
            </div>

            <button
              id="copy-stream-url-link"
              onClick={handleCopyLink}
              className="w-full py-2 bg-purple-650 hover:bg-purple-600 text-white font-extrabold text-xs uppercase rounded-lg"
            >
              Copy Stream Link
            </button>
          </div>
        </div>
      )}

      {/* LIVE STREAM ACTIVE BACKDROP OVERLAY WATCHER */}
      {activeStream && (
        <LiveStreamModal
          room={activeStream}
          userCoins={user.coins}
          userLevel={user.userLevel}
          onClose={() => setActiveStream(null)}
          onSendGiftSuccess={handleSendGiftSuccess}
          onShareStream={() => handleShareStreamAction(activeStream)}
          onUpdateXp={handleDirectXpIncrement}
        />
      )}

      {/* MODULAR AUTHENTICATION ONBOARDING DIALOG WIZARD */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={(newFields) => {
          setUser((prev) => ({
            ...prev,
            ...newFields,
          }));
          alert(`Welcome back, ${newFields.username || "MBO Host"}! Level permissions updated.`);
        }}
      />

      {/* BOTTOM NAVIGATION BAR (Home, Explore, Create, Messages, Profile) */}
      <nav className="fixed bottom-0 inset-x-0 bg-slate-950 border-t border-purple-500/10 z-30 py-2 shadow-2xl">
        <div className="max-w-xl mx-auto flex justify-around text-center items-center">
          
          <button
            id="tab-btn-home"
            onClick={() => setActiveTab("home")}
            className={`flex flex-col items-center justify-center space-y-1 py-1 px-3.5 transition-colors ${
              activeTab === "home" ? "text-purple-400 scale-103 font-bold" : "text-slate-450 hover:text-slate-200"
            }`}
          >
            <HomeIcon className="w-5 h-5 mx-auto" />
            <span className="text-[10px] tracking-wider uppercase font-black">Home</span>
          </button>

          <button
            id="tab-btn-explore"
            onClick={() => setActiveTab("explore")}
            className={`flex flex-col items-center justify-center space-y-1 py-1 px-3.5 transition-colors ${
              activeTab === "explore" ? "text-purple-400 scale-103 font-bold" : "text-slate-450 hover:text-slate-200"
            }`}
          >
            <Compass className="w-5 h-5 mx-auto" />
            <span className="text-[10px] tracking-wider uppercase font-black">Explore</span>
          </button>

          <button
            id="tab-btn-create"
            onClick={() => setActiveTab("create")}
            className={`flex flex-col items-center justify-center space-y-1 py-1 px-4 transition-colors ${
              activeTab === "create" ? "text-purple-400 scale-103 font-bold" : "text-slate-450 hover:text-slate-200"
            }`}
            title="Voice Transcription Panel"
          >
            <PlusCircle className="w-5 h-5 mx-auto text-yellow-450 text-purple-400" />
            <span className="text-[10px] tracking-wider uppercase font-black">Create</span>
          </button>

          <button
            id="tab-btn-messages"
            onClick={() => setActiveTab("messages")}
            className={`flex flex-col items-center justify-center space-y-1 py-1 px-3.5 transition-colors ${
              activeTab === "messages" ? "text-purple-400 scale-103 font-bold" : "text-slate-450 hover:text-slate-200"
            }`}
          >
            <MessageSquare className="w-5 h-5 mx-auto" />
            <span className="text-[10px] tracking-wider uppercase font-black">Hub</span>
          </button>

          <button
            id="tab-btn-profile"
            onClick={() => setActiveTab("profile")}
            className={`flex flex-col items-center justify-center space-y-1 py-1 px-3.5 transition-colors ${
              activeTab === "profile" ? "text-purple-400 scale-103 font-bold" : "text-slate-450 hover:text-slate-200"
            }`}
          >
            <UserIcon className="w-5 h-5 mx-auto" />
            <span className="text-[10px] tracking-wider uppercase font-black">Profile</span>
          </button>

        </div>
      </nav>
      
      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}

// Simple small sub-helpers to avoid large files
function CrownIcon() {
  return (
    <svg className="w-2.5 h-2.5 text-pink-500 fill-pink-500 mr-1 inline" viewBox="0 0 24 24">
      <path d="M12 2l3 6 7 .9-5 4.8 1.2 6.8-6.2-3.2-6.2 3.2L7 13.7 2 8.9l7-.9z" />
    </svg>
  );
}
