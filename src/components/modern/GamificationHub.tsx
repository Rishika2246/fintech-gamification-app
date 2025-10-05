import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  Crown, 
  Zap, 
  Trophy, 
  Target, 
  Sword, 
  Shield, 
  Star,
  Coins,
  Gift,
  Users,
  TrendingUp,
  Award,
  Flame,
  Gem,
  Castle,
  Map,
  Calendar,
  ChevronRight,
  Play,
  Lock,
  CheckCircle,
  Clock,
  Mountain,
  Trees,
  Building,
  Ship,
  Hammer,
  Sun,
  Moon,
  User,
  MessageCircle,
  Sparkles,
  Activity,
  DollarSign,
  Brain,
  ShieldCheck,
  Banknote,
  PiggyBank,
  TrendingDown,
  FileText,
  CreditCard,
  Wallet
} from 'lucide-react';

const mockPlayerData = {
  level: 12,
  xp: 2850,
  xpToNext: 650,
  totalXp: 15750,
  coins: 1250,
  gems: 45,
  rank: 156,
  title: 'Budget Knight',
  streak: 28,
  kingdomLevel: 8,
  kingdomName: 'Crimson Keep',
  avatar: '⚔️',
  character: {
    class: 'Wealth Guardian',
    health: 95,
    mana: 78,
    strength: 85,
    wisdom: 92
  },
  monthlyStats: {
    saved: 8500,
    budget: 12000,
    transactions: 45,
    savingsGoal: 10000
  }
};

const mockQuests = [
  {
    id: 1,
    title: 'The Saving Crusade',
    description: 'Save ₹500 this week to strengthen your kingdom\'s treasury',
    progress: 350,
    target: 500,
    xpReward: 200,
    coinReward: 50,
    type: 'weekly',
    difficulty: 'medium',
    timeLeft: '3 days',
    category: 'saving',
    questGiver: 'Royal Treasurer',
    questType: 'treasury'
  },
  {
    id: 2,
    title: 'Dining Dragon Slayer',
    description: 'Cut dining expenses by 20% this month to defeat the Gluttony Dragon',
    progress: 15,
    target: 20,
    xpReward: 300,
    coinReward: 75,
    type: 'monthly',
    difficulty: 'hard',
    timeLeft: '12 days',
    category: 'budgeting',
    questGiver: 'Court Mage',
    questType: 'dragon'
  },
  {
    id: 3,
    title: 'Chronicle of Transactions',
    description: 'Complete 7-day logging streak to master the Art of Financial Records',
    progress: 5,
    target: 7,
    xpReward: 150,
    coinReward: 30,
    type: 'daily',
    difficulty: 'easy',
    timeLeft: '2 days',
    category: 'logging',
    questGiver: 'Royal Scribe',
    questType: 'scroll'
  },
  {
    id: 4,
    title: 'Budget Balance Mastery',
    description: 'Stay within your monthly budget to earn the title of Budget Master',
    progress: 9200,
    target: 12000,
    xpReward: 400,
    coinReward: 120,
    type: 'monthly',
    difficulty: 'expert',
    timeLeft: '18 days',
    category: 'budgeting',
    questGiver: 'Kingdom Chancellor',
    questType: 'crown'
  },
  {
    id: 5,
    title: 'The Great Receipt Hunt',
    description: 'Scan 10 receipts to unlock the Merchant\'s Archive',
    progress: 10,
    target: 10,
    xpReward: 100,
    coinReward: 25,
    type: 'completed',
    difficulty: 'easy',
    timeLeft: 'Complete!',
    category: 'scanning',
    questGiver: 'Master Merchant',
    questType: 'scroll'
  }
];

