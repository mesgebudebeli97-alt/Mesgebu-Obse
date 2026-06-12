import { LiveRoom, Gift, DailyTask, ActivityFeedItem, Transaction } from "./types";

export const xpMilestones: Record<number, number> = {
  1: 0,
  2: 100,
  3: 250,
  4: 500,
  5: 900,
  10: 4500,
  20: 20000,
  30: 55000,
  40: 120000,
  50: 250000,
  60: 500000
};

// Simple interpolation/math formula to get XP required for any level
export function getRequiredXpForLevel(level: number): number {
  if (level <= 1) return 0;
  if (xpMilestones[level] !== undefined) return xpMilestones[level];
  
  // Find lower bound and upper bound in the milestones
  const levels = Object.keys(xpMilestones).map(Number).sort((a, b) => a - b);
  let lower = 1;
  let upper = 60;
  
  for (let i = 0; i < levels.length; i++) {
    if (levels[i] <= level) lower = levels[i];
    if (levels[i] > level) {
      upper = levels[i];
      break;
    }
  }
  
  const lowerXp = xpMilestones[lower];
  const upperXp = xpMilestones[upper];
  const t = (level - lower) / (upper - lower);
  return Math.round(lowerXp + (upperXp - lowerXp) * t);
}

export function getUserTier(level: number): { name: string; badge: string; color: string; perk: string; gradient: string } {
  if (level >= 51) return { name: "Elite", badge: "🏆", color: "text-red-400 border-red-500", perk: "Special entrance effect & Premium creator access", gradient: "from-red-600 via-pink-600 to-amber-500" };
  if (level >= 41) return { name: "Diamond", badge: "💎", color: "text-cyan-400 border-cyan-500", perk: "Exclusive VIP chat bubble", gradient: "from-cyan-500 via-blue-600 to-indigo-500" };
  if (level >= 31) return { name: "Platinum", badge: "⭐", color: "text-indigo-300 border-indigo-400", perk: "Animated profile frame & priority matchmaking", gradient: "from-indigo-500 to-purple-600" };
  if (level >= 21) return { name: "Gold", badge: "👑", color: "text-yellow-400 border-yellow-500", perk: "Coin earning +20% & custom effects", gradient: "from-yellow-400 via-amber-500 to-orange-500" };
  if (level >= 11) return { name: "Silver", badge: "🥈", color: "text-slate-300 border-slate-400", perk: "Coin earning +10% & custom chat color", gradient: "from-slate-400 to-slate-200" };
  return { name: "Bronze", badge: "🥉", color: "text-amber-600 border-amber-700", perk: "Daily login bonus +5%", gradient: "from-amber-700 to-amber-500" };
}

export function getCreatorTier(level: number): { name: string; perk: string; badge: string } {
  if (level >= 51) return { name: "Verified Elite Creator", perk: "Verified Elite status & Top recommendations", badge: "🌟" };
  if (level >= 41) return { name: "Ascendant Creator", perk: "Higher revenue multiplier & 2x conversion rate", badge: "⚡" };
  if (level >= 31) return { name: "Master Creator", perk: "Priority recommendation engine access", badge: "🏅" };
  if (level >= 21) return { name: "Rising Legend", perk: "Trending boost eligibility", badge: "🚀" };
  if (level >= 11) return { name: "Featured Streamer", perk: "Featured creator list eligibility", badge: "🎥" };
  return { name: "Apprentice Creator", perk: "Basic creator status and badges", badge: "🎙️" };
}

