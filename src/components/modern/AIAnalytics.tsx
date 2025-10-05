import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  Brain, 
  TrendingUp, 
  TrendingDown, 
  Target, 
  AlertTriangle,
  Lightbulb,
  Zap,
  Eye,
  BarChart3,
  PieChart,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  CheckCircle,
  Clock,
  DollarSign,
  ChevronRight
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const spendingPatterns = [
  { month: 'Jul', actual: 18500, predicted: 18200, savings: 12000 },
  { month: 'Aug', actual: 19200, predicted: 18800, savings: 11500 },
  { month: 'Sep', actual: 17800, predicted: 18500, savings: 13200 },
  { month: 'Oct', actual: 20100, predicted: 19500, savings: 10900 },
  { month: 'Nov', actual: 18900, predicted: 19200, savings: 12100 },
  { month: 'Dec', actual: 21500, predicted: 20500, savings: 9500 },
  { month: 'Jan', actual: 18200, predicted: 18800, savings: 12800 }
];

const categoryInsights = [
  { category: 'Food & Dining', current: 8500, average: 7200, change: 18, color: '#F97316' },
  { category: 'Transportation', current: 3200, average: 3500, change: -9, color: '#06B6D4' },
  { category: 'Entertainment', current: 2800, average: 2200, change: 27, color: '#8B5CF6' },
  { category: 'Shopping', current: 4200, average: 4800, change: -12, color: '#EAB308' },
  { category: 'Utilities', current: 1500, average: 1600, change: -6, color: '#10B981' }
];

const financialHealth = [
  { subject: 'Savings Rate', A: 18, fullMark: 30 },
  { subject: 'Debt Management', A: 25, fullMark: 30 },
  { subject: 'Investment Diversity', A: 15, fullMark: 30 },
  { subject: 'Emergency Fund', A: 22, fullMark: 30 },
  { subject: 'Budget Adherence', A: 20, fullMark: 30 },
  { subject: 'Credit Score', A: 28, fullMark: 30 }
];

const aiInsights = [
  {
    id: 1,
    type: 'opportunity',
    title: 'Subscription Optimization',
    description: 'You have 3 overlapping streaming services. Consolidating could save ₹450/month.',
    impact: 'High',
    savings: 5400,
    confidence: 92,
    category: 'Cost Reduction',
    action: 'Review subscriptions'
  },
  {
    id: 2,
    type: 'warning',
    title: 'Weekend Spending Spike',
    description: 'Your weekend expenses are 40% higher than weekdays. Consider setting limits.',
    impact: 'Medium',
    savings: 2800,
    confidence: 88,
    category: 'Behavioral Pattern',
    action: 'Set weekend budget'
  },
  {
    id: 3,
    type: 'investment',
    title: 'Investment Opportunity',
    description: 'Market conditions favor increasing your SIP by ₹2,000 for potential 15% returns.',
    impact: 'High',
    savings: 24000,
    confidence: 76,
    category: 'Wealth Growth',
    action: 'Increase SIP'
  },
  {
    id: 4,
    type: 'goal',
    title: 'Emergency Fund Progress',
    description: 'You\'re ahead of schedule! Consider redirecting ₹1,500 to investment goals.',
    impact: 'Medium',
    savings: 18000,
    confidence: 94,
    category: 'Goal Optimization',
    action: 'Rebalance goals'
  }
];

const riskProfile = {
  score: 72,
  category: 'Moderate',
  recommendations: [
    'Increase equity allocation by 10%',
    'Consider debt funds for stability',
    'Review insurance coverage'
  ]
};

const marketTrends = [
  { name: 'Mutual Funds', performance: 12.5, trend: 'up', recommendation: 'Increase allocation' },
  { name: 'Fixed Deposits', performance: 6.8, trend: 'stable', recommendation: 'Maintain current' },
  { name: 'Equity', performance: 15.2, trend: 'up', recommendation: 'Consider rebalancing' },
  { name: 'Gold', performance: 8.9, trend: 'down', recommendation: 'Hold current position' }
];

