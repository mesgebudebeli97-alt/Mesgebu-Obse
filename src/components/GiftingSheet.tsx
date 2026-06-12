import React, { useState } from "react";
import { Gift } from "../types";
import { initialGifts } from "../data";
import { Gift as GiftIcon, Sparkles, Zap, ShieldAlert } from "lucide-react";

interface GiftingSheetProps {
  userCoins: number;
  onSendGift: (gift: Gift) => void;
  onPurchaseCoins: (amount: number) => void;
}

export default function GiftingSheet({ userCoins, onSendGift, onPurchaseCoins }: GiftingSheetProps) {
  const [selectedGift, setSelectedGift] = useState<Gift | null>(initialGifts[0]);
  const [activeTab, setActiveTab] = useState<"Popular" | "Animated" | "Premium" | "Favorites">("Popular");

  const filteredGifts = initialGifts.filter((g) => {
    if (activeTab === "Popular") return g.tier === 1;
    if (activeTab === "Animated") return g.tier === 2;
    if (activeTab === "Premium") return g.tier === 3 || g.tier === 4;
    // Favorites: Rose & Golden Dragon & Sports Car
    return ["g1", "g7", "g11"].includes(g.id);
  });

  const handleSend = () => {
    if (!selectedGift) return;
    if (userCoins < selectedGift.cost) {
      alert(`Insufficient Coins! Please top up in your wallet. You need ${selectedGift.cost - userCoins} more coins.`);
      return;
    }
    onSendGift(selectedGift);
  };

  return (
    <div id="gifting-sheet" className="p-4 bg-slate-900 border-t border-purple-500/30 rounded-t-3xl shadow-2xl text-slate-100">
      {/* Tab Selectors */}
      <div className="flex space-x-1 p-1 bg-slate-950 rounded-xl mb-4 border border-purple-900/40">
        {(["Popular", "Animated", "Premium", "Favorites"] as const).map((tab) => (
          <button
            key={tab}
            id={`gift-tab-${tab.toLowerCase()}`}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-1 px-2 text-xs font-medium rounded-lg transition-all duration-350 ${
              activeTab === tab
                ? "bg-purple-600 text-white shadow-md shadow-purple-900/50"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Gifts Grid */}
      <div className="grid grid-cols-4 gap-2 mb-4 max-h-[170px] overflow-y-auto pr-1">
        {filteredGifts.map((gift) => (
          <div
            key={gift.id}
            id={`gift-item-${gift.id}`}
            onClick={() => setSelectedGift(gift)}
            className={`p-2 rounded-xl flex flex-col items-center justify-between cursor-pointer transition-all duration-200 border ${
              selectedGift?.id === gift.id
                ? "bg-purple-500/25 border-yellow-500 scale-[1.03] shadow-inner"
                : "bg-slate-950/50 border-purple-500/10 hover:bg-slate-800/40"
            }`}
          >
            <div className="text-3xl mb-1 transform hover:scale-125 transition-transform duration-100">
              {gift.icon}
            </div>
            <div className="text-[11px] font-bold text-slate-200 truncate max-w-full">
              {gift.name}
            </div>
            <div className="text-[10px] text-yellow-400 font-semibold flex items-center space-x-0.5">
              <span>🟡</span>
              <span>{gift.cost}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer balance & Send control */}
      <div className="pt-3 border-t border-purple-500/20 flex items-center justify-between">
        <div className="flex flex-col">
          <div className="text-[10px] text-slate-400 uppercase tracking-widest">Your Balance</div>
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-yellow-400 flex items-center">
              🟡 {userCoins.toLocaleString()}
            </span>
            <button
              id="top-up-gift-coins"
              onClick={() => onPurchaseCoins(1000)}
              className="text-[10px] px-2 py-0.5 bg-yellow-400/20 text-yellow-400 hover:bg-yellow-400 hover:text-slate-950 font-bold rounded-full transition-all duration-150"
            >
              + Buy 1,000
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {selectedGift && (
            <div className="hidden sm:flex flex-col text-right mr-1">
              <span className="text-[10px] text-slate-400">Sender earns</span>
              <span className="text-[11px] font-bold text-cyan-400">
                💎 {selectedGift.diamondsEarned.toLocaleString()} Diamonds
              </span>
            </div>
          )}

          <button
            id="send-gift-button-action"
            onClick={handleSend}
            disabled={!selectedGift}
            className={`px-5 py-2.5 rounded-xl font-bold flex items-center space-x-2 transition-all duration-300 ${
              selectedGift
                ? "bg-gradient-to-r from-purple-600 to-yellow-500 hover:from-purple-500 hover:to-yellow-400 shadow-lg shadow-purple-900/40 text-slate-950 scale-100 cursor-pointer"
                : "bg-slate-800 text-slate-500 cursor-not-allowed"
            }`}
          >
            <Zap className="w-4 h-4 text-purple-950 fill-purple-950" />
            <span className="text-purple-950 font-black tracking-wide">SEND GIFT</span>
          </button>
        </div>
      </div>
    </div>
  );
}
