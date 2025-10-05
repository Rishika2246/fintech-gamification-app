import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  TrendingUp, 
  TrendingDown, 
  PieChart, 
  Target, 
  Shield,
  Zap,
  Star,
  AlertCircle,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Calendar,
  Briefcase,
  Brain,
  Eye,
  Plus,
  BarChart3
} from 'lucide-react';
import { PieChart as RechartsPie, Pie, Cell, LineChart, Line, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Area, AreaChart } from 'recharts';

const portfolioData = [
  { name: 'Equity Mutual Funds', value: 120000, allocation: 48, target: 50, returns: 15.2, color: '#06B6D4' },
  { name: 'Debt Funds', value: 50000, allocation: 20, target: 25, returns: 8.5, color: '#10B981' },
  { name: 'Gold', value: 30000, allocation: 12, target: 10, returns: 6.8, color: '#F59E0B' },
  { name: 'PPF', value: 25000, allocation: 10, target: 10, returns: 7.1, color: '#8B5CF6' },
  { name: 'FD', value: 15000, allocation: 6, target: 5, returns: 6.2, color: '#EF4444' },
  { name: 'Emergency Fund', value: 10000, allocation: 4, target: 0, returns: 4.0, color: '#6B7280' }
];

const performanceData = [
  { month: 'Jul', portfolio: 95000, market: 94000, target: 96000 },
  { month: 'Aug', portfolio: 98000, market: 96500, target: 99000 },
  { month: 'Sep', portfolio: 102000, market: 101000, target: 102000 },
  { month: 'Oct', portfolio: 108000, market: 104000, target: 105000 },
  { month: 'Nov', portfolio: 115000, market: 108000, target: 108000 },
  { month: 'Dec', portfolio: 128000, market: 115000, target: 111000 },
  { month: 'Jan', portfolio: 135000, market: 120000, target: 114000 }
];

const recommendations = [
  {
    id: 1,
    type: 'rebalance',
    title: 'Portfolio Rebalancing Needed',
    description: 'Your equity allocation is slightly below target. Consider increasing by 2%.',
    priority: 'medium',
    impact: 'Portfolio optimization',
    action: 'Increase equity by ₹5,000',
    expectedReturn: 2.3,
    riskLevel: 'low'
  },
  {
    id: 2,
    type: 'opportunity',
    title: 'Mid-Cap Fund Opportunity',
    description: 'Market conditions favor mid-cap investments. Strong growth potential in next 12 months.',
    priority: 'high',
    impact: 'Potential 18-22% returns',
    action: 'Invest ₹15,000 in mid-cap',
    expectedReturn: 20.0,
    riskLevel: 'medium'
  },
  {
    id: 3,
    type: 'tax',
    title: 'Tax Saving Opportunity',
    description: 'You can save ₹46,800 in taxes by maximizing 80C investments before March.',
    priority: 'high',
    impact: 'Tax savings + returns',
    action: 'Invest ₹1.5L in ELSS',
    expectedReturn: 12.5,
    riskLevel: 'medium'
  },
  {
    id: 4,
    type: 'diversification',
    title: 'International Diversification',
    description: 'Consider adding 5% international exposure for better risk-adjusted returns.',
    priority: 'low',
    impact: 'Risk reduction',
    action: 'Add international funds',
    expectedReturn: 8.5,
    riskLevel: 'low'
  }
];

const topFunds = [
  {
    id: 1,
    name: 'Axis Bluechip Fund',
    category: 'Large Cap',
    returns1y: 18.5,
    returns3y: 15.2,
    returns5y: 12.8,
    rating: 5,
    risk: 'Moderate',
    minInvestment: 500,
    expenseRatio: 1.85,
    aum: 15000
  },
  {
    id: 2,
    name: 'SBI Small Cap Fund',
    category: 'Small Cap',
    returns1y: 25.3,
    returns3y: 22.1,
    returns5y: 18.5,
    rating: 4,
    risk: 'High',
    minInvestment: 500,
    expenseRatio: 2.25,
    aum: 8500
  },
  {
    id: 3,
    name: 'HDFC Hybrid Equity',
    category: 'Hybrid',
    returns1y: 12.8,
    returns3y: 11.5,
    returns5y: 10.2,
    rating: 4,
    risk: 'Moderate',
    minInvestment: 100,
    expenseRatio: 1.65,
    aum: 12000
  },
  {
    id: 4,
    name: 'Mirae Asset Tax Saver',
    category: 'ELSS',
    returns1y: 16.2,
    returns3y: 14.8,
    returns5y: 13.5,
    rating: 5,
    risk: 'Moderate',
    minInvestment: 500,
    expenseRatio: 1.95,
    aum: 9800
  }
];