export function AIAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('6months');
  const [selectedInsightType, setSelectedInsightType] = useState('all');

  const filteredInsights = aiInsights.filter(insight => 
    selectedInsightType === 'all' || insight.type === selectedInsightType
  );

  const totalPotentialSavings = aiInsights.reduce((sum, insight) => sum + insight.savings, 0);
  const highImpactInsights = aiInsights.filter(insight => insight.impact === 'High').length;

  return (
    <div className="h-full overflow-auto bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <motion.div
        className="bg-slate-800/30 backdrop-blur-xl border-b border-slate-700/50 p-6 sticky top-0 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <motion.h1
              className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              🧠 AI Financial Analytics
            </motion.h1>
            <motion.p
              className="text-slate-400 mt-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              Advanced insights powered by machine learning
            </motion.p>
          </div>
          <motion.div
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
              <Brain className="w-4 h-4 mr-1" />
              AI Confidence: 89%
            </Badge>
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-40 bg-slate-700/50 border-slate-600 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700">
                <SelectItem value="1month">Last Month</SelectItem>
                <SelectItem value="3months">Last 3 Months</SelectItem>
                <SelectItem value="6months">Last 6 Months</SelectItem>
                <SelectItem value="1year">Last Year</SelectItem>
              </SelectContent>
            </Select>
          </motion.div>
        </div>
      </motion.div>

      <div className="p-6 space-y-8">
        {/* AI Insights Overview */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="p-6 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-300 text-sm">Potential Savings</p>
                <p className="text-2xl font-bold text-white">₹{(totalPotentialSavings / 1000).toFixed(0)}K</p>
              </div>
              <DollarSign className="w-8 h-8 text-emerald-400" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-300 text-sm">AI Insights</p>
                <p className="text-2xl font-bold text-white">{aiInsights.length}</p>
              </div>
              <Brain className="w-8 h-8 text-purple-400" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-300 text-sm">High Impact</p>
                <p className="text-2xl font-bold text-white">{highImpactInsights}</p>
              </div>
              <Zap className="w-8 h-8 text-orange-400" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-cyan-300 text-sm">Risk Score</p>
                <p className="text-2xl font-bold text-white">{riskProfile.score}</p>
              </div>
              <Target className="w-8 h-8 text-cyan-400" />
            </div>
          </Card>
        </motion.div>

        {/* Charts Row */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Spending Prediction vs Reality</h3>
              <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                <Sparkles className="w-3 h-3 mr-1" />
                ML Powered
              </Badge>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={spendingPatterns}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#F9FAFB'
                  }}
                />
                <Line type="monotone" dataKey="predicted" stroke="#64748B" strokeWidth={2} strokeDasharray="5 5" name="AI Prediction" />
                <Line type="monotone" dataKey="actual" stroke="#06B6D4" strokeWidth={3} name="Actual Spending" />
                <Line type="monotone" dataKey="savings" stroke="#10B981" strokeWidth={2} name="Savings" />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
            <h3 className="text-xl font-semibold text-white mb-6">Financial Health Radar</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={financialHealth}>
                <PolarGrid stroke="#374151" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                <PolarRadiusAxis tick={{ fill: '#9CA3AF', fontSize: 10 }} />
                <Radar name="Your Score" dataKey="A" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.3} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Category Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          <Card className="bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
            <div className="p-6 border-b border-slate-700/50">
              <h3 className="text-xl font-semibold text-white">Category Performance Analysis</h3>
              <p className="text-slate-400 text-sm">AI-powered spending comparison with peer averages</p>
            </div>
            <div className="p-6 space-y-4">
              {categoryInsights.map((category, index) => (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.1 + index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl border border-slate-600/30"
                >
                  <div className="flex items-center space-x-4">
                    <div 
                      className="w-4 h-8 rounded-sm"
                      style={{ backgroundColor: category.color }}
                    />
                    <div>
                      <h4 className="font-medium text-white">{category.category}</h4>
                      <p className="text-sm text-slate-400">₹{category.current.toLocaleString()} vs ₹{category.average.toLocaleString()} avg</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className={`flex items-center space-x-1 ${category.change > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                        {category.change > 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                        <span className="font-medium">{Math.abs(category.change)}%</span>
                      </div>
                      <p className="text-xs text-slate-400">vs peer average</p>
                    </div>
                    <Badge className={`${
                      category.change > 15 ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                      category.change > 5 ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                      category.change < -10 ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
                      'bg-blue-500/20 text-blue-400 border-blue-500/30'
                    }`}>
                      {category.change > 15 ? 'High' : category.change > 5 ? 'Above Avg' : category.change < -10 ? 'Excellent' : 'Normal'}
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <Card className="bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
            <div className="p-6 border-b border-slate-700/50">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-white">Personalized AI Insights</h3>
                  <p className="text-slate-400 text-sm">Machine learning recommendations for your financial goals</p>
                </div>
                <Select value={selectedInsightType} onValueChange={setSelectedInsightType}>
                  <SelectTrigger className="w-40 bg-slate-700/50 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">
                    <SelectItem value="all">All Insights</SelectItem>
                    <SelectItem value="opportunity">Opportunities</SelectItem>
                    <SelectItem value="warning">Warnings</SelectItem>
                    <SelectItem value="investment">Investments</SelectItem>
                    <SelectItem value="goal">Goals</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {filteredInsights.map((insight, index) => (
                <motion.div
                  key={insight.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3 + index * 0.1 }}
                  className={`p-6 rounded-xl border transition-all duration-300 hover:scale-[1.02] ${
                    insight.type === 'opportunity' ? 'bg-emerald-500/10 border-emerald-500/20' :
                    insight.type === 'warning' ? 'bg-yellow-500/10 border-yellow-500/20' :
                    insight.type === 'investment' ? 'bg-blue-500/10 border-blue-500/20' :
                    'bg-purple-500/10 border-purple-500/20'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        insight.type === 'opportunity' ? 'bg-emerald-500' :
                        insight.type === 'warning' ? 'bg-yellow-500' :
                        insight.type === 'investment' ? 'bg-blue-500' :
                        'bg-purple-500'
                      }`}>
                        {insight.type === 'opportunity' ? <Lightbulb className="w-5 h-5 text-white" /> :
                         insight.type === 'warning' ? <AlertTriangle className="w-5 h-5 text-white" /> :
                         insight.type === 'investment' ? <TrendingUp className="w-5 h-5 text-white" /> :
                         <Target className="w-5 h-5 text-white" />}
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{insight.title}</h4>
                        <p className="text-sm text-slate-400">{insight.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={`${
                        insight.impact === 'High' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                        insight.impact === 'Medium' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                        'bg-green-500/20 text-green-400 border-green-500/30'
                      }`}>
                        {insight.impact} Impact
                      </Badge>
                      <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                        {insight.confidence}% confidence
                      </Badge>
                    </div>
                  </div>
                  
                  <p className="text-slate-300 mb-4">{insight.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="text-emerald-400">
                        <span className="text-sm">Potential Savings:</span>
                        <span className="font-semibold ml-1">₹{insight.savings.toLocaleString()}/year</span>
                      </div>
                    </div>
                    <Button 
                      size="sm" 
                      className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-0"
                    >
                      {insight.action}
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Market Intelligence */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
        >
          <Card className="p-6 bg-gradient-to-r from-purple-500/10 via-cyan-500/10 to-teal-500/10 border border-cyan-500/20 backdrop-blur-xl">
            <div className="flex items-center space-x-3 mb-6">
              <BarChart3 className="w-6 h-6 text-cyan-400" />
              <h3 className="text-xl font-semibold text-white">Market Intelligence</h3>
              <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                Real-time Data
              </Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {marketTrends.map((market, index) => (
                <motion.div
                  key={market.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.5 + index * 0.1 }}
                  className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-white">{market.name}</h4>
                    <div className={`flex items-center space-x-1 ${
                      market.trend === 'up' ? 'text-emerald-400' : 
                      market.trend === 'down' ? 'text-red-400' : 'text-slate-400'
                    }`}>
                      {market.trend === 'up' ? <TrendingUp className="w-4 h-4" /> :
                       market.trend === 'down' ? <TrendingDown className="w-4 h-4" /> :
                       <div className="w-4 h-1 bg-slate-400 rounded" />}
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-white mb-1">{market.performance}%</p>
                  <p className="text-xs text-slate-400">{market.recommendation}</p>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}