const mockAchievements = [
  {
    id: 1,
    title: 'First Steps',
    description: 'Log your first transaction in the Royal Ledger',
    icon: '🏃‍♂️',
    earned: true,
    rarity: 'common',
    xpReward: 50,
    earnedDate: '2024-12-15',
    category: 'milestone'
  },
  {
    id: 2,
    title: 'Budget Boss',
    description: 'Stay within budget for an entire month like a true ruler',
    icon: '👑',
    earned: true,
    rarity: 'rare',
    xpReward: 300,
    earnedDate: '2024-12-28',
    category: 'budgeting'
  },
  {
    id: 3,
    title: 'Smart Saver',
    description: 'Save ₹5,000 in a single month through wise financial decisions',
    icon: '🧠',
    earned: true,
    rarity: 'uncommon',
    xpReward: 200,
    earnedDate: '2025-01-05',
    category: 'saving'
  },
  {
    id: 4,
    title: 'Debt Slayer',
    description: 'Eliminate all debt and become financially free',
    icon: '⚔️',
    earned: true,
    rarity: 'epic',
    xpReward: 500,
    earnedDate: '2025-01-15',
    category: 'debt'
  },
  {
    id: 5,
    title: 'Transaction Master',
    description: 'Log 100 transactions with perfect accuracy',
    icon: '📜',
    earned: true,
    rarity: 'rare',
    xpReward: 250,
    earnedDate: '2025-01-20',
    category: 'logging'
  },
  {
    id: 6,
    title: 'Investment Knight',
    description: 'Make your first investment to join the Knights of Growth',
    icon: '🛡️',
    earned: false,
    rarity: 'epic',
    xpReward: 400,
    progress: 25,
    category: 'investing'
  },
  {
    id: 7,
    title: 'Savings Dragon',
    description: 'Accumulate ₹50,000 in savings to become a legendary dragon',
    icon: '🐉',
    earned: false,
    rarity: 'legendary',
    xpReward: 1000,
    progress: 68,
    category: 'saving'
  },
  {
    id: 8,
    title: 'Flame Keeper',
    description: 'Maintain a 100-day streak of daily financial logging',
    icon: '🔥',
    earned: false,
    rarity: 'mythic',
    xpReward: 2000,
    progress: 28,
    category: 'streak'
  }
];

const mockLeaderboard = [
  { 
    rank: 1, 
    name: 'Sir Marcus the Wise', 
    level: 28, 
    xp: 45280, 
    avatar: '🧙‍♂️', 
    title: 'Grandmaster Saver',
    monthlySavings: 25000,
    streak: 145
  },
  { 
    rank: 2, 
    name: 'Lady Sarah the Prudent', 
    level: 25, 
    xp: 38150, 
    avatar: '👸', 
    title: 'Budget Empress',
    monthlySavings: 22500,
    streak: 132
  },
  { 
    rank: 3, 
    name: 'Knight Viktor the Frugal', 
    level: 23, 
    xp: 32920, 
    avatar: '⚔️', 
    title: 'Debt Slayer',
    monthlySavings: 18750,
    streak: 98
  },
  { 
    rank: 4, 
    name: 'Mage Elena the Calculating', 
    level: 21, 
    xp: 28670, 
    avatar: '🔮', 
    title: 'Investment Sage',
    monthlySavings: 16200,
    streak: 87
  },
  { 
    rank: 5, 
    name: 'Ranger Diego the Tracker', 
    level: 19, 
    xp: 24440, 
    avatar: '🏹', 
    title: 'Transaction Master',
    monthlySavings: 14800,
    streak: 76
  },
  { 
    rank: 156, 
    name: 'You', 
    level: 12, 
    xp: 15750, 
    avatar: '⚔️', 
    isPlayer: true, 
    title: 'Budget Knight',
    monthlySavings: 8500,
    streak: 28
  }
];

