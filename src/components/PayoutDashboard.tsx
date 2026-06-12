import React, { useState } from "react";
import { Transaction } from "../types";
import { ArrowUpRight, ArrowDownLeft, ShieldCheck, CreditCard, Banknote, Landmark, Wallet } from "lucide-react";

interface PayoutDashboardProps {
  walletBalanceCoins: number;
  walletBalanceDiamonds: number;
  earningsUsd: number;
  transactions: Transaction[];
  onWithdraw: (amountUsd: number, method: string) => void;
  onDepositCoins: (coins: number, amountEtb: number, method: string) => void;
}

export default function PayoutDashboard({
  walletBalanceCoins,
  walletBalanceDiamonds,
  earningsUsd,
  transactions,
  onWithdraw,
  onDepositCoins,
}: PayoutDashboardProps) {
  const [selectedMethod, setSelectedMethod] = useState<string>("Telebirr");
  const [withdrawAmount, setWithdrawAmount] = useState<string>("50");
  const [depositCoinsAmount, setDepositCoinsAmount] = useState<number>(1000);
  const [isWithdrawing, setIsWithdrawing] = useState(false);

  // Constants
  const usdToEtbRate = 120.0; // Simulated ETB Conversion rate
  const earningsEtb = Math.round(earningsUsd * usdToEtbRate);

  const handleWithdrawClick = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(withdrawAmount);
    if (isNaN(amt) || amt <= 0) {
      alert("Please enter a valid positive amount.");
      return;
    }
    if (amt > earningsUsd) {
      alert(`Insufficient USD Balance! You only have $${earningsUsd.toFixed(2)}.`);
      return;
    }

    setIsWithdrawing(true);
    setTimeout(() => {
      onWithdraw(amt, selectedMethod);
      setIsWithdrawing(false);
      alert(`Withdrawal of $${amt.toFixed(2)} (${(amt * usdToEtbRate).toLocaleString()} ETB) to ${selectedMethod} requested successfully! Status is Pending.`);
    }, 1000);
  };

  const handleDepositClick = (coins: number, etbCost: number) => {
    const confirmBuy = window.confirm(`Buy ${coins.toLocaleString()} coins for ${etbCost} ETB via Telebirr?`);
    if (confirmBuy) {
      onDepositCoins(coins, etbCost, "Telebirr Deposit");
    }
  };

  return (
    <div id="payout-dashboard-container" className="space-y-6">
      {/* Wallet Balance Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Diamond Host Earnings Card */}
        <div className="bg-gradient-to-br from-purple-900 to-indigo-950 p-5 rounded-2xl border border-yellow-500/30 text-white relative overflow-hidden shadow-xl">
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-yellow-400/10 rounded-full blur-xl" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-purple-300 font-bold uppercase tracking-wider">Host Earnings</span>
            <Wallet className="w-4 h-4 text-yellow-400" />
          </div>
          <div className="text-2xl font-black text-yellow-300">
            ${earningsUsd.toFixed(2)}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            ≈ <span className="font-bold text-slate-200">{earningsEtb.toLocaleString()} ETB</span> @ 1 USD = {usdToEtbRate} ETB
          </div>
          <div className="mt-4 flex items-center space-x-1.5 text-[10px] text-emerald-400 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>MBO-Live Encrypted Wallet</span>
          </div>
        </div>

        {/* Diamonds balance */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-purple-500/20 text-white relative shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 uppercase tracking-widest">Diamonds Earned</span>
            <span className="text-lg">💎</span>
          </div>
          <div className="text-2xl font-black text-cyan-400">
            {walletBalanceDiamonds.toLocaleString()}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Convert: 100 Coins = 10 Diamonds
          </div>
        </div>

        {/* Coins Balance */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-purple-500/20 text-white relative shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 uppercase tracking-widest">Coin Balance</span>
            <span className="text-lg">🟡</span>
          </div>
          <div className="text-2xl font-black text-yellow-400">
            {walletBalanceCoins.toLocaleString()}
          </div>
          <p className="text-xs text-slate-400 mt-1">Used to purchase & send luxury streams gifts</p>
        </div>
      </div>

      {/* Main payout withdrawals section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Withdraw options form */}
        <div className="bg-slate-900 border border-purple-500/10 rounded-2xl p-5 lg:col-span-7 space-y-4">
          <h3 className="font-bold text-white text-md tracking-wide">
            Withdraw Earnings
          </h3>

          <form onSubmit={handleWithdrawClick} className="space-y-4">
            {/* National Ethiopian Withdraw Channels */}
            <div>
              <label className="block text-xs uppercase text-slate-400 font-bold mb-2 tracking-wide">
                Ethiopian Payment Channels (Local Instant)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { name: "Telebirr", logo: "📱" },
                  { name: "CBE", logo: "🏦" },
                  { name: "Awash Bank", logo: "🏛️" },
                  { name: "Abyssinia", logo: "⚜️" },
                ].map((item) => (
                  <button
                    type="button"
                    key={item.name}
                    id={`payout-local-${item.name.toLowerCase()}`}
                    onClick={() => setSelectedMethod(item.name)}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center text-xs font-bold transition-all duration-200 ${
                      selectedMethod === item.name
                        ? "bg-purple-600/20 border-yellow-500 text-yellow-400 shadow-lg shadow-purple-900/30 scale-103"
                        : "bg-slate-950/40 border-purple-500/5 text-slate-350 hover:bg-slate-800/40"
                    }`}
                  >
                    <span className="text-lg mb-1">{item.logo}</span>
                    <span className="truncate max-w-full text-[10px]">{item.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* International Payout channels */}
            <div>
              <label className="block text-xs uppercase text-slate-400 font-bold mb-2 tracking-wide">
                International Payment Channels (Swift)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { name: "PayPal", logo: "💳" },
                  { name: "Bank Transfer", logo: "💸" },
                  { name: "Mastercard", logo: "🇪🇺" },
                ].map((item) => (
                  <button
                    type="button"
                    key={item.name}
                    id={`payout-inter-${item.name.toLowerCase().replace(" ", "-")}`}
                    onClick={() => setSelectedMethod(item.name)}
                    className={`p-2.5 rounded-xl border flex items-center space-x-2 text-xs font-bold transition-all duration-200 ${
                      selectedMethod === item.name
                        ? "bg-purple-600/20 border-yellow-500 text-yellow-400 shadow-lg"
                        : "bg-slate-950/40 border-purple-500/5 text-slate-350 hover:bg-slate-800/40"
                    }`}
                  >
                    <span>{item.logo}</span>
                    <span className="text-[10px]">{item.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Withdraw balance input container */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs text-slate-400 font-bold mb-1">
                  Withdraw Amount (USD)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs text-slate-400 font-bold">$</span>
                  <input
                    id="withdraw-amount-usd-input"
                    type="number"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    className="w-full bg-slate-950 border border-purple-500/20 rounded-xl py-2 pl-7 pr-3 text-sm text-slate-100 outline-none focus:border-yellow-500 font-mono"
                    placeholder="Enter USD Amount"
                    min="1"
                  />
                </div>
                <div className="text-[10px] text-slate-500 mt-1 font-mono">
                  Min withdraw: $10.00 USD
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 font-bold mb-1">
                  Estimated Payout (ETB)
                </label>
                <div className="bg-slate-950 border border-purple-500/5 rounded-xl py-2 px-3 text-sm font-bold text-yellow-400 font-mono">
                  {selectedMethod === "PayPal" || selectedMethod === "Mastercard" || selectedMethod === "Bank Transfer"
                    ? "Received in USD"
                    : `${(parseFloat(withdrawAmount || "0") * usdToEtbRate).toLocaleString()} ETB`}
                </div>
                <div className="text-[10px] text-slate-500 mt-1 font-mono">
                  Conversion Rate: 120.00
                </div>
              </div>
            </div>

            <button
              id="confirm-withdraw-button"
              type="submit"
              disabled={isWithdrawing || !withdrawAmount || parseFloat(withdrawAmount) <= 0}
              className={`w-full py-3 rounded-xl font-black text-xs tracking-wider uppercase transition-all duration-300 ${
                isWithdrawing
                  ? "bg-slate-800 text-slate-500"
                  : "bg-purple-600 hover:bg-purple-500 text-white shadow-xl shadow-purple-900/40 cursor-pointer"
              }`}
            >
              {isWithdrawing ? "Processing Encryption..." : "Confirm Secure Withdrawal"}
            </button>
          </form>
        </div>

        {/* Deposit Quick Coins & Transactions log */}
        <div className="space-y-4 lg:col-span-5">
          {/* Quick Coin Packs (Deposit Side) */}
          <div className="bg-slate-900 border border-purple-500/10 rounded-2xl p-4">
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-3 text-purple-300 flex items-center space-x-1">
              <span>Quick Coin Store (Telebirr Pin)</span>
            </h4>
            <div className="space-y-2">
              {[
                { coins: 500, price: 100, label: "Starter Bag" },
                { coins: 2500, price: 500, label: "Medium Sack" },
                { coins: 10000, price: 2000, label: "Titanium Safe (Spotlight)" },
              ].map((pack, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950/60 p-2.5 rounded-xl flex items-center justify-between border border-purple-500/5 hover:border-yellow-500/40 transition-colors duration-150"
                >
                  <div>
                    <div className="text-xs font-extrabold text-slate-100 flex items-center space-x-1">
                      <span>🟡 {pack.coins.toLocaleString()} Coins</span>
                      <span className="text-[9px] bg-purple-500/10 text-purple-400 px-1.5 py-0.5 rounded uppercase font-black tracking-widest">
                        {pack.label}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-500 mt-1">Cost: {pack.price} ETB</div>
                  </div>
                  <button
                    id={`buy-coins-pack-${idx}`}
                    onClick={() => handleDepositClick(pack.coins, pack.price)}
                    className="px-3 py-1 bg-yellow-400 text-slate-950 font-black text-[10px] rounded hover:brightness-110 transition-transform duration-100 uppercase"
                  >
                    Buy Pack
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Records list */}
          <div className="bg-slate-900 border border-purple-500/10 rounded-2xl p-4">
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-3 text-purple-300">
              Recent Transactions
            </h4>
            <div className="space-y-2.5 max-h-[170px] overflow-y-auto pr-1">
              {transactions.map((tx) => (
                <div key={tx.id} className="p-2 bg-slate-950 rounded-xl flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`p-1.5 rounded-lg ${
                      tx.type === "deposit" || tx.type === "reward"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-red-500/15 text-red-400"
                    }`}>
                      {tx.type === "deposit" || tx.type === "reward" ? (
                        <ArrowDownLeft className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200 capitalize">
                        {tx.type.replace("_", " ")}
                      </div>
                      <div className="text-[9px] text-slate-500 font-mono">
                        {tx.date} • {tx.method}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-xs font-bold ${
                      tx.type === "deposit" || tx.type === "reward"
                        ? "text-emerald-400"
                        : "text-red-400"
                    }`}>
                      {tx.type === "deposit" || tx.type === "reward" ? "+" : "-"}
                      {tx.amount.toLocaleString()} {tx.currency}
                    </div>
                    <div className={`text-[8px] font-black uppercase ${
                      tx.status === "Completed" ? "text-emerald-500" : "text-yellow-500"
                    }`}>
                      {tx.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
