import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Heart, 
  TrendingUp, 
  TrendingDown, 
  Shield, 
  Target,
  AlertTriangle,
  CheckCircle,
  Activity,
  BarChart3,
  PieChart,
  Zap,
  Brain,
  Calendar,
  DollarSign,
  Percent,
  Award,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Eye
} from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area, BarChart, Bar } from 'recharts';

const healthScore = {
  overall: 78,
  categories: {
    budgeting: 85,
    savings: 72,
    debt: 90,
    investments: 65,
    insurance: 70,
    emergency: 80
  }
};

const radarData = [
  { subject: 'Budgeting', A: 85, fullMark: 100 },
  { subject: 'Savings Rate', A: 72, fullMark: 100 },
  { subject: 'Debt Management', A: 90, fullMark: 100 },
  { subject: 'Investment Diversity', A: 65, fullMark: 100 },
  { subject: 'Insurance Coverage', A: 70, fullMark: 100 },
  { subject: 'Emergency Fund', A: 80, fullMark: 100 }
];

const healthTrend = [
  { month: 'Jul', score: 68, budgeting: 75, savings: 65, debt: 85, investments: 55, insurance: 60, emergency: 70 },
  { month: 'Aug', score: 70, budgeting: 78, savings: 68, debt: 87, investments: 58, insurance: 62, emergency: 72 },
  { month: 'Sep', score: 73, budgeting: 80, savings: 70, debt: 88, investments: 60, insurance: 65, emergency: 75 },
  { month: 'Oct', score: 75, budgeting: 82, savings: 72, debt: 89, investments: 62, insurance: 67, emergency: 77 },
  { month: 'Nov', score: 76, budgeting: 83, savings: 71, debt: 90, investments: 63, insurance: 68, emergency: 78 },
  { month: 'Dec', score: 78, budgeting: 85, savings: 72, debt: 90, investments: 65, insurance: 70, emergency: 80 }
];

const recommendations = [
  {
    id: 1,
    category: 'Investment Diversity',
    title: 'Increase International Exposure',
    description: 'Add 5-10% international funds to reduce portfolio risk and improve diversification.',
    impact: 'Medium',
    effort: 'Low',
    timeframe: '1-2 weeks',
    potentialImprovement: 8,
    priority: 'high',
    icon: TrendingUp,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 2,
    category: 'Insurance Coverage',
    title: 'Review Life Insurance',
    description: 'Your current coverage may be insufficient. Consider increasing by 20-30%.',
    impact: 'High',
    effort: 'Medium',
    timeframe: '2-4 weeks',
    potentialImprovement: 12,
    priority: 'high',
    icon: Shield,
    color: 'from-emerald-500 to-teal-500'
  },
  {
    id: 3,
    category: 'Savings Rate',
    title: 'Automate Savings',
    description: 'Set up automatic transfers to boost your savings rate from 18% to 25%.',
    impact: 'Medium',
    effort: 'Low',
    timeframe: '1 week',
    potentialImprovement: 6,
    priority: 'medium',
    icon: Target,
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 4,
    category: 'Emergency Fund',
    title: 'Complete Emergency Fund',
    description: 'Add ₹45,000 more to reach the recommended 6-month expense coverage.',
    impact: 'High',
    effort: 'Medium',
    timeframe: '3-6 months',
    potentialImprovement: 15,
    priority: 'medium',
    icon: Heart,
    color: 'from-orange-500 to-red-500'
  }
];

const benchmarks = [
  { category: 'Debt-to-Income Ratio', yourValue: 15, benchmark: 20, status: 'excellent', unit: '%' },
  { category: 'Savings Rate', yourValue: 18, benchmark: 20, status: 'good', unit: '%' },
  { category: 'Emergency Fund', yourValue: 4.2, benchmark: 6, status: 'needs_work', unit: 'months' },
  { category: 'Investment Allocation', yourValue: 65, benchmark: 70, status: 'good', unit: '%' },
  { category: 'Insurance Coverage', yourValue: 8, benchmark: 10, status: 'needs_work', unit: 'times income' },
  { category: 'Credit Utilization', yourValue: 25, benchmark: 30, status: 'good', unit: '%' }
];

const insights = [
  {
    id: 1,
    type: 'strength',
    title: 'Excellent Debt Management',
    description: 'Your debt-to-income ratio of 15% is well below the recommended 20%. This puts you in a strong financial position.',
    category: 'Debt Management'
  },
  {
    id: 2,
    type: 'opportunity',
    title: 'Investment Growth Potential',
    description: 'Increasing your equity allocation could boost returns. Consider gradual increase based on your risk tolerance.',
    category: 'Investments'
  },
  {
    id: 3,
    type: 'warning',
    title: 'Insurance Gap Identified',
    description: 'Your life insurance coverage may be insufficient for your dependents. Review and consider increasing coverage.',
    category: 'Insurance'
  },
  {
    id: 4,
    type: 'improvement',
    title: 'Emergency Fund Priority',
    description: 'Building your emergency fund to 6 months of expenses will significantly improve your financial security.',
    category: 'Emergency Fund'
  }
];