const kingdomBuildings = [
  {
    id: 1,
    name: 'Royal Treasury',
    level: 5,
    description: 'The heart of your kingdom where gold accumulates',
    maxLevel: 20,
    upgradeCost: 150,
    benefit: '+25% coin rewards from all activities',
    icon: '🏛️',
    category: 'treasury',
    unlocked: true,
    production: '+50 coins/day',
    specialBonus: 'Saving quests give extra rewards'
  },
  {
    id: 2,
    name: 'Sage\'s Tower',
    level: 3,
    description: 'Where the wise study the ancient arts of budgeting',
    maxLevel: 15,
    upgradeCost: 200,
    benefit: '+20% XP from budgeting activities',
    icon: '🗼',
    category: 'wisdom',
    unlocked: true,
    production: '+15 XP/day',
    specialBonus: 'Unlocks advanced budget strategies'
  },
  {
    id: 3,
    name: 'Merchant\'s Hall',
    level: 4,
    description: 'Trading post for all commerce and transaction tracking',
    maxLevel: 12,
    upgradeCost: 180,
    benefit: 'Enhanced transaction categorization',
    icon: '🏪',
    category: 'commerce',
    unlocked: true,
    production: '+10 coins/transaction',
    specialBonus: 'Receipt scanning gives bonus XP'
  },
  {
    id: 4,
    name: 'Dragon\'s Vault',
    level: 2,
    description: 'Ultimate security for your growing wealth',
    maxLevel: 10,
    upgradeCost: 300,
    benefit: '+50% security for emergency funds',
    icon: '🐉',
    category: 'security',
    unlocked: true,
    production: 'Security boost',
    specialBonus: 'Protects against overspending penalties'
  },
  {
    id: 5,
    name: 'Knights\' Barracks',
    level: 1,
    description: 'Train financial warriors to battle debt dragons',
    maxLevel: 8,
    upgradeCost: 250,
    benefit: '+30% effectiveness against debt',
    icon: '⚔️',
    category: 'military',
    unlocked: false,
    production: 'Debt reduction boost',
    specialBonus: 'Unlocks debt slaying quests'
  },
  {
    id: 6,
    name: 'Crystal Orb',
    level: 0,
    description: 'Mystical device for predicting market trends',
    maxLevel: 5,
    upgradeCost: 500,
    benefit: 'Investment prediction accuracy +40%',
    icon: '🔮',
    category: 'mystical',
    unlocked: false,
    production: 'Market insights',
    specialBonus: 'Access to legendary investment quests'
  }
];

// Floating coin animation
const FloatingCoins = () => {
  const coins = Array.from({ length: 15 }, (_, i) => i);
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {coins.map((coin) => (
        <motion.div
          key={coin}
          className="absolute text-2xl"
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 50,
            opacity: 0,
            rotate: 0
          }}
          animate={{
            y: -50,
            opacity: [0, 1, 1, 0],
            rotate: 360,
            scale: [0.5, 1, 0.8, 0.3]
          }}
          transition={{
            duration: Math.random() * 8 + 12,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: "linear"
          }}
        >
          💰
        </motion.div>
      ))}
    </div>
  );
};

// Kingdom skyline with animated buildings
const KingdomSkyline = () => {
  const buildings = [
    { icon: '🏰', height: 80, delay: 0 },
    { icon: '🗼', height: 60, delay: 0.2 },
    { icon: '🏛️', height: 50, delay: 0.4 },
    { icon: '🏪', height: 40, delay: 0.6 },
    { icon: '⚔️', height: 45, delay: 0.8 },
    { icon: '🐉', height: 70, delay: 1.0 },
    { icon: '🔮', height: 35, delay: 1.2 }
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 h-32 flex items-end justify-center space-x-4">
      {buildings.map((building, index) => (
        <motion.div
          key={index}
          className="relative flex flex-col items-center"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ 
            duration: 1.2,
            delay: building.delay,
            ease: "easeOut"
          }}
        >
          <motion.div
            className="text-4xl mb-2"
            animate={{ 
              y: [0, -5, 0],
              rotate: [0, 2, -2, 0]
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {building.icon}
          </motion.div>
          <div 
            className="bg-gradient-to-t from-red-900/60 to-red-800/40 border border-red-700/50"
            style={{ 
              height: `${building.height}%`,
              width: '60px'
            }}
          />
        </motion.div>
      ))}
    </div>
  );
};

