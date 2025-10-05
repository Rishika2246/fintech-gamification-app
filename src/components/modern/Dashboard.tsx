import React from 'react';
import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Target, 
  CreditCard, 
  PiggyBank,
  AlertTriangle,
  CheckCircle,
  Zap,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';

const mockData = {
  netWorth: 245000,
  monthlyIncome: 15000,
  monthlyExpenses: 12500,
  savingsRate: 16.7,
  totalSavings: 85000,
  investments: 160000,
  debts: 45000,
  creditScore: 750
};

const wealthTrend = [
  { month: 'Jan', amount: 220000, income: 15000, expenses: 12800 },
  { month: 'Feb', amount: 225000, income: 15000, expenses: 12600 },
  { month: 'Mar', amount: 230000, income: 15000, expenses: 12400 },
  { month: 'Apr', amount: 235000, income: 15000, expenses: 12300 },
  { month: 'May', amount: 240000, income: 15000, expenses: 12200 },
  { month: 'Jun', amount: 245000, income: 15000, expenses: 12500 }
];

const expenseBreakdown = [
  { name: 'Housing', value: 5000, color: '#06B6D4' },
  { name: 'Food', value: 2500, color: '#10B981' },
  { name: 'Transport', value: 1800, color: '#8B5CF6' },
  { name: 'Utilities', value: 1200, color: '#F59E0B' },
  { name: 'Entertainment', value: 1000, color: '#EF4444' },
  { name: 'Other', value: 1000, color: '#6B7280' }
];

const quickActions = [
  { icon: TrendingUp, label: 'Add Transaction', color: 'from-cyan-500 to-teal-500' },
  { icon: Target, label: 'Set New Goal', color: 'from-emerald-500 to-green-500' },
  { icon: PiggyBank, label: 'Investment Advice', color: 'from-purple-500 to-violet-500' },
  { icon: Eye, label: 'Budget Review', color: 'from-orange-500 to-red-500' }
];

