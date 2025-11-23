export interface ScreenTimeData {
  app: string;
  time: number; // minutes
  icon: string;
}

export interface GoalData {
  date: string;
  goal: number;
  actual: number;
}

export interface MotivationalContent {
  quote: string;
  author: string;
  book: {
    title: string;
    author: string;
    quote: string;
  };
  article: {
    title: string;
    preview: string;
  };
  tip: string;
}

export interface ChatMessage {
  id: string;
  avatar: string;
  message: string;
  timestamp: Date;
}

export const mockScreenTimeData: ScreenTimeData[] = [
  { app: "TikTok", time: 145, icon: "🎵" },
  { app: "Instagram", time: 89, icon: "📷" },
  { app: "YouTube", time: 67, icon: "📺" },
];

export const mockGoalData: GoalData[] = [
  { date: "Mon", goal: 120, actual: 145 },
  { date: "Tue", goal: 120, actual: 98 },
  { date: "Wed", goal: 120, actual: 134 },
  { date: "Thu", goal: 120, actual: 87 },
  { date: "Fri", goal: 120, actual: 156 },
  { date: "Sat", goal: 120, actual: 112 },
  { date: "Sun", goal: 120, actual: 89 },
];

export const mockMotivationalContent: MotivationalContent = {
  quote: "The present moment is the only time over which we have dominion.",
  author: "Thích Nhất Hạnh",
  book: {
    title: "Digital Minimalism",
    author: "Cal Newport",
    quote:
      "A philosophy of technology use in which you focus your online time on a small number of carefully selected activities.",
  },
  article: {
    title: "The Science Behind Mindful Technology Use",
    preview:
      "Recent studies show that intentional digital habits can improve focus and reduce anxiety...",
  },
  tip: "Try journaling for 5 mins before bed to reflect on your day.",
};

export const mockChatMessages: ChatMessage[] = [
  {
    id: "1",
    avatar: "🌱",
    message: "Day 3 without social media - feeling more present!",
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
  },
  {
    id: "2",
    avatar: "🧘‍♀️",
    message: "Anyone else finding it easier to read before bed?",
    timestamp: new Date(Date.now() - 1000 * 60 * 45),
  },
  {
    id: "3",
    avatar: "🌊",
    message: "Small wins count. Even reducing by 10 minutes helps.",
    timestamp: new Date(Date.now() - 1000 * 60 * 90),
  },
];

export const getAvatarForScreenTime = (totalMinutes: number): string => {
  if (totalMinutes > 180) return "👻"; // ghost-like for high usage
  if (totalMinutes > 120) return "⚪"; // outline for moderate
  return "🌟"; // colorful/animated for low usage
};

export const getBadges = (streak: number): string[] => {
  const badges = [];
  if (streak >= 1) badges.push("1 Day Free");
  if (streak >= 7) badges.push("7 Day Warrior");
  if (streak >= 14) badges.push("2 Week Champion");
  if (streak >= 30) badges.push("Monthly Master");
  return badges;
};