export const initialLiveRooms: LiveRoom[] = [
  {
    id: "r1",
    hostName: "Mesgebu Debeli",
    hostAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    viewerCount: 4210,
    category: "Music",
    country: "Ethiopia",
    countryFlag: "🇪🇹",
    faceVerified: true,
    agencyVerified: true,
    premiumHost: true,
    trendingScore: 98,
    title: "Ethiopian Jazz & Cultural Beats Live! 🎷"
  },
  {
    id: "r2",
    hostName: "Sarah Amara",
    hostAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    viewerCount: 2340,
    category: "Chatting",
    country: "Ethiopia",
    countryFlag: "🇪🇹",
    faceVerified: true,
    agencyVerified: false,
    premiumHost: true,
    trendingScore: 84,
    title: "Morning coffee chat (Bunna Time ☕)"
  },
  {
    id: "r3",
    hostName: "Chinedu Okafor",
    hostAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    viewerCount: 8900,
    category: "Music",
    country: "Nigeria",
    countryFlag: "🇳🇬",
    faceVerified: true,
    agencyVerified: true,
    premiumHost: true,
    trendingScore: 99,
    title: "Afrobeats Party Mix 2026 🔥🕺"
  },
  {
    id: "r4",
    hostName: "Amina Yusuf",
    hostAvatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150",
    viewerCount: 1200,
    category: "Education",
    country: "Nigeria",
    countryFlag: "🇳🇬",
    faceVerified: false,
    agencyVerified: true,
    premiumHost: false,
    trendingScore: 65,
    title: "Learn Web3 Development step-by-step!"
  },
  {
    id: "r5",
    hostName: "Mwangi Kimani",
    hostAvatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150",
    viewerCount: 3100,
    category: "Gaming",
    country: "Kenya",
    countryFlag: "🇰🇪",
    faceVerified: true,
    agencyVerified: true,
    premiumHost: false,
    trendingScore: 88,
    title: "FIFA 2026 East Africa Championship! 🎮"
  },
  {
    id: "r6",
    hostName: "Grace Osei",
    hostAvatar: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=150",
    viewerCount: 1540,
    category: "Business",
    country: "Ghana",
    countryFlag: "🇬🇭",
    faceVerified: true,
    agencyVerified: false,
    premiumHost: true,
    trendingScore: 78,
    title: "SME scaleup ideas: E-commerce secrets"
  },
  {
    id: "r7",
    hostName: "DJ CyberGlow",
    hostAvatar: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=150",
    viewerCount: 12500,
    category: "Music",
    country: "Global",
    countryFlag: "🌍",
    faceVerified: true,
    agencyVerified: true,
    premiumHost: true,
    trendingScore: 99,
    title: "Midnight Synthwave & Electronic Fusion ⚡🎧"
  },
  {
    id: "r8",
    hostName: "Tariq Zayed",
    hostAvatar: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=150",
    viewerCount: 950,
    category: "Chatting",
    country: "Global",
    countryFlag: "🌍",
    faceVerified: false,
    agencyVerified: false,
    premiumHost: false,
    trendingScore: 50,
    title: "Let's react to live tech news!"
  }
];

export const initialGifts: Gift[] = [
  // Tier 1 (Cheap)
  { id: "g1", name: "Rose", cost: 10, diamondsEarned: 1, tier: 1, icon: "🌹", animationType: "standard" },
  { id: "g2", name: "Like", cost: 20, diamondsEarned: 2, tier: 1, icon: "💖", animationType: "standard" },
  { id: "g3", name: "Coffee", cost: 50, diamondsEarned: 5, tier: 1, icon: "☕", animationType: "standard" },
  // Tier 2 (Medium)
  { id: "g4", name: "Cake", cost: 100, diamondsEarned: 10, tier: 2, icon: "🎂", animationType: "premium" },
  { id: "g5", name: "Teddy Bear", cost: 250, diamondsEarned: 25, tier: 2, icon: "🧸", animationType: "premium" },
  { id: "g6", name: "Heart Box", cost: 500, diamondsEarned: 50, tier: 2, icon: "🎁", animationType: "premium" },
  // Tier 3 (Expensive)
  { id: "g7", name: "Sports Car", cost: 1000, diamondsEarned: 100, tier: 3, icon: "🏎️", animationType: "fullscreen" },
  { id: "g8", name: "Yacht", cost: 2500, diamondsEarned: 250, tier: 3, icon: "🚢", animationType: "fullscreen" },
  { id: "g9", name: "Jet Plane", cost: 5000, diamondsEarned: 500, tier: 3, icon: "✈️", animationType: "fullscreen" },
  // Tier 4 (Premium Godly)
  { id: "g10", name: "Royal Castle", cost: 10000, diamondsEarned: 1000, tier: 4, icon: "🏰", animationType: "fullscreen" },
  { id: "g11", name: "Golden Dragon", cost: 25000, diamondsEarned: 2500, tier: 4, icon: "🐉", animationType: "fullscreen" },
  { id: "g12", name: "Galaxy Universe", cost: 50000, diamondsEarned: 5000, tier: 4, icon: "🌌", animationType: "fullscreen" }
];