export function Dashboard() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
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
        <div className="flex items-center justify-between">
          <div>
            <motion.h1
              className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              Financial Command Center
            </motion.h1>
            <motion.p
              className="text-slate-400 mt-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              Welcome back! Here's your financial overview
            </motion.p>
          </div>
          <motion.div
            className="flex items-center space-x-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
              <CheckCircle className="w-4 h-4 mr-1" />
              Account Verified
            </Badge>
            <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
              Credit Score: {mockData.creditScore}
            </Badge>
          </motion.div>
        </div>
      </motion.div>

      <div className="p-6 space-y-8">
        {/* Key Metrics */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <Card className="p-6 bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-500/20 backdrop-blur-xl hover:from-cyan-500/20 hover:to-teal-500/20 transition-all duration-300 group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-cyan-300 text-sm">Net Worth</p>
                  <p className="text-2xl font-bold text-white">₹{mockData.netWorth.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    <ArrowUpRight className="w-4 h-4 mr-1 text-emerald-400" />
                    <span className="text-sm text-emerald-400">+5.2% this month</span>
                  </div>
                </div>
                <motion.div
                  className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-xl flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <DollarSign className="w-6 h-6 text-white" />
                </motion.div>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="p-6 bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/20 backdrop-blur-xl hover:from-emerald-500/20 hover:to-green-500/20 transition-all duration-300 group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-300 text-sm">Monthly Income</p>
                  <p className="text-2xl font-bold text-white">₹{mockData.monthlyIncome.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="w-4 h-4 mr-1 text-emerald-400" />
                    <span className="text-sm text-emerald-400">Steady income</span>
                  </div>
                </div>
                <motion.div
                  className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <TrendingUp className="w-6 h-6 text-white" />
                </motion.div>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="p-6 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 backdrop-blur-xl hover:from-orange-500/20 hover:to-red-500/20 transition-all duration-300 group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-300 text-sm">Monthly Expenses</p>
                  <p className="text-2xl font-bold text-white">₹{mockData.monthlyExpenses.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    <ArrowDownRight className="w-4 h-4 mr-1 text-emerald-400" />
                    <span className="text-sm text-emerald-400">-2.3% vs last month</span>
                  </div>
                </div>
                <motion.div
                  className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <CreditCard className="w-6 h-6 text-white" />
                </motion.div>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="p-6 bg-gradient-to-r from-purple-500/10 to-violet-500/10 border border-purple-500/20 backdrop-blur-xl hover:from-purple-500/20 hover:to-violet-500/20 transition-all duration-300 group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-300 text-sm">Savings Rate</p>
                  <p className="text-2xl font-bold text-white">{mockData.savingsRate}%</p>
                  <div className="flex items-center mt-2">
                    <Target className="w-4 h-4 mr-1 text-emerald-400" />
                    <span className="text-sm text-emerald-400">Above target!</span>
                  </div>
                </div>
                <motion.div
                  className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-xl flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <PiggyBank className="w-6 h-6 text-white" />
                </motion.div>
              </div>
            </Card>
          </motion.div>
        </motion.div>

        {/* Charts Row */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">Wealth Growth Trend</h3>
                <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                  <Sparkles className="w-3 h-3 mr-1" />
                  AI Powered
                </Badge>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={wealthTrend}>
                  <defs>
                    <linearGradient id="wealthGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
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
                    formatter={(value) => [`₹${value.toLocaleString()}`, 'Net Worth']}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="amount" 
                    stroke="#06B6D4" 
                    fill="url(#wealthGradient)"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">Expense Distribution</h3>
                <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                  <Eye className="w-4 h-4 mr-2" />
                  Details
                </Button>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={expenseBreakdown}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {expenseBreakdown.map((entry, index) => (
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
                    formatter={(value) => [`₹${value.toLocaleString()}`, '']} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>
        </motion.div>

        {/* Goals Progress */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-white">Emergency Fund</h4>
                <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                  75%
                </Badge>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300">₹45,000 / ₹60,000</span>
                  <span className="text-emerald-400 font-medium">₹15,000 left</span>
                </div>
                <Progress value={75} className="h-3 bg-slate-700" />
              </div>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-white">House Down Payment</h4>
                <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                  50%
                </Badge>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300">₹2,50,000 / ₹5,00,000</span>
                  <span className="text-cyan-400 font-medium">₹2,50,000 left</span>
                </div>
                <Progress value={50} className="h-3 bg-slate-700" />
              </div>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-white">Retirement Fund</h4>
                <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                  34%
                </Badge>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300">₹8,50,000 / ₹25,00,000</span>
                  <span className="text-purple-400 font-medium">₹16,50,000 left</span>
                </div>
                <Progress value={34} className="h-3 bg-slate-700" />
              </div>
            </Card>
          </motion.div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6 }}
        >
          <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
            <h3 className="text-xl font-semibold text-white mb-6">Quick Actions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <button className={`w-full p-4 bg-gradient-to-r ${action.color} rounded-xl text-white hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 group`}>
                    <action.icon className="w-6 h-6 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                    <p className="font-medium">{action.label}</p>
                  </button>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* AI Insights */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.8 }}
        >
          <Card className="p-6 bg-gradient-to-r from-purple-500/10 via-cyan-500/10 to-teal-500/10 border border-cyan-500/20 backdrop-blur-xl">
            <div className="flex items-center space-x-3 mb-4">
              <Zap className="w-6 h-6 text-cyan-400" />
              <h3 className="text-xl font-semibold text-white">AI Financial Insights</h3>
              <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                Powered by ML
              </Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <h4 className="font-medium text-white mb-2">💡 Smart Savings Tip</h4>
                <p className="text-slate-300 text-sm">You can save an additional ₹3,500/month by optimizing subscription services and dining expenses. Your current trend shows 15% overspending in entertainment.</p>
              </motion.div>
              <motion.div
                className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <h4 className="font-medium text-white mb-2">📈 Investment Opportunity</h4>
                <p className="text-slate-300 text-sm">Based on your risk profile, consider increasing SIP by ₹2,000 in mid-cap equity funds. Market conditions are favorable for 10-15% additional returns.</p>
              </motion.div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}