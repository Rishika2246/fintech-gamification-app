import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Calendar, CalendarDays } from '../ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { 
  Plus, 
  Search, 
  Filter, 
  ArrowUpDown, 
  TrendingUp, 
  TrendingDown,
  CreditCard,
  Wallet,
  ShoppingCart,
  Car,
  Home,
  Utensils,
  Coffee,
  Brain,
  Zap,
  Calendar as CalendarIcon,
  Download,
  Upload
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const mockTransactions = [
  {
    id: 1,
    date: '2025-01-15',
    description: 'Grocery Store',
    amount: -85.50,
    category: 'Food & Dining',
    account: 'Checking',
    type: 'expense',
    merchant: 'FreshMart',
    aiConfidence: 95,
    location: 'Mumbai, MH'
  },
  {
    id: 2,
    date: '2025-01-15',
    description: 'Salary Deposit',
    amount: 15000,
    category: 'Income',
    account: 'Checking',
    type: 'income',
    merchant: 'TechCorp Ltd',
    aiConfidence: 100,
    location: 'Direct Deposit'
  },
  {
    id: 3,
    date: '2025-01-14',
    description: 'Coffee Shop',
    amount: -4.50,
    category: 'Food & Dining',
    account: 'Credit Card',
    type: 'expense',
    merchant: 'Cafe Mocha',
    aiConfidence: 88,
    location: 'Delhi, DL'
  },
  {
    id: 4,
    date: '2025-01-14',
    description: 'Uber Ride',
    amount: -12.75,
    category: 'Transportation',
    account: 'Credit Card',
    type: 'expense',
    merchant: 'Uber Technologies',
    aiConfidence: 92,
    location: 'Bangalore, KA'
  },
  {
    id: 5,
    date: '2025-01-13',
    description: 'Netflix Subscription',
    amount: -199,
    category: 'Entertainment',
    account: 'Credit Card',
    type: 'expense',
    merchant: 'Netflix India',
    aiConfidence: 99,
    location: 'Online'
  },
  {
    id: 6,
    date: '2025-01-12',
    description: 'Investment SIP',
    amount: -5000,
    category: 'Investment',
    account: 'Checking',
    type: 'investment',
    merchant: 'Mutual Fund House',
    aiConfidence: 100,
    location: 'Auto-debit'
  }
];

const categoryIcons = {
  'Food & Dining': Utensils,
  'Transportation': Car,
  'Entertainment': Coffee,
  'Investment': TrendingUp,
  'Income': Wallet,
  'Shopping': ShoppingCart,
  'Housing': Home
};

const categoryColors = {
  'Food & Dining': 'from-orange-500 to-red-500',
  'Transportation': 'from-blue-500 to-cyan-500',
  'Entertainment': 'from-purple-500 to-pink-500',
  'Investment': 'from-green-500 to-emerald-500',
  'Income': 'from-emerald-500 to-teal-500',
  'Shopping': 'from-yellow-500 to-orange-500',
  'Housing': 'from-indigo-500 to-purple-500'
};

const spendingTrend = [
  { day: 'Mon', amount: 245 },
  { day: 'Tue', amount: 180 },
  { day: 'Wed', amount: 320 },
  { day: 'Thu', amount: 150 },
  { day: 'Fri', amount: 280 },
  { day: 'Sat', amount: 420 },
  { day: 'Sun', amount: 190 }
];

const categoryBreakdown = [
  { name: 'Food & Dining', value: 850, color: '#F97316' },
  { name: 'Transportation', value: 450, color: '#06B6D4' },
  { name: 'Entertainment', value: 320, color: '#8B5CF6' },
  { name: 'Shopping', value: 280, color: '#EAB308' },
  { name: 'Housing', value: 1200, color: '#6366F1' }
];