export function FinancialHealth() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('6months');
  const [activeTab, setActiveTab] = useState('overview');

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreGradient = (score) => {
    if (score >= 80) return 'from-emerald-500 to-teal-500';
    if (score >= 60) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-pink-500';
  };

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
              💚 Financial Health Monitor
            </motion.h1>
            <motion.p
              className="text-slate-400 mt-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              Comprehensive analysis of your financial wellness
            </motion.p>
          </div>
          <motion.div
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Badge className={`bg-gradient-to-r ${getScoreGradient(healthScore.overall)} bg-opacity-20 border border-opacity-30`}>
              <Heart className="w-4 h-4 mr-1" />
              Health Score: {healthScore.overall}/100
            </Badge>
            <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
              <SelectTrigger className="w-32 bg-slate-700/50 border-slate-600 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700">
                <SelectItem value="3months">3 Months</SelectItem>
                <SelectItem value="6months">6 Months</SelectItem>
                <SelectItem value="1year">1 Year</SelectItem>
              </SelectContent>
            </Select>
          </motion.div>
        </div>

        {/* Health Score Overview */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-6 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {Object.entries(healthScore.categories).map(([category, score], index) => (
            <Card key={category} className="p-4 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl text-center">
              <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">{category}</p>
              <p className={`text-lg font-bold ${getScoreColor(score)}`}>{score}</p>
              <div className="w-full bg-slate-700 rounded-full h-1 mt-2">
                <div 
                  className={`bg-gradient-to-r ${getScoreGradient(score)} h-1 rounded-full transition-all duration-500`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </Card>
          ))}
        </motion.div>
      </motion.div>

      <div className="p-6">
        {/* Tabs Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800/50 border border-slate-700/50">
            <TabsTrigger value="overview" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-teal-500">
              <Heart className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="trends" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-teal-500">
              <Activity className="w-4 h-4 mr-2" />
              Trends
            </TabsTrigger>
            <TabsTrigger value="recommendations" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-teal-500">
              <Brain className="w-4 h-4 mr-2" />
              Recommendations
            </TabsTrigger>
            <TabsTrigger value="benchmarks" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-teal-500">
              <Award className="w-4 h-4 mr-2" />
              Benchmarks
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Overall Health Score & Radar */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
                <div className="text-center mb-6">
                  <motion.div
                    className={`w-32 h-32 mx-auto rounded-full bg-gradient-to-r ${getScoreGradient(healthScore.overall)} flex items-center justify-center mb-4`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.6, type: "spring" }}
                  >
                    <div className="w-28 h-28 bg-slate-800 rounded-full flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-white">{healthScore.overall}</p>
                        <p className="text-xs text-slate-400">Health Score</p>
                      </div>
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-semibold text-white">Financial Health Status</h3>
                  <p className={`${getScoreColor(healthScore.overall)} font-medium`}>
                    {healthScore.overall >= 80 ? 'Excellent' : healthScore.overall >= 60 ? 'Good' : 'Needs Improvement'}
                  </p>
                </div>
              </Card>

              <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
                <h3 className="text-xl font-semibold text-white mb-6">Health Categories Breakdown</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#374151" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                    <PolarRadiusAxis tick={{ fill: '#9CA3AF', fontSize: 10 }} />
                    <Radar name="Your Score" dataKey="A" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.3} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Key Insights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {insights.map((insight, index) => (
                <motion.div
                  key={insight.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <Card className={`p-6 border backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] ${
                    insight.type === 'strength' ? 'bg-emerald-500/10 border-emerald-500/20' :
                    insight.type === 'opportunity' ? 'bg-blue-500/10 border-blue-500/20' :
                    insight.type === 'warning' ? 'bg-red-500/10 border-red-500/20' :
                    'bg-yellow-500/10 border-yellow-500/20'
                  }`}>
                    <div className="flex items-start space-x-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        insight.type === 'strength' ? 'bg-emerald-500' :
                        insight.type === 'opportunity' ? 'bg-blue-500' :
                        insight.type === 'warning' ? 'bg-red-500' :
                        'bg-yellow-500'
                      }`}>
                        {insight.type === 'strength' ? <CheckCircle className="w-5 h-5 text-white" /> :
                         insight.type === 'opportunity' ? <TrendingUp className="w-5 h-5 text-white" /> :
                         insight.type === 'warning' ? <AlertTriangle className="w-5 h-5 text-white" /> :
                         <Target className="w-5 h-5 text-white" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-white">{insight.title}</h4>
                          <Badge className="text-xs bg-slate-700/50 text-slate-300 border-slate-600">
                            {insight.category}
                          </Badge>
                        </div>
                        <p className="text-slate-300 text-sm">{insight.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            {/* Health Score Trend */}
            <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">Health Score Trend</h3>
                <div className="flex items-center space-x-2">
                  <ArrowUpRight className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 font-medium">+10 points (6 months)</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={healthTrend}>
                  <defs>
                    <linearGradient id="healthGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" domain={[50, 100]} />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#F9FAFB'
                    }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#06B6D4" fill="url(#healthGradient)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </Card>

            {/* Category Trends */}
            <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
              <h3 className="text-xl font-semibold text-white mb-6">Category Performance Over Time</h3>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={healthTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" domain={[50, 100]} />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#F9FAFB'
                    }}
                  />
                  <Line type="monotone" dataKey="budgeting" stroke="#06B6D4" strokeWidth={2} name="Budgeting" />
                  <Line type="monotone" dataKey="savings" stroke="#10B981" strokeWidth={2} name="Savings" />
                  <Line type="monotone" dataKey="debt" stroke="#8B5CF6" strokeWidth={2} name="Debt Mgmt" />
                  <Line type="monotone" dataKey="investments" stroke="#F59E0B" strokeWidth={2} name="Investments" />
                  <Line type="monotone" dataKey="insurance" stroke="#EF4444" strokeWidth={2} name="Insurance" />
                  <Line type="monotone" dataKey="emergency" stroke="#EC4899" strokeWidth={2} name="Emergency" />
                </LineChart>
              </ResponsiveContainer>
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
                  <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl hover:bg-slate-800/70 transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 bg-gradient-to-r ${rec.color} rounded-xl flex items-center justify-center`}>
                          <rec.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white text-lg">{rec.title}</h4>
                          <p className="text-slate-400 text-sm">{rec.category}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={`${
                          rec.priority === 'high' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                          'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                        }`}>
                          {rec.priority} Priority
                        </Badge>
                        <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                          +{rec.potentialImprovement} points
                        </Badge>
                      </div>
                    </div>
                    
                    <p className="text-slate-300 mb-4">{rec.description}</p>
                    
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="text-center">
                        <p className="text-xs text-slate-400">Impact</p>
                        <p className="font-medium text-white">{rec.impact}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-slate-400">Effort</p>
                        <p className="font-medium text-white">{rec.effort}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-slate-400">Timeframe</p>
                        <p className="font-medium text-white">{rec.timeframe}</p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-3">
                      <Button 
                        className="flex-1 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-0"
                      >
                        Start Improvement
                        <ArrowUpRight className="w-4 h-4 ml-1" />
                      </Button>
                      <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                        <Eye className="w-4 h-4 mr-1" />
                        Learn More
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="benchmarks" className="space-y-6">
            <Card className="bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
              <div className="p-6 border-b border-slate-700/50">
                <h3 className="text-xl font-semibold text-white">Financial Health Benchmarks</h3>
                <p className="text-slate-400 text-sm">Compare your metrics against industry standards</p>
              </div>
              <div className="p-6 space-y-6">
                {benchmarks.map((benchmark, index) => (
                  <motion.div
                    key={benchmark.category}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl border border-slate-600/30"
                  >
                    <div className="flex-1">
                      <h4 className="font-medium text-white mb-2">{benchmark.category}</h4>
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <p className="text-xs text-slate-400">Your Value</p>
                          <p className="font-semibold text-white">{benchmark.yourValue}{benchmark.unit}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-slate-400">Benchmark</p>
                          <p className="font-semibold text-slate-300">{benchmark.benchmark}{benchmark.unit}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <Badge className={`${
                        benchmark.status === 'excellent' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
                        benchmark.status === 'good' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                        'bg-red-500/20 text-red-400 border-red-500/30'
                      }`}>
                        {benchmark.status === 'excellent' ? 'Excellent' :
                         benchmark.status === 'good' ? 'Good' : 'Needs Work'}
                      </Badge>
                      <div className="flex items-center mt-2">
                        {benchmark.yourValue > benchmark.benchmark ? (
                          <ArrowUpRight className="w-4 h-4 text-emerald-400 mr-1" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4 text-red-400 mr-1" />
                        )}
                        <span className={`text-sm ${
                          benchmark.yourValue > benchmark.benchmark ? 'text-emerald-400' : 'text-red-400'
                        }`}>
                          {Math.abs(((benchmark.yourValue - benchmark.benchmark) / benchmark.benchmark * 100)).toFixed(0)}%
                        </span>
                      </div>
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