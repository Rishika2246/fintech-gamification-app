import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Crown, 
  Sword, 
  Shield, 
  Trophy, 
  Target, 
  Star, 
  Flame, 
  Gem,
  Castle,
  Users,
  Book,
  Gift,
  Zap,
  Coins
} from 'lucide-react';

const playerStats = {
  level: 12,
  xp: 3250,
  xpToNext: 1750,
  totalXP: 5000,
  wealth: 245000,
  savingsStreak: 23,
  questsCompleted: 48,
  rank: 'Wealth Knight',
  kingdomValue: 89
};

const activeQuests = [
  {
    id: 1,
    title: 'Save ₹5,000 This Week',
    description: 'Maintain your savings target by cutting unnecessary expenses',
    progress: 70,
    reward: '+150 XP, Savings Shield',
    difficulty: 'Medium',
    timeLeft: '3 days',
    icon: Shield,
    category: 'Savings'
  },
  {
    id: 2,
    title: 'Complete 7-Day Expense Log',
    description: 'Log all your expenses for 7 consecutive days',
    progress: 85,
    reward: '+100 XP, Tracking Gem',
    difficulty: 'Easy',
    timeLeft: '1 day',
    icon: Book,
    category: 'Tracking'
  },
  {
    id: 3,
    title: 'Investment Challenge',
    description: 'Make an investment of at least ₹10,000',
    progress: 0,
    reward: '+300 XP, Investment Crown',
    difficulty: 'Hard',
    timeLeft: '2 weeks',
    icon: Crown,
    category: 'Investment'
  }
];

const achievements = [
  { name: 'First Savings', icon: Shield, earned: true, date: '2024-11-15' },
  { name: 'Budget Master', icon: Target, earned: true, date: '2024-11-20' },
  { name: 'Investment Warrior', icon: Sword, earned: true, date: '2024-12-01' },
  { name: 'Debt Slayer', icon: Trophy, earned: false, date: null },
  { name: 'Savings Streak 30', icon: Flame, earned: false, date: null },
  { name: 'Wealth King', icon: Crown, earned: false, date: null }
];

const leaderboard = [
  { rank: 1, name: 'Alex Morgan', level: 18, xp: 12450, avatar: '👑' },
  { rank: 2, name: 'Sarah Chen', level: 16, xp: 10200, avatar: '🏆' },
  { rank: 3, name: 'You', level: 12, xp: 5000, avatar: '⚔️', isPlayer: true },
  { rank: 4, name: 'Mike Johnson', level: 11, xp: 4800, avatar: '🛡️' },
  { rank: 5, name: 'Emma Wilson', level: 10, xp: 4200, avatar: '💎' }
];