export function TransactionTracker() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedAccount, setSelectedAccount] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const filteredTransactions = mockTransactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.merchant.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || transaction.category === selectedCategory;
    const matchesAccount = selectedAccount === 'all' || transaction.account === selectedAccount;
    
    return matchesSearch && matchesCategory && matchesAccount;
  });

  const totalIncome = mockTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = Math.abs(mockTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0));
  const netFlow = totalIncome - totalExpenses;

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
              Smart Transaction Tracker
            </motion.h1>
            <motion.p
              className="text-slate-400 mt-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              AI-powered categorization and insights
            </motion.p>
          </div>
          <motion.div
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
              <Brain className="w-4 h-4 mr-1" />
              AI Categorized: 95%
            </Badge>
            <Button
              onClick={() => setShowAddModal(true)}
              className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-0"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Transaction
            </Button>
          </motion.div>
        </div>

        {/* Filters */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder-slate-400"
            />
          </div>
          
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent className="bg-slate-800 border-slate-700">
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Food & Dining">Food & Dining</SelectItem>
              <SelectItem value="Transportation">Transportation</SelectItem>
              <SelectItem value="Entertainment">Entertainment</SelectItem>
              <SelectItem value="Investment">Investment</SelectItem>
              <SelectItem value="Income">Income</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedAccount} onValueChange={setSelectedAccount}>
            <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
              <SelectValue placeholder="All Accounts" />
            </SelectTrigger>
            <SelectContent className="bg-slate-800 border-slate-700">
              <SelectItem value="all">All Accounts</SelectItem>
              <SelectItem value="Checking">Checking Account</SelectItem>
              <SelectItem value="Credit Card">Credit Card</SelectItem>
              <SelectItem value="Savings">Savings Account</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex space-x-2">
            <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Button>
          </div>
        </motion.div>
      </motion.div>

      <div className="p-6 space-y-8">
        {/* Summary Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="p-6 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-300 text-sm">Total Income</p>
                <p className="text-2xl font-bold text-white">₹{totalIncome.toLocaleString()}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-emerald-400" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/20 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-300 text-sm">Total Expenses</p>
                <p className="text-2xl font-bold text-white">₹{totalExpenses.toLocaleString()}</p>
              </div>
              <TrendingDown className="w-8 h-8 text-red-400" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-cyan-300 text-sm">Net Cash Flow</p>
                <p className={`text-2xl font-bold ${netFlow >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  ₹{netFlow.toLocaleString()}
                </p>
              </div>
              <Wallet className="w-8 h-8 text-cyan-400" />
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
              <h3 className="text-xl font-semibold text-white">Spending Trend</h3>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-32 bg-slate-700/50 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={spendingTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="day" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#F9FAFB'
                  }}
                />
                <Bar dataKey="amount" fill="url(#gradient)" radius={[4, 4, 0, 0]} />
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.3}/>
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
            <h3 className="text-xl font-semibold text-white mb-6">Category Breakdown</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryBreakdown.map((entry, index) => (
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
                />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Transactions List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          <Card className="bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
            <div className="p-6 border-b border-slate-700/50">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white">Recent Transactions</h3>
                <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                  <ArrowUpDown className="w-4 h-4 mr-2" />
                  Sort by {sortBy}
                </Button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <AnimatePresence>
                {filteredTransactions.map((transaction, index) => {
                  const CategoryIcon = categoryIcons[transaction.category] || Wallet;
                  const categoryColor = categoryColors[transaction.category] || 'from-gray-500 to-gray-600';
                  
                  return (
                    <motion.div
                      key={transaction.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 hover:bg-slate-700/50 transition-all duration-200 group"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 bg-gradient-to-r ${categoryColor} rounded-xl flex items-center justify-center`}>
                          <CategoryIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h4 className="font-medium text-white">{transaction.description}</h4>
                            <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 text-xs">
                              <Brain className="w-3 h-3 mr-1" />
                              {transaction.aiConfidence}%
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-400">{transaction.merchant} • {transaction.account}</p>
                          <p className="text-xs text-slate-500">{transaction.location} • {transaction.date}</p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <p className={`text-lg font-semibold ${
                          transaction.amount > 0 ? 'text-emerald-400' : 'text-red-400'
                        }`}>
                          {transaction.amount > 0 ? '+' : ''}₹{Math.abs(transaction.amount).toLocaleString()}
                        </p>
                        <p className="text-sm text-slate-400">{transaction.category}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              
              {filteredTransactions.length === 0 && (
                <div className="text-center py-12">
                  <Search className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400">No transactions found matching your criteria</p>
                </div>
              )}
            </div>
          </Card>
        </motion.div>

        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <Card className="p-6 bg-gradient-to-r from-purple-500/10 via-cyan-500/10 to-teal-500/10 border border-cyan-500/20 backdrop-blur-xl">
            <div className="flex items-center space-x-3 mb-4">
              <Zap className="w-6 h-6 text-cyan-400" />
              <h3 className="text-xl font-semibold text-white">AI Transaction Insights</h3>
              <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                Smart Analysis
              </Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                <h4 className="font-medium text-white mb-2">🎯 Spending Pattern</h4>
                <p className="text-slate-300 text-sm">You tend to spend 40% more on weekends. Consider setting weekend spending alerts to stay within budget.</p>
              </div>
              <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                <h4 className="font-medium text-white mb-2">💡 Cost Optimization</h4>
                <p className="text-slate-300 text-sm">Switch to annual subscriptions to save ₹2,400 yearly. Netflix, Spotify show potential savings.</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}