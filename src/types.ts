export interface User {
  id: string;
  username: string;
  avatar: string;
  userLevel: number;
  userXp: number;
  creatorLevel: number;
  creatorXp: number;
  coins: number;
  diamonds: number;
  earningsUsd: number;
  bonusBalance: number;
  verificationLevel: "None" | "Face" | "Agency" | "Fully Verified";
  country: string;
  agencyName: string;
  daysRemaining: number;
  friendsCount: number;
  followingCount: number;
  followersCount: number;
  visitorsToday: number;
  visitorsWeekly: number;
  visitorsMonthly: number;
}

export interface LiveRoom {
  id: string;
  hostName: string;
  hostAvatar: string;
  viewerCount: number;
  category: "Music" | "Chatting" | "Gaming" | "Education" | "Business";
  country: string;
  countryFlag: string;
  faceVerified: boolean;
  agencyVerified: boolean;
  premiumHost: boolean;
  trendingScore: number;
  title: string;
  videoUrl?: string; // fallback mock streaming
}

export interface Gift {
  id: string;
  name: string;
  cost: number; // in coins
  diamondsEarned: number;
  tier: 1 | 2 | 3 | 4;
  icon: string;
  animationType: "standard" | "premium" | "fullscreen";
}

export interface DailyTask {
  id: string;
  difficulty: "Easy" | "Medium" | "Hard";
  title: string;
  description: string;
  progress: number; // 0 to max
  maxProgress: number;
  xpReward: number;
  coinReward: number;
  completed: boolean;
  claimed: boolean;
}

export interface ActivityFeedItem {
  id: string;
  type: "follow" | "stream" | "trending";
  user: string;
  target?: string;
  details: string;
  timestamp: string;
}

export interface Transaction {
  id: string;
  type: "withdraw" | "deposit" | "gift_sent" | "gift_received" | "reward";
  amount: number;
  currency: string;
  status: "Completed" | "Pending" | "Failed";
  date: string;
  method?: string;
}