export function GamificationHub() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Kingdom Overview', icon: Castle },
    { id: 'quests', label: 'Active Quests', icon: Target },
    { id: 'achievements', label: 'Achievements', icon: Trophy },
    { id: 'leaderboard', label: 'Leaderboard', icon: Users }
  ];

  return (
    <div className="h-full overflow-auto bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white p-6 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
              <Crown className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Wealth RPG Kingdom</h1>
              <p className="text-purple-200">Level {playerStats.level} {playerStats.rank}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2 mb-2">
              <Star className="w-5 h-5 text-yellow-400" />
              <span className="text-xl font-bold">{playerStats.xp.toLocaleString()} XP</span>
            </div>
            <div className="flex items-center space-x-2">
              <Flame className="w-4 h-4 text-orange-400" />
              <span className="text-sm">{playerStats.savingsStreak} day streak</span>
            </div>
          </div>
        </div>
        
        {/* XP Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-2">
            <span>Progress to Level {playerStats.level + 1}</span>
            <span>{playerStats.xp} / {playerStats.totalXP} XP</span>
          </div>
          <Progress 
            value={(playerStats.xp / playerStats.totalXP) * 100} 
            className="h-3 bg-purple-900/50"
          />
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-purple-200 p-4">
        <div className="flex space-x-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg'
                  : 'text-purple-700 hover:bg-purple-100'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-6">
        {/* Kingdom Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="p-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-yellow-100">Kingdom Value</p>
                    <p className="text-2xl font-bold">{playerStats.kingdomValue}%</p>
                  </div>
                  <Castle className="w-12 h-12 text-yellow-200" />
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-green-400 to-green-600 text-white border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100">Wealth Power</p>
                    <p className="text-2xl font-bold">₹{(playerStats.wealth / 1000).toFixed(0)}K</p>
                  </div>
                  <Gem className="w-12 h-12 text-green-200" />
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-blue-400 to-blue-600 text-white border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100">Quests Done</p>
                    <p className="text-2xl font-bold">{playerStats.questsCompleted}</p>
                  </div>
                  <Target className="w-12 h-12 text-blue-200" />
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-purple-400 to-purple-600 text-white border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100">Streak Days</p>
                    <p className="text-2xl font-bold">{playerStats.savingsStreak}</p>
                  </div>
                  <Flame className="w-12 h-12 text-purple-200" />
                </div>
              </Card>
            </div>

            {/* Kingdom Visualization */}
            <Card className="p-6 bg-white/80 backdrop-blur-sm border-purple-200">
              <h3 className="text-lg font-semibold text-purple-900 mb-4">Your Financial Kingdom</h3>
              <div className="bg-gradient-to-b from-sky-200 to-green-200 rounded-lg p-8 min-h-64 relative overflow-hidden">
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                  <div className="text-6xl">🏰</div>
                  <p className="text-center text-sm font-medium text-gray-700 mt-2">Level {playerStats.level} Castle</p>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="text-3xl">☀️</div>
                </div>
                <div className="absolute bottom-8 left-8">
                  <div className="text-2xl">🌳</div>
                </div>
                <div className="absolute bottom-8 right-8">
                  <div className="text-2xl">🌳</div>
                </div>
                <div className="absolute top-1/2 left-4">
                  <div className="text-2xl">⛰️</div>
                </div>
                <div className="text-center pt-4">
                  <p className="text-purple-800 font-semibold">Kingdom Prosperity: {playerStats.kingdomValue}%</p>
                  <p className="text-purple-600 text-sm">Your financial health builds your kingdom!</p>
                </div>
              </div>
            </Card>

            {/* Daily Rewards */}
            <Card className="p-6 bg-gradient-to-r from-amber-400 to-orange-500 text-white border-0">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Daily Treasure Chest</h3>
                  <p className="text-amber-100">Log in daily to claim rewards and maintain your streak!</p>
                </div>
                <div className="text-right">
                  <div className="text-4xl mb-2">🎁</div>
                  <Button className="bg-white text-orange-600 hover:bg-orange-50">
                    <Gift className="w-4 h-4 mr-2" />
                    Claim Reward
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Active Quests */}
        {activeTab === 'quests' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-purple-900">Active Quests</h2>
              <Button className="bg-gradient-to-r from-purple-500 to-indigo-600">
                <Plus className="w-4 h-4 mr-2" />
                New Quest
              </Button>
            </div>

            <div className="grid gap-6">
              {activeQuests.map((quest) => (
                <Card key={quest.id} className="p-6 bg-white/80 backdrop-blur-sm border-purple-200 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center">
                        <quest.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-purple-900">{quest.title}</h3>
                        <p className="text-purple-600 text-sm mt-1">{quest.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={`mb-2 ${
                        quest.difficulty === 'Easy' 
                          ? 'bg-green-100 text-green-800' 
                          : quest.difficulty === 'Medium'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {quest.difficulty}
                      </Badge>
                      <p className="text-sm text-purple-600">{quest.timeLeft} left</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-purple-700">Progress</span>
                        <span className="font-medium text-purple-900">{quest.progress}%</span>
                      </div>
                      <Progress value={quest.progress} className="h-2" />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm text-purple-700">{quest.reward}</span>
                      </div>
                      <Badge variant="outline" className="border-purple-200 text-purple-700">
                        {quest.category}
                      </Badge>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Quest Suggestions */}
            <Card className="p-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-0">
              <h3 className="text-lg font-semibold mb-4">AI Quest Suggestions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-medium mb-2">💰 Smart Savings Quest</h4>
                  <p className="text-sm opacity-90">Save ₹3,000 by reducing takeout orders this month</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-medium mb-2">📊 Investment Learning</h4>
                  <p className="text-sm opacity-90">Complete 5 investment education modules</p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Achievements */}
        {activeTab === 'achievements' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-purple-900">Achievements & Badges</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement, index) => (
                <Card 
                  key={index} 
                  className={`p-6 border-2 transition-all ${
                    achievement.earned
                      ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-300 shadow-lg'
                      : 'bg-gray-50 border-gray-200 opacity-60'
                  }`}
                >
                  <div className="text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                      achievement.earned
                        ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}>
                      <achievement.icon className="w-8 h-8" />
                    </div>
                    <h3 className={`font-semibold mb-2 ${
                      achievement.earned ? 'text-yellow-800' : 'text-gray-600'
                    }`}>
                      {achievement.name}
                    </h3>
                    {achievement.earned ? (
                      <Badge className="bg-green-100 text-green-800">
                        Earned {achievement.date}
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="border-gray-300 text-gray-600">
                        Not Earned
                      </Badge>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Leaderboard */}
        {activeTab === 'leaderboard' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-purple-900">Global Leaderboard</h2>
              <Badge className="bg-purple-100 text-purple-800">
                Updated hourly
              </Badge>
            </div>

            <Card className="bg-white/80 backdrop-blur-sm border-purple-200">
              <div className="p-6 space-y-4">
                {leaderboard.map((player) => (
                  <div 
                    key={player.rank}
                    className={`flex items-center justify-between p-4 rounded-lg transition-all ${
                      player.isPlayer 
                        ? 'bg-gradient-to-r from-purple-100 to-indigo-100 border-2 border-purple-300' 
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        player.rank === 1 ? 'bg-yellow-400 text-yellow-900' :
                        player.rank === 2 ? 'bg-gray-300 text-gray-900' :
                        player.rank === 3 ? 'bg-orange-400 text-orange-900' :
                        'bg-blue-100 text-blue-900'
                      }`}>
                        {player.rank}
                      </div>
                      <div className="text-2xl">{player.avatar}</div>
                      <div>
                        <p className={`font-semibold ${player.isPlayer ? 'text-purple-900' : 'text-gray-900'}`}>
                          {player.name}
                        </p>
                        <p className="text-sm text-gray-600">Level {player.level}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-purple-900">{player.xp.toLocaleString()} XP</p>
                      {player.rank <= 3 && (
                        <Trophy className={`w-4 h-4 ml-auto ${
                          player.rank === 1 ? 'text-yellow-500' :
                          player.rank === 2 ? 'text-gray-500' :
                          'text-orange-500'
                        }`} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Weekly Challenge */}
            <Card className="p-6 bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-0">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Weekly Challenge</h3>
                  <p className="text-emerald-100 mb-4">Community Savings Challenge: Save ₹1 Crore together!</p>
                  <Progress value={67} className="h-3 bg-emerald-900/50 mb-2" />
                  <p className="text-sm text-emerald-100">₹67,00,000 / ₹1,00,00,000 saved</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-2">🏆</div>
                  <Badge className="bg-white text-emerald-600">
                    4 days left
                  </Badge>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}