export const initialDailyTasks: DailyTask[] = [
  {
    id: "t1",
    difficulty: "Easy",
    title: "Watch streams for 30 minutes",
    description: "Hang around and enjoy some live content.",
    progress: 10,
    maxProgress: 30,
    xpReward: 50,
    coinReward: 50,
    completed: false,
    claimed: false
  },
  {
    id: "t2",
    difficulty: "Easy",
    title: "Send 10 chat messages",
    description: "Support any creator with positive conversations.",
    progress: 3,
    maxProgress: 10,
    xpReward: 50,
    coinReward: 50,
    completed: false,
    claimed: false
  },
  {
    id: "t3",
    difficulty: "Medium",
    title: "Send 3 Gifts to support stars",
    description: "Spark premium gift combos on live streams.",
    progress: 1,
    maxProgress: 3,
    xpReward: 100,
    coinReward: 100,
    completed: false,
    claimed: false
  },
  {
    id: "t4",
    difficulty: "Medium",
    title: "Follow 2 new creators",
    description: "Expand your live connections in the community.",
    progress: 0,
    maxProgress: 2,
    xpReward: 100,
    coinReward: 100,
    completed: false,
    claimed: false
  },
  {
    id: "t5",
    difficulty: "Hard",
    title: "Watch 2 hours of streams",
    description: "Dedicate time to the platform activities.",
    progress: 45,
    maxProgress: 120,
    xpReward: 250,
    coinReward: 300,
    completed: false,
    claimed: false
  },
  {
    id: "t6",
    difficulty: "Hard",
    title: "Share 5 streams to social hub",
    description: "Promote viral streams to Telegram, WhatsApp, etc.",
    progress: 0,
    maxProgress: 5,
    xpReward: 250,
    coinReward: 300,
    completed: false,
    claimed: false
  }
];

export const initialActivityFeed: ActivityFeedItem[] = [
  { id: "a1", type: "follow", user: "John Carter", target: "Sarah Amara", details: "started following", timestamp: "5 mins ago" },
  { id: "a2", type: "stream", user: "Chinedu Okafor", details: "went live featuring Afrobeats Beatmaking!", timestamp: "12 mins ago" },
  { id: "a3", type: "trending", user: "MBO Live Community", details: "#MBOlive hashtag is trending with 450K posts", timestamp: "25 mins ago" },
  { id: "a4", type: "follow", user: "Almaz Kebede", target: "Mesgebu Debeli", details: "started following", timestamp: "1 hour ago" },
];

export const initialTransactions: Transaction[] = [
  { id: "tx1", type: "deposit", amount: 12000, currency: "ETB", status: "Completed", date: "2026-06-10", method: "Telebirr" },
  { id: "tx2", type: "withdraw", amount: 2500, currency: "ETB", status: "Completed", date: "2026-06-08", method: "CBE Bank" },
  { id: "tx3", type: "reward", amount: 50, currency: "Coins", status: "Completed", date: "2026-06-11", method: "Daily Mission Easy" },
];