const goalBasedPlanning = [
  {
    id: 1,
    goal: 'Child Education',
    target: 2000000,
    timeHorizon: 15,
    monthlySIP: 6500,
    currentValue: 180000,
    expectedReturns: 12,
    status: 'on-track'
  },
  {
    id: 2,
    goal: 'Retirement',
    target: 50000000,
    timeHorizon: 25,
    monthlySIP: 15000,
    currentValue: 850000,
    expectedReturns: 10,
    status: 'behind'
  },
  {
    id: 3,
    goal: 'Dream Home',
    target: 8000000,
    timeHorizon: 8,
    monthlySIP: 35000,
    currentValue: 1200000,
    expectedReturns: 8,
    status: 'ahead'
  }
];

export function InvestmentAdvisor() {
  const [activeTab, setActiveTab] = useState('portfolio');
  const [selectedTimeframe, setSelectedTimeframe] = useState('1year');
  const [riskProfile, setRiskProfile] = useState('moderate');

  const totalInvestment = portfolioData.reduce((sum, item) => sum + item.value, 0);
  const totalReturns = portfolioData.reduce((sum, item) => sum + (item.value * item.returns / 100), 0);
  const overallReturns = (totalReturns / totalInvestment) * 100;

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
              🎯 AI Investment Advisor
            </motion.h1>
            <motion.p
              className="text-slate-400 mt-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              Personalized investment guidance and portfolio optimization
            </motion.p>
          </div>
          <motion.div
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
              <TrendingUp className="w-4 h-4 mr-1" />
              +{overallReturns.toFixed(1)}% Returns
            </Badge>
            <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
              <Brain className="w-4 h-4 mr-1" />
              Risk: {riskProfile}
            </Badge>
          </motion.div>
        </div>

        {/* Portfolio Summary Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="p-4 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-300 text-sm">Total Investment</p>
                <p className="text-xl font-bold text-white">₹{(totalInvestment / 100000).toFixed(1)}L</p>
              </div>
              <Briefcase className="w-6 h-6 text-emerald-400" />
            </div>
          </Card>

          <Card className="p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-cyan-300 text-sm">Current Value</p>
                <p className="text-xl font-bold text-white">₹{((totalInvestment + totalReturns) / 100000).toFixed(1)}L</p>
              </div>
              <DollarSign className="w-6 h-6 text-cyan-400" />
            </div>
          </Card>

          <Card className="p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-300 text-sm">Total Gains</p>
                <p className="text-xl font-bold text-white">₹{(totalReturns / 1000).toFixed(0)}K</p>
              </div>
              <TrendingUp className="w-6 h-6 text-purple-400" />
            </div>
          </Card>

          <Card className="p-4 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-300 text-sm">Overall Returns</p>
                <p className="text-xl font-bold text-white">{overallReturns.toFixed(1)}%</p>
              </div>
              <BarChart3 className="w-6 h-6 text-orange-400" />
            </div>
          </Card>
        </motion.div>
      </motion.div>

      <div className="p-6">
        {/* Tabs Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800/50 border border-slate-700/50">
            <TabsTrigger value="portfolio" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-teal-500">
              <PieChart className="w-4 h-4 mr-2" />
              Portfolio
            </TabsTrigger>
            <TabsTrigger value="recommendations" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-teal-500">
              <Brain className="w-4 h-4 mr-2" />
              AI Advice
            </TabsTrigger>
            <TabsTrigger value="funds" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-teal-500">
              <Star className="w-4 h-4 mr-2" />
              Top Funds
            </TabsTrigger>
            <TabsTrigger value="goals" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-teal-500">
              <Target className="w-4 h-4 mr-2" />
              Goals
            </TabsTrigger>
          </TabsList>

          <TabsContent value="portfolio" className="space-y-6">
            {/* Portfolio Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
                <h3 className="text-xl font-semibold text-white mb-6">Asset Allocation</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPie>
                    <Pie
                      data={portfolioData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      dataKey="value"
                      label={({ name, allocation }) => `${name}: ${allocation}%`}
                    >
                      {portfolioData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#F9FAFB'
                      }}
                      formatter={(value, name) => [`₹${value.toLocaleString()}`, name]}
                    />
                  </RechartsPie>
                </ResponsiveContainer>
              </Card>

              <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-white">Performance Tracking</h3>
                  <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                    <SelectTrigger className="w-32 bg-slate-700/50 border-slate-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      <SelectItem value="6months">6 Months</SelectItem>
                      <SelectItem value="1year">1 Year</SelectItem>
                      <SelectItem value="3years">3 Years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceData}>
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
                    <Line type="monotone" dataKey="portfolio" stroke="#06B6D4" strokeWidth={3} name="Your Portfolio" />
                    <Line type="monotone" dataKey="market" stroke="#64748B" strokeWidth={2} name="Market Benchmark" />
                    <Line type="monotone" dataKey="target" stroke="#10B981" strokeWidth={2} strokeDasharray="5 5" name="Target" />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Asset Breakdown */}
            <Card className="bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
              <div className="p-6 border-b border-slate-700/50">
                <h3 className="text-xl font-semibold text-white">Asset Breakdown</h3>
              </div>
              <div className="p-6 space-y-4">
                {portfolioData.map((asset, index) => (
                  <motion.div
                    key={asset.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl border border-slate-600/30"
                  >
                    <div className="flex items-center space-x-4">
                      <div 
                        className="w-4 h-8 rounded-sm"
                        style={{ backgroundColor: asset.color }}
                      />
                      <div>
                        <h4 className="font-medium text-white">{asset.name}</h4>
                        <p className="text-sm text-slate-400">₹{asset.value.toLocaleString()}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <p className="text-sm text-slate-400">Current</p>
                        <p className="font-medium text-white">{asset.allocation}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-slate-400">Target</p>
                        <p className="font-medium text-white">{asset.target}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-slate-400">Returns</p>
                        <p className={`font-medium ${asset.returns > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          {asset.returns > 0 ? '+' : ''}{asset.returns}%
                        </p>
                      </div>
                      <Badge className={`${
                        Math.abs(asset.allocation - asset.target) > 5 ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                        'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                      }`}>
                        {Math.abs(asset.allocation - asset.target) > 5 ? 'Rebalance' : 'Optimal'}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="recommendations" className="space-y-6">
            <div className="space-y-4">
              {recommendations.map((rec, index) => (
                <motion.div
                  key={rec.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`p-6 border backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] ${
                    rec.priority === 'high' ? 'bg-red-500/10 border-red-500/20' :
                    rec.priority === 'medium' ? 'bg-yellow-500/10 border-yellow-500/20' :
                    'bg-blue-500/10 border-blue-500/20'
                  }`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          rec.type === 'rebalance' ? 'bg-blue-500' :
                          rec.type === 'opportunity' ? 'bg-emerald-500' :
                          rec.type === 'tax' ? 'bg-purple-500' :
                          'bg-orange-500'
                        }`}>
                          {rec.type === 'rebalance' ? <BarChart3 className="w-5 h-5 text-white" /> :
                           rec.type === 'opportunity' ? <TrendingUp className="w-5 h-5 text-white" /> :
                           rec.type === 'tax' ? <Shield className="w-5 h-5 text-white" /> :
                           <Target className="w-5 h-5 text-white" />}
                        </div>
                        <div>
                          <h4 className="font-semibold text-white">{rec.title}</h4>
                          <p className="text-sm text-slate-400">{rec.impact}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={`${
                          rec.priority === 'high' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                          rec.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                          'bg-blue-500/20 text-blue-400 border-blue-500/30'
                        }`}>
                          {rec.priority} Priority
                        </Badge>
                        <Badge className={`${
                          rec.riskLevel === 'low' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
                          rec.riskLevel === 'medium' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                          'bg-red-500/20 text-red-400 border-red-500/30'
                        }`}>
                          {rec.riskLevel} Risk
                        </Badge>
                      </div>
                    </div>
                    
                    <p className="text-slate-300 mb-4">{rec.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="text-emerald-400">
                          <span className="text-sm">Expected Returns:</span>
                          <span className="font-semibold ml-1">{rec.expectedReturn}%</span>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-0"
                      >
                        {rec.action}
                        <ArrowUpRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="funds" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {topFunds.map((fund, index) => (
                <motion.div
                  key={fund.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl hover:bg-slate-800/70 transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="font-semibold text-white mb-1">{fund.name}</h4>
                        <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 text-xs mb-2">
                          {fund.category}
                        </Badge>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-4 h-4 ${i < fund.rating ? 'text-yellow-400 fill-current' : 'text-slate-600'}`} 
                            />
                          ))}
                        </div>
                      </div>
                      <Badge className={`${
                        fund.risk === 'Low' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
                        fund.risk === 'Moderate' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                        'bg-red-500/20 text-red-400 border-red-500/30'
                      }`}>
                        {fund.risk} Risk
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="text-center">
                        <p className="text-xs text-slate-400">1Y Returns</p>
                        <p className="font-semibold text-emerald-400">{fund.returns1y}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-slate-400">3Y Returns</p>
                        <p className="font-semibold text-emerald-400">{fund.returns3y}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-slate-400">5Y Returns</p>
                        <p className="font-semibold text-emerald-400">{fund.returns5y}%</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm text-slate-400 mb-4">
                      <div>
                        <span>Min Investment: </span>
                        <span className="text-white">₹{fund.minInvestment}</span>
                      </div>
                      <div>
                        <span>Expense Ratio: </span>
                        <span className="text-white">{fund.expenseRatio}%</span>
                      </div>
                      <div>
                        <span>AUM: </span>
                        <span className="text-white">₹{fund.aum}Cr</span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        className="flex-1 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-0"
                      >
                        Invest Now
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-slate-600 text-slate-300 hover:bg-slate-700"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="goals" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
              {goalBasedPlanning.map((goal, index) => {
                const progress = (goal.currentValue / goal.target) * 100;
                const monthsRemaining = goal.timeHorizon * 12;
                const projectedValue = goal.currentValue + (goal.monthlySIP * monthsRemaining * (1 + goal.expectedReturns/100));
                
                return (
                  <motion.div
                    key={goal.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
                      <div className="flex items-start justify-between mb-6">
                        <div>
                          <h4 className="text-xl font-semibold text-white mb-2">{goal.goal}</h4>
                          <p className="text-slate-400">Target: ₹{(goal.target / 100000).toFixed(1)}L in {goal.timeHorizon} years</p>
                        </div>
                        <Badge className={`${
                          goal.status === 'on-track' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
                          goal.status === 'ahead' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                          'bg-red-500/20 text-red-400 border-red-500/30'
                        }`}>
                          {goal.status === 'on-track' ? 'On Track' : goal.status === 'ahead' ? 'Ahead' : 'Behind'}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="md:col-span-3">
                          <div className="space-y-4">
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-300">Progress: ₹{(goal.currentValue / 100000).toFixed(1)}L / ₹{(goal.target / 100000).toFixed(1)}L</span>
                              <span className="text-white font-medium">{progress.toFixed(1)}%</span>
                            </div>
                            <Progress value={progress} className="h-3 bg-slate-700" />
                            
                            <div className="grid grid-cols-3 gap-4 text-sm">
                              <div>
                                <p className="text-slate-400">Monthly SIP</p>
                                <p className="text-white font-medium">₹{goal.monthlySIP.toLocaleString()}</p>
                              </div>
                              <div>
                                <p className="text-slate-400">Expected Returns</p>
                                <p className="text-white font-medium">{goal.expectedReturns}%</p>
                              </div>
                              <div>
                                <p className="text-slate-400">Projected Value</p>
                                <p className="text-emerald-400 font-medium">₹{(projectedValue / 100000).toFixed(1)}L</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-col justify-center space-y-2">
                          <Button 
                            size="sm" 
                            className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-0"
                          >
                            <Plus className="w-4 h-4 mr-1" />
                            Increase SIP
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-slate-600 text-slate-300 hover:bg-slate-700"
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View Details
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}