export function GamificationHub() {
  const [activeTab, setActiveTab] = useState('kingdom');
  const [questFilter, setQuestFilter] = useState('all');
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [kingdomView, setKingdomView] = useState('overview');
  
  const [currentXp, setCurrentXp] = useState(mockPlayerData.xp);
  const [streakFlames, setStreakFlames] = useState(mockPlayerData.streak);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentXp(prev => {
        const newXp = prev + Math.random() * 8;
        return Math.min(newXp, mockPlayerData.xpToNext + mockPlayerData.xp);
      });
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  const filteredQuests = mockQuests.filter(quest => {
    if (questFilter === 'all') return true;
    if (questFilter === 'active') return quest.type !== 'completed';
    if (questFilter === 'completed') return quest.type === 'completed';
    return quest.type === questFilter;
  });

  const earnedAchievements = mockAchievements.filter(a => a.earned).length;
  const totalAchievements = mockAchievements.length;

  const getQuestIcon = (questType) => {
    const icons = {
      treasury: '💰',
      dragon: '🐉',
      scroll: '📜',
      crown: '👑'
    };
    return icons[questType] || '⚔️';
  };

  const getRarityColor = (rarity) => {
    const colors = {
      common: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
      uncommon: 'bg-green-500/20 text-green-400 border-green-500/30',
      rare: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      epic: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      legendary: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      mythic: 'bg-red-500/20 text-red-400 border-red-500/30'
    };
    return colors[rarity] || colors.common;
  };

  return (
    <div className="h-full overflow-auto bg-gradient-to-br from-black via-red-950/30 to-black relative">
      <FloatingCoins />
      
      {/* Header with Kingdom Scene */}
      <motion.div
        className="relative bg-gradient-to-r from-red-950/50 via-black/70 to-red-950/50 backdrop-blur-xl border-b border-red-800/50 overflow-hidden"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Background Kingdom Scene */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-red-900/20 via-transparent to-black/60" />
          <KingdomSkyline />
        </div>
        
        <div className="relative z-10 p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <motion.h1
                className="text-5xl font-bold bg-gradient-to-r from-red-400 via-red-300 to-red-500 bg-clip-text text-transparent"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                🏰 {mockPlayerData.kingdomName}
              </motion.h1>
              <motion.div
                className="flex items-center space-x-6 text-red-200 mt-3 text-lg"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                <span className="flex items-center space-x-2">
                  <span className="text-2xl">{mockPlayerData.avatar}</span>
                  <span>{mockPlayerData.character.class}</span>
                </span>
                <span>•</span>
                <span>{mockPlayerData.title}</span>
                <span>•</span>
                <span>Kingdom Level {mockPlayerData.kingdomLevel}</span>
              </motion.div>
              <motion.div
                className="flex items-center space-x-8 mt-4"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <span className="flex items-center space-x-2 text-green-400">
                  <PiggyBank className="w-5 h-5" />
                  <span>₹{mockPlayerData.monthlyStats.saved.toLocaleString()} saved this month</span>
                </span>
                <span className="flex items-center space-x-2 text-blue-400">
                  <FileText className="w-5 h-5" />
                  <span>{mockPlayerData.monthlyStats.transactions} transactions logged</span>
                </span>
              </motion.div>
            </div>
            
            <motion.div
              className="flex flex-col space-y-4"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <div className="flex space-x-3">
                <Badge className="bg-yellow-600/20 text-yellow-300 border-yellow-600/30 px-4 py-2 text-base">
                  <Coins className="w-5 h-5 mr-2" />
                  {mockPlayerData.coins} coins
                </Badge>
                <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 px-4 py-2 text-base">
                  <Gem className="w-5 h-5 mr-2" />
                  {mockPlayerData.gems} gems
                </Badge>
              </div>
              <div className="flex space-x-3">
                <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/30 px-4 py-2 text-base">
                  <Flame className="w-5 h-5 mr-2" />
                  {streakFlames} day streak
                </Badge>
                <Badge className="bg-red-500/20 text-red-300 border-red-500/30 px-4 py-2 text-base">
                  <Trophy className="w-5 h-5 mr-2" />
                  Rank #{mockPlayerData.rank}
                </Badge>
              </div>
            </motion.div>
          </div>

          {/* Character Stats */}
          <motion.div
            className="bg-black/60 rounded-2xl p-8 border border-red-800/40 backdrop-blur-sm mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-6">
                <motion.div 
                  className="w-20 h-20 bg-gradient-to-r from-red-600 to-red-500 rounded-full flex items-center justify-center shadow-xl text-3xl"
                  animate={{ 
                    boxShadow: [
                      '0 0 20px rgba(239, 68, 68, 0.3)',
                      '0 0 40px rgba(239, 68, 68, 0.6)',
                      '0 0 20px rgba(239, 68, 68, 0.3)'
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {mockPlayerData.avatar}
                </motion.div>
                <div>
                  <h3 className="text-2xl font-bold text-red-100">Level {mockPlayerData.level} {mockPlayerData.character.class}</h3>
                  <p className="text-red-300 text-lg">{mockPlayerData.title}</p>
                  <div className="flex items-center space-x-4 mt-2 text-sm">
                    <span className="flex items-center space-x-1 text-red-400">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Health: {mockPlayerData.character.health}%</span>
                    </span>
                    <span className="flex items-center space-x-1 text-blue-400">
                      <Sparkles className="w-4 h-4" />
                      <span>Mana: {mockPlayerData.character.mana}%</span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-red-300 text-lg">Experience Points</p>
                <p className="text-2xl font-bold text-red-100">
                  {Math.floor(currentXp)} / {mockPlayerData.xpToNext + mockPlayerData.xp}
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <Progress 
                value={(currentXp / (mockPlayerData.xpToNext + mockPlayerData.xp)) * 100} 
                className="h-5 bg-red-950/50"
              />
              <div className="flex justify-between items-center">
                <p className="text-red-300">
                  {Math.floor(mockPlayerData.xpToNext + mockPlayerData.xp - currentXp)} XP to Level {mockPlayerData.level + 1}
                </p>
                <div className="flex items-center space-x-4">
                  <span className="flex items-center space-x-1 text-yellow-400">
                    <Sword className="w-4 h-4" />
                    <span>STR: {mockPlayerData.character.strength}</span>
                  </span>
                  <span className="flex items-center space-x-1 text-purple-400">
                    <Brain className="w-4 h-4" />
                    <span>WIS: {mockPlayerData.character.wisdom}</span>
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Monthly Progress */}
          <motion.div
            className="bg-gradient-to-r from-red-900/30 to-black/30 rounded-xl p-6 border border-red-700/40"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <motion.span 
                  className="text-3xl"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  📊
                </motion.span>
                <div>
                  <h4 className="text-xl font-bold text-red-200">Monthly Quest Progress</h4>
                  <p className="text-red-400">
                    Saved: ₹{mockPlayerData.monthlyStats.saved.toLocaleString()} / ₹{mockPlayerData.monthlyStats.savingsGoal.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <Progress 
                  value={(mockPlayerData.monthlyStats.saved / mockPlayerData.monthlyStats.savingsGoal) * 100} 
                  className="h-3 bg-red-950/50 w-48 mb-2" 
                />
                <p className="text-green-400">
                  {Math.round((mockPlayerData.monthlyStats.saved / mockPlayerData.monthlyStats.savingsGoal) * 100)}% of monthly goal
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div className="p-8">
        {/* Tabs Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 bg-black/60 border border-red-800/50 backdrop-blur-sm">
            <TabsTrigger value="kingdom" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-600 data-[state=active]:to-red-500 data-[state=active]:text-white">
              <Castle className="w-5 h-5 mr-2" />
              Kingdom
            </TabsTrigger>
            <TabsTrigger value="quests" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-600 data-[state=active]:to-red-500 data-[state=active]:text-white">
              <Target className="w-5 h-5 mr-2" />
              Quests
            </TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-600 data-[state=active]:to-red-500 data-[state=active]:text-white">
              <Award className="w-5 h-5 mr-2" />
              Achievements & Badges
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-600 data-[state=active]:to-red-500 data-[state=active]:text-white">
              <Trophy className="w-5 h-5 mr-2" />
              Leaderboard
            </TabsTrigger>
          </TabsList>

          <TabsContent value="kingdom" className="space-y-8">
            {/* Kingdom Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <motion.div whileHover={{ scale: 1.05 }}>
                <Card className="p-8 bg-red-950/20 border border-red-800/40 backdrop-blur-xl text-center">
                  <Award className="w-12 h-12 text-red-400 mx-auto mb-4" />
                  <p className="text-4xl font-bold text-red-100">{earnedAchievements}/{totalAchievements}</p>
                  <p className="text-red-300 text-lg">Badges Earned</p>
                </Card>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }}>
                <Card className="p-8 bg-red-950/20 border border-red-800/40 backdrop-blur-xl text-center">
                  <Target className="w-12 h-12 text-red-400 mx-auto mb-4" />
                  <p className="text-4xl font-bold text-red-100">{mockQuests.filter(q => q.type === 'completed').length}</p>
                  <p className="text-red-300 text-lg">Quests Complete</p>
                </Card>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }}>
                <Card className="p-8 bg-red-950/20 border border-red-800/40 backdrop-blur-xl text-center">
                  <Flame className="w-12 h-12 text-orange-400 mx-auto mb-4" />
                  <p className="text-4xl font-bold text-red-100">{streakFlames}</p>
                  <p className="text-red-300 text-lg">Day Streak</p>
                </Card>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }}>
                <Card className="p-8 bg-red-950/20 border border-red-800/40 backdrop-blur-xl text-center">
                  <Crown className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                  <p className="text-4xl font-bold text-red-100">#{mockPlayerData.rank}</p>
                  <p className="text-red-300 text-lg">Global Rank</p>
                </Card>
              </motion.div>
            </div>

            {/* Kingdom Buildings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {kingdomBuildings.map((building, index) => (
                <motion.div
                  key={building.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                >
                  <Card className={`p-8 border backdrop-blur-xl transition-all duration-500 ${
                    building.unlocked
                      ? 'bg-gradient-to-br from-red-950/30 to-black/40 border-red-700/50 hover:from-red-950/50 hover:to-red-900/30'
                      : 'bg-gray-900/30 border-gray-700/50 grayscale'
                  }`}>
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center space-x-6">
                        <motion.div 
                          className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl shadow-xl ${
                            building.unlocked
                              ? 'bg-gradient-to-r from-red-600 to-red-500'
                              : 'bg-gray-600'
                          }`}
                          animate={building.unlocked ? {
                            boxShadow: [
                              '0 0 20px rgba(239, 68, 68, 0.3)',
                              '0 0 40px rgba(239, 68, 68, 0.6)',
                              '0 0 20px rgba(239, 68, 68, 0.3)'
                            ]
                          } : {}}
                          transition={{ duration: 3, repeat: Infinity }}
                        >
                          {building.unlocked ? building.icon : '🔒'}
                        </motion.div>
                        <div>
                          <h4 className="text-2xl font-bold text-red-100">{building.name}</h4>
                          <p className="text-red-300 mb-3">{building.description}</p>
                          <div className="text-sm text-red-400">
                            <p>{building.production}</p>
                          </div>
                        </div>
                      </div>
                      <Badge className={`text-lg px-4 py-2 ${
                        building.unlocked
                          ? 'bg-red-500/20 text-red-300 border-red-500/30'
                          : 'bg-gray-500/20 text-gray-400 border-gray-500/30'
                      }`}>
                        Level {building.level}
                      </Badge>
                    </div>
                    
                    {building.unlocked ? (
                      <div className="space-y-6">
                        <div className="flex justify-between text-red-300">
                          <span>Building Progress</span>
                          <span>{building.level} / {building.maxLevel}</span>
                        </div>
                        <Progress value={(building.level / building.maxLevel) * 100} className="h-4 bg-red-950/50" />
                        
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-red-400">Benefit:</span>
                            <span className="text-green-400">{building.benefit}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-red-400">Special:</span>
                            <span className="text-purple-400">{building.specialBonus}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between pt-6 border-t border-red-800/30">
                          <div>
                            <p className="text-red-400 mb-2">Upgrade Cost:</p>
                            <span className="text-red-300 text-lg flex items-center space-x-1">
                              <Coins className="w-4 h-4" />
                              <span>{building.upgradeCost} coins</span>
                            </span>
                          </div>
                          <Button 
                            size="lg" 
                            className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white"
                            disabled={building.level >= building.maxLevel}
                          >
                            <Hammer className="w-5 h-5 mr-2" />
                            {building.level >= building.maxLevel ? 'Max Level' : 'Upgrade'}
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Lock className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                        <p className="text-gray-400 text-lg">Complete more quests to unlock</p>
                      </div>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="quests" className="space-y-8">
            {/* Quest Filters */}
            <div className="flex space-x-3">
              {['all', 'daily', 'weekly', 'monthly', 'completed'].map((filter) => (
                <Button
                  key={filter}
                  size="lg"
                  variant={questFilter === filter ? "default" : "outline"}
                  onClick={() => setQuestFilter(filter)}
                  className={questFilter === filter ? 
                    "bg-gradient-to-r from-red-600 to-red-500 text-white" : 
                    "border-red-700 text-red-300 hover:bg-red-950/30"
                  }
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </Button>
              ))}
            </div>

            {/* Quests List */}
            <div className="space-y-8">
              {filteredQuests.map((quest, index) => {
                const progress = quest.target ? (quest.progress / quest.target) * 100 : 0;
                const isCompleted = quest.type === 'completed';
                
                return (
                  <motion.div
                    key={quest.id}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.15, duration: 0.6 }}
                    whileHover={{ scale: 1.01, y: -5 }}
                  >
                    <Card className={`p-10 border backdrop-blur-xl transition-all duration-500 ${
                      isCompleted 
                        ? 'bg-emerald-950/30 border-emerald-500/40 hover:bg-emerald-950/50' 
                        : 'bg-red-950/20 border-red-800/40 hover:bg-red-950/40'
                    }`}>
                      <div className="flex items-start justify-between mb-8">
                        <div className="flex items-start space-x-6">
                          <motion.div
                            className="w-16 h-16 bg-gradient-to-r from-red-600 to-red-500 rounded-full flex items-center justify-center text-3xl shadow-xl"
                            animate={{
                              scale: [1, 1.1, 1],
                              rotate: [0, 5, -5, 0]
                            }}
                            transition={{ duration: 4, repeat: Infinity }}
                          >
                            {getQuestIcon(quest.questType)}
                          </motion.div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-4 mb-4">
                              <h4 className="text-2xl font-bold text-red-100">{quest.title}</h4>
                              <Badge className={`text-lg px-3 py-1 ${
                                quest.difficulty === 'easy' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                                quest.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                                quest.difficulty === 'hard' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                                'bg-purple-500/20 text-purple-400 border-purple-500/30'
                              }`}>
                                {quest.difficulty}
                              </Badge>
                              <Badge className={`text-lg px-3 py-1 ${
                                quest.type === 'daily' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                                quest.type === 'weekly' ? 'bg-orange-500/20 text-orange-400 border-orange-500/30' :
                                quest.type === 'monthly' ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' :
                                'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                              }`}>
                                {quest.type}
                              </Badge>
                            </div>
                            <p className="text-red-300 text-xl mb-6">{quest.description}</p>
                            
                            <div className="mb-6 p-4 bg-red-900/20 rounded-xl border border-red-600/30">
                              <p className="text-red-400 font-medium mb-1">
                                📜 Quest Giver: {quest.questGiver}
                              </p>
                            </div>
                            
                            {!isCompleted && (
                              <div className="space-y-4">
                                <div className="flex justify-between">
                                  <span className="text-red-300 text-lg">
                                    Progress: {quest.progress.toLocaleString()} / {quest.target.toLocaleString()}
                                  </span>
                                  <span className="text-red-400 flex items-center space-x-2">
                                    <Clock className="w-5 h-5" />
                                    <span>{quest.timeLeft}</span>
                                  </span>
                                </div>
                                <Progress value={progress} className="h-4 bg-red-950/50" />
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="space-y-4 mb-6">
                            <div className="flex items-center space-x-3 text-yellow-400">
                              <Zap className="w-6 h-6" />
                              <span className="text-xl font-bold">{quest.xpReward} XP</span>
                            </div>
                            <div className="flex items-center space-x-3 text-yellow-400">
                              <Coins className="w-6 h-6" />
                              <span className="text-xl font-bold">{quest.coinReward} Coins</span>
                            </div>
                          </div>
                          
                          {isCompleted ? (
                            <Button 
                              size="lg" 
                              className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3"
                              disabled
                            >
                              <CheckCircle className="w-5 h-5 mr-2" />
                              Complete
                            </Button>
                          ) : progress >= 100 ? (
                            <Button 
                              size="lg" 
                              className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black font-bold px-8 py-3"
                            >
                              <Gift className="w-5 h-5 mr-2" />
                              Claim Rewards
                            </Button>
                          ) : (
                            <Button 
                              size="lg" 
                              variant="outline"
                              className="border-red-600 text-red-300 hover:bg-red-950/30 px-8 py-3"
                            >
                              <Play className="w-5 h-5 mr-2" />
                              Start Quest
                            </Button>
                          )}
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-8">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-red-100 mb-4">Badge Collection</h3>
              <p className="text-red-300">Earn badges by completing financial challenges and milestones!</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mockAchievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                >
                  <Card className={`p-8 border backdrop-blur-xl transition-all duration-500 ${
                    achievement.earned
                      ? `bg-gradient-to-br from-red-950/40 to-black/30 ${getRarityColor(achievement.rarity).replace('bg-', 'border-').replace('/20', '/50')}`
                      : 'bg-gray-900/30 border-gray-700/50 grayscale'
                  }`}>
                    <div className="text-center">
                      <motion.div 
                        className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-red-600 to-red-500 rounded-full flex items-center justify-center text-4xl shadow-xl"
                        animate={achievement.earned ? {
                          boxShadow: [
                            '0 0 20px rgba(239, 68, 68, 0.3)',
                            '0 0 40px rgba(239, 68, 68, 0.6)',
                            '0 0 20px rgba(239, 68, 68, 0.3)'
                          ],
                          scale: [1, 1.1, 1]
                        } : {}}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        {achievement.earned ? achievement.icon : '🔒'}
                      </motion.div>
                      <h4 className="text-xl font-bold text-red-100 mb-4">{achievement.title}</h4>
                      <p className="text-red-300 mb-6 text-lg">{achievement.description}</p>
                      
                      <Badge className={`mb-6 text-lg px-4 py-2 ${getRarityColor(achievement.rarity)}`}>
                        {achievement.rarity.toUpperCase()}
                      </Badge>
                      
                      <div className="flex items-center justify-center space-x-3 text-yellow-400 mb-6">
                        <Zap className="w-6 h-6" />
                        <span className="text-xl font-bold">{achievement.xpReward} XP</span>
                      </div>
                      
                      {!achievement.earned && achievement.progress && (
                        <div className="space-y-3">
                          <Progress value={achievement.progress} className="h-4 bg-red-950/50" />
                          <p className="text-red-400">{achievement.progress}% complete</p>
                        </div>
                      )}
                      
                      {achievement.earned && (
                        <p className="text-red-400">
                          Earned: {achievement.earnedDate}
                        </p>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="leaderboard" className="space-y-8">
            <Card className="bg-red-950/20 border border-red-800/40 backdrop-blur-xl">
              <div className="p-8 border-b border-red-800/40">
                <h3 className="text-3xl font-bold text-red-100">Monthly Savings Leaderboard</h3>
                <p className="text-red-300 text-lg">Compete with fellow kingdom builders worldwide</p>
              </div>
              <div className="p-8 space-y-6">
                {mockLeaderboard.map((player, index) => (
                  <motion.div
                    key={player.rank}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className={`flex items-center justify-between p-8 rounded-2xl transition-all duration-300 ${
                      player.isPlayer 
                        ? 'bg-gradient-to-r from-red-950/50 to-red-900/50 border border-red-500/50' 
                        : 'bg-red-900/20 hover:bg-red-900/30'
                    }`}
                  >
                    <div className="flex items-center space-x-8">
                      <motion.div 
                        className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl shadow-xl ${
                          player.rank === 1 ? 'bg-yellow-500 text-black' :
                          player.rank === 2 ? 'bg-gray-400 text-black' :
                          player.rank === 3 ? 'bg-orange-600 text-white' :
                          'bg-red-600 text-white'
                        }`}
                        animate={player.rank <= 3 ? {
                          boxShadow: [
                            '0 0 20px rgba(239, 68, 68, 0.3)',
                            '0 0 40px rgba(239, 68, 68, 0.6)',
                            '0 0 20px rgba(239, 68, 68, 0.3)'
                          ]
                        } : {}}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        {player.rank <= 3 ? (
                          player.rank === 1 ? '🥇' : player.rank === 2 ? '🥈' : '🥉'
                        ) : (
                          player.rank
                        )}
                      </motion.div>
                      <div className="w-16 h-16 bg-gradient-to-r from-red-600 to-red-500 rounded-full flex items-center justify-center text-3xl shadow-xl">
                        {player.avatar}
                      </div>
                      <div>
                        <h4 className={`text-2xl font-bold ${player.isPlayer ? 'text-red-300' : 'text-red-100'}`}>
                          {player.name}
                        </h4>
                        <p className="text-red-400 text-lg">Level {player.level} • {player.title}</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <p className="text-green-400">₹{player.monthlySavings.toLocaleString()} saved</p>
                          <p className="text-orange-400 flex items-center space-x-1">
                            <Flame className="w-4 h-4" />
                            <span>{player.streak} days</span>
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-red-100">{player.xp.toLocaleString()} XP</p>
                      {player.isPlayer && (
                        <Badge className="bg-red-500/20 text-red-300 border-red-500/30 mt-3 text-lg px-3 py-1">
                          You
                        </Badge>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}