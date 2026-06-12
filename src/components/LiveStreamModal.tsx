import React, { useState, useEffect, useRef } from "react";
import { LiveRoom, Gift } from "../types";
import { GiftingSheet } from "./index"; // Wait, we can import directly or through relative
import GiftingSheetComponent from "./GiftingSheet";
import { Users, Flame, Heart, Share2, MessageCircle, X, Send, Award, Sparkles, AlertTriangle } from "lucide-react";

interface LiveStreamModalProps {
  room: LiveRoom;
  userCoins: number;
  userLevel: number;
  onClose: () => void;
  onSendGiftSuccess: (coinsCost: number, diamondsEarned: number, giftName: string) => void;
  onShareStream: () => void;
  onUpdateXp: (xpToAdd: number) => void;
}

interface SimulatedComment {
  id: number;
  user: string;
  badge: string;
  text: string;
  isVip?: boolean;
}

export default function LiveStreamModal({
  room,
  userCoins,
  userLevel,
  onClose,
  onSendGiftSuccess,
  onShareStream,
  onUpdateXp,
}: LiveStreamModalProps) {
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState<SimulatedComment[]>([
    { id: 1, user: "Abebe_K", badge: "🥉 Lv.5", text: "Stellar performance! Love from Addis! 🇪🇹" },
    { id: 2, user: "GiftQueen", badge: "🥈 Lv.15", text: "Checking out this jazz stream today", isVip: true },
    { id: 3, user: "Naija_Vibes", badge: "🥇 Lv.25", text: "Send the rose combo family!" },
  ]);
  const [viewersCount, setViewersCount] = useState(room.viewerCount);
  const [likesCount, setLikesCount] = useState(0);
  const [isGiftingOpen, setIsGiftingOpen] = useState(false);
  
  // High tier gift animation state
  const [activeAnimationGift, setActiveAnimationGift] = useState<Gift | null>(null);

  const commentsEndRef = useRef<HTMLDivElement | null>(null);

  // Simulate incoming comments and views
  useEffect(() => {
    const commentInterval = setInterval(() => {
      const mockUsers = ["Dave_10", "Almaz21", "Oluwaseun", "Kofi_Ghana", "TechNerd", "BunnaLover"];
      const mockTexts = [
        "What a tune! 🎉",
        "Absolutely gorgeous layout",
        "MBO Live is booming tonight",
        "This category is fire 🔥",
        "Can we request a song?",
        "Subscribing to this host immediately!"
      ];
      const randomUser = mockUsers[Math.floor(Math.random() * mockUsers.length)];
      const randomText = mockTexts[Math.floor(Math.random() * mockTexts.length)];
      const randomLevel = Math.floor(Math.random() * 32) + 1;
      const badges = randomLevel > 20 ? "👑 Lv." + randomLevel : "🥉 Lv." + randomLevel;

      setComments((prev) => [
        ...prev.slice(-30), // keep last 30
        { id: Date.now(), user: randomUser, badge: badges, text: randomText, isVip: randomLevel > 20 }
      ]);
    }, 3800);

    const viewerInterval = setInterval(() => {
      setViewersCount((prev) => prev + Math.floor(Math.random() * 11) - 5);
    }, 5000);

    return () => {
      clearInterval(commentInterval);
      clearInterval(viewerInterval);
    };
  }, []);

  // Scroll comments
  useEffect(() => {
    commentsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [comments]);

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setComments((prev) => [
      ...prev,
      {
        id: Date.now(),
        user: "Me (MBO User)",
        badge: `👑 Lv.${userLevel}`,
        text: commentText,
        isVip: userLevel > 20
      }
    ]);

    setCommentText("");
    // Activity XP for chat: +2 XP
    onUpdateXp(2);
  };

  const handleSendGift = (gift: Gift) => {
    // Deduct coins & update wallet
    onSendGiftSuccess(gift.cost, gift.diamondsEarned, gift.name);
    // XP reward: 5 XP + gift bonus
    onUpdateXp(5 + Math.floor(gift.cost / 10));

    // Display animation logic!
    if (gift.animationType === "fullscreen" || gift.tier >= 3) {
      setActiveAnimationGift(gift);
      setTimeout(() => {
        setActiveAnimationGift(null);
      }, 4500); // 4.5 seconds for premium full-screen layout!
    } else {
      // standard short alert
      setActiveAnimationGift(null);
      // Let's increment likes count as a gesture
      setLikesCount((prev) => prev + 10);
    }
  };

  const triggerLike = () => {
    setLikesCount((prev) => prev + 1);
    // Like XP: +1 XP
    onUpdateXp(1);
  };

  return (
    <div id="livestream-viewport-overlay" className="fixed inset-0 z-40 bg-black flex flex-col md:flex-row">
      
      {/* LEFT ASPECT: STREAM RUNNING (Full interactive live backdrop) */}
      <div className="flex-1 bg-slate-950 relative flex flex-col justify-between overflow-hidden">
        
        {/* Stream absolute video mock backdrop */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-purple-950/20 to-indigo-950/30 flex flex-col items-center justify-center pointer-events-none">
          {/* Aesthetic retro dynamic wave simulation */}
          <div className="w-80 h-80 rounded-full border border-purple-500/20 flex items-center justify-center animate-pulse scale-100">
            <div className="w-60 h-60 rounded-full border border-yellow-500/20 flex items-center justify-center animate-spin duration-10000">
              <div className="w-40 h-40 rounded-full bg-gradient-to-tr from-purple-600/30 to-yellow-500/30 blur-md flex items-center justify-center text-6xl">
                🎙️
              </div>
            </div>
          </div>
          <div className="text-slate-400 font-sans font-bold tracking-widest text-xs mt-4 uppercase">
            {room.category} Stream Authorized & Secure
          </div>
        </div>

        {/* TOP HUD BAR: Creator stats */}
        <div className="p-3 bg-slate-950/60 backdrop-blur-md z-10 flex items-center justify-between border-b border-purple-500/10">
          <div className="flex items-center space-x-2.5">
            <img src={room.hostAvatar} className="w-9 h-9 rounded-full border-2 border-yellow-400 object-cover" alt="host" />
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xs font-black text-slate-100 truncate max-w-[110px]">
                  {room.hostName}
                </span>
                <span className="text-[10px] bg-red-600 text-slate-100 font-black px-1 py-0.5 rounded uppercase tracking-wider animate-pulse flex items-center">
                  LIVE
                </span>
              </div>
              <div className="text-[9px] text-slate-450 font-mono flex items-center space-x-1">
                <span>{room.countryFlag} {room.country}</span>
                <span>•</span>
                <span className="text-yellow-400">🔥 {room.trendingScore} Score</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-1.5">
            <div className="bg-slate-900/80 border border-purple-500/20 text-slate-200 px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center space-x-1">
              <Users className="w-3 h-3 text-cyan-400" />
              <span>{viewersCount.toLocaleString()}</span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 bg-slate-900/80 hover:bg-red-500 rounded-full text-slate-350 hover:text-white transition-colors duration-155"
              id="close-stream-btn"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ABSOLUTE PREMIUM GIFT ANIMATION CANVAS COVERAGE */}
        {activeAnimationGift && (
          <div id="premium-animation-viewport" className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none bg-slate-950/40 backdrop-blur-xs">
            <div className="text-center space-y-4 max-w-sm p-6 bg-gradient-to-br from-purple-950/90 to-indigo-950/95 border-2 border-yellow-400/90 rounded-3xl shadow-2xl animate-[ping_4.5s_infinite] scale-100">
              <div className="relative">
                <div className="absolute inset-0 bg-yellow-400 rounded-full animate-ping blur-md opacity-30" />
                <span className="text-8xl drop-shadow-[0_0_15px_rgba(253,203,110,0.8)] block animate-bounce">
                  {activeAnimationGift.icon}
                </span>
              </div>
              <div>
                <span className="text-[10px] tracking-widest font-black uppercase text-purple-300 block mb-1">
                  🌟 PREMIUM GIFT UNLEASHED 🌟
                </span>
                <h3 className="text-2xl font-black text-white italic tracking-tight uppercase">
                  {activeAnimationGift.name}
                </h3>
              </div>
              <p className="text-[11px] text-yellow-300 font-sans font-extrabold max-w-xs leading-relaxed">
                "Golden Dragon flies high, showering {room.hostName}'s stage with sparkles and 100x combo power!"
              </p>
              
              {/* Sparkle particles simulator */}
              <div className="flex justify-center space-x-2 text-yellow-450 animate-pulse text-xs">
                <span>✨ Sparkles</span>
                <span>🔥 Fire sparks</span>
                <span>👑 Spotlight</span>
              </div>
            </div>
          </div>
        )}

        {/* STREAM FEED BOTTOM: Comments and interactive overlay */}
        <div className="p-3 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent z-10 space-y-3">
          
          {/* Scroll comments block */}
          <div className="h-[120px] overflow-y-auto space-y-1.5 pr-2 flex flex-col justify-end">
            {comments.map((comm) => (
              <div key={comm.id} className="text-xs flex items-start space-x-1.5 max-w-md bg-black/30 p-1.5 rounded-lg border border-purple-500/5">
                <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded self-center ${
                  comm.isVip ? "bg-yellow-400/20 text-yellow-400" : "bg-purple-900/30 text-purple-300"
                }`}>
                  {comm.badge}
                </span>
                <span className="font-extrabold text-slate-350">{comm.user}:</span>
                <span className="text-slate-100 flex-1 break-all">{comm.text}</span>
              </div>
            ))}
            <div ref={commentsEndRef} />
          </div>

          {/* Controller input forms */}
          <div className="flex items-center space-x-2 gap-2">
            
            {/* Quick Gifting Button */}
            <button
              id="open-gifts-button"
              onClick={() => setIsGiftingOpen(true)}
              className="p-2.5 bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black rounded-xl text-xs flex items-center space-x-1 shadow-lg shadow-yellow-500/10 cursor-pointer"
            >
              <span>🎁</span>
              <span className="hidden sm:inline">GIFTS</span>
            </button>

            {/* Post Comment Input */}
            <form onSubmit={handlePostComment} className="flex-1 flex bg-slate-900 border border-purple-500/20 rounded-xl px-2 py-1 items-center">
              <input
                id="live-chat-input-field"
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Send responsive live chat message..."
                className="flex-1 bg-transparent text-xs py-1.5 pr-1 text-slate-200 outline-none placeholder-slate-500"
              />
              <button
                type="submit"
                className="p-1.5 text-purple-400 hover:text-yellow-400"
                id="submit-comment-stream"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Quick Hearts tapping action */}
            <button
              onClick={triggerLike}
              className="p-2.5 bg-pink-600/30 hover:bg-pink-600 text-pink-400 hover:text-white rounded-xl text-xs flex items-center space-x-1.5 transition-colors"
              id="quick-heart-like"
            >
              <Heart className="w-4 h-4 text-pink-400 fill-pink-400/40" />
              <span className="font-mono text-xs">{likesCount}</span>
            </button>

            {/* Share live action */}
            <button
              id="stream-share-modal-action"
              onClick={onShareStream}
              className="p-2.5 bg-slate-850 hover:bg-purple-650 rounded-xl text-slate-300 hover:text-white"
              title="Share livestream URL"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT SIDEBAR PANEL: Double Layout for Tablet / Desktop (Gifting Sheet bottom simulation when open) */}
      {isGiftingOpen && (
        <div className="w-full md:w-80 bg-slate-900 border-t md:border-t-0 md:border-l border-purple-500/20 z-45 flex flex-col justify-between">
          <div className="p-3 bg-slate-950 text-xs flex items-center justify-between border-b border-purple-500/10">
            <span className="font-extrabold text-white text-[10px] tracking-wider uppercase">VIRTUAL GIFT CONSOLE</span>
            <button
              onClick={() => setIsGiftingOpen(false)}
              className="p-1 hover:bg-slate-800 text-slate-400 hover:text-white rounded"
            >
              ✕
            </button>
          </div>
          <GiftingSheetComponent
            userCoins={userCoins}
            onSendGift={handleSendGift}
            onPurchaseCoins={(amt) => alert("To top up your coin pack, navigate to the Payouts/Wallet section in your Profile tab.")}
          />
        </div>
      )}
    </div>
  );
}
