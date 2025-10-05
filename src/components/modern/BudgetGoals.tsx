import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { 
  Target, 
  Plus, 
  TrendingUp, 
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  PiggyBank,
  Home,
  Car,
  Plane,
  GraduationCap,
  Heart,
  Shield,
  Zap,
  Calendar,
  Edit,
  Trash2
} from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const mockBudgets = [
  {
    id: 1,
    category: 'Food & Dining',
    allocated: 8000,
    spent: 6500,
    period: 'monthly',
    icon: '🍽️',
    color: 'from-orange-500 to-red-500',
    trend: '+5%'
  },
  {
    id: 2,
    category: 'Transportation',
    allocated: 3000,
    spent: 2750,
    period: 'monthly',
    icon: '🚗',
    color: 'from-blue-500 to-cyan-500',
    trend: '-2%'
  },
  {
    id: 3,
    category: 'Entertainment',
    allocated: 2000,
    spent: 2100,
    period: 'monthly',
    icon: '🎬',
    color: 'from-purple-500 to-pink-500',
    trend: '+15%'
  },
  {
    id: 4,
    category: 'Shopping',
    allocated: 5000,
    spent: 3200,
    period: 'monthly',
    icon: '🛍️',
    color: 'from-yellow-500 to-orange-500',
    trend: '-10%'
  }
];

const mockGoals = [
  {
    id: 1,
    title: 'Emergency Fund',
    description: '6 months of expenses saved',
    targetAmount: 180000,
    currentAmount: 135000,
    targetDate: '2025-12-31',
    category: 'Emergency',
    icon: Shield,
    color: 'from-emerald-500 to-teal-500',
    priority: 'high',
    monthlyContribution: 7500
  },
  {
    id: 2,
    title: 'House Down Payment',
    description: 'Save for dream home down payment',
    targetAmount: 500000,
    currentAmount: 250000,
    targetDate: '2026-06-30',
    category: 'Housing',
    icon: Home,
    color: 'from-blue-500 to-cyan-500',
    priority: 'high',
    monthlyContribution: 15000
  },
  {
    id: 3,
    title: 'Vacation to Europe',
    description: 'Two-week European tour',
    targetAmount: 150000,
    currentAmount: 45000,
    targetDate: '2025-08-15',
    category: 'Travel',
    icon: Plane,
    color: 'from-purple-500 to-pink-500',
    priority: 'medium',
    monthlyContribution: 8000
  },
  {
    id: 4,
    title: 'New Car',
    description: 'Upgrade to electric vehicle',
    targetAmount: 800000,
    currentAmount: 120000,
    targetDate: '2026-03-31',
    category: 'Transportation',
    icon: Car,
    color: 'from-green-500 to-emerald-500',
    priority: 'medium',
    monthlyContribution: 12000
  }
];

const budgetProgress = [
  { month: 'Oct', planned: 18000, actual: 17500 },
  { month: 'Nov', planned: 18000, actual: 19200 },
  { month: 'Dec', planned: 18000, actual: 16800 },
  { month: 'Jan', planned: 18000, actual: 18500 }
];

const spendingByCategory = [
  { name: 'Food & Dining', value: 6500, budget: 8000, color: '#F97316' },
  { name: 'Transportation', value: 2750, budget: 3000, color: '#06B6D4' },
  { name: 'Entertainment', value: 2100, budget: 2000, color: '#8B5CF6' },
  { name: 'Shopping', value: 3200, budget: 5000, color: '#EAB308' },
  { name: 'Utilities', value: 1500, budget: 2000, color: '#10B981' }
];

export function BudgetGoals() {
  const [activeTab, setActiveTab] = useState('budgets');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');

  const totalBudget = mockBudgets.reduce((sum, budget) => sum + budget.allocated, 0);
  const totalSpent = mockBudgets.reduce((sum, budget) => sum + budget.spent, 0);
  const budgetUtilization = (totalSpent / totalBudget) * 100;

  const totalGoalTarget = mockGoals.reduce((sum, goal) => sum + goal.targetAmount, 0);
  const totalGoalProgress = mockGoals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const overallGoalProgress = (totalGoalProgress / totalGoalTarget) * 100;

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
              Budget & Goals Manager
            </motion.h1>
            <motion.p
              className="text-slate-400 mt-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              Smart budgeting and goal tracking
            </motion.p>
          </div>
          <motion.div
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Badge className={`${budgetUtilization > 85 ? 'bg-red-500/20 text-red-400 border-red-500/30' : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'}`}>
              Budget: {budgetUtilization.toFixed(1)}% used
            </Badge>
            <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-0">
                  <Plus className="w-4 h-4 mr-2" />
                  Add {activeTab === 'budgets' ? 'Budget' : 'Goal'}
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-slate-800 border-slate-700 text-white">
                <DialogHeader>
                  <DialogTitle>Create New {activeTab === 'budgets' ? 'Budget' : 'Goal'}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <Input placeholder="Title" className="bg-slate-700 border-slate-600" />
                  <Input placeholder="Amount" type="number" className="bg-slate-700 border-slate-600" />
                  <Select>
                    <SelectTrigger className="bg-slate-700 border-slate-600">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      <SelectItem value="food">Food & Dining</SelectItem>
                      <SelectItem value="transport">Transportation</SelectItem>
                      <SelectItem value="entertainment">Entertainment</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600">
                    Create {activeTab === 'budgets' ? 'Budget' : 'Goal'}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </motion.div>
        </div>

        {/* Tab Navigation */}
        <motion.div
          className="flex space-x-1 bg-slate-700/50 p-1 rounded-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <button
            onClick={() => setActiveTab('budgets')}
            className={`flex-1 px-6 py-3 rounded-lg transition-all duration-200 font-medium ${
              activeTab === 'budgets' 
                ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-lg' 
                : 'text-slate-300 hover:text-white hover:bg-slate-600/50'
            }`}
          >
            <Target className="w-4 h-4 inline mr-2" />
            Budgets
          </button>
          <button
            onClick={() => setActiveTab('goals')}
            className={`flex-1 px-6 py-3 rounded-lg transition-all duration-200 font-medium ${
              activeTab === 'goals' 
                ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-lg' 
                : 'text-slate-300 hover:text-white hover:bg-slate-600/50'
            }`}
          >
            <PiggyBank className="w-4 h-4 inline mr-2" />
            Goals
          </button>
        </motion.div>
      </motion.div>

      <div className="p-6 space-y-8">
        <AnimatePresence mode="wait">
          {activeTab === 'budgets' && (
            <motion.div
              key="budgets"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Budget Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-500/20 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-cyan-300 text-sm">Total Budget</p>
                      <p className="text-2xl font-bold text-white">₹{totalBudget.toLocaleString()}</p>
                    </div>
                    <DollarSign className="w-8 h-8 text-cyan-400" />
                  </div>
                </Card>

                <Card className="p-6 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-300 text-sm">Total Spent</p>
                      <p className="text-2xl font-bold text-white">₹{totalSpent.toLocaleString()}</p>
                    </div>
                    <TrendingDown className="w-8 h-8 text-orange-400" />
                  </div>
                </Card>

                <Card className="p-6 bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/20 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-emerald-300 text-sm">Remaining</p>
                      <p className="text-2xl font-bold text-white">₹{(totalBudget - totalSpent).toLocaleString()}</p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-emerald-400" />
                  </div>
                </Card>
              </div>

              {/* Budget Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
                  <h3 className="text-xl font-semibold text-white mb-6">Budget vs Actual Spending</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={spendingByCategory}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: '#1F2937',
                          border: '1px solid #374151',
                          borderRadius: '8px',
                          color: '#F9FAFB'
                        }}
                      />
                      <Bar dataKey="budget" fill="#64748B" name="Budget" radius={[2, 2, 0, 0]} />
                      <Bar dataKey="value" fill="#06B6D4" name="Spent" radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>

                <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
                  <h3 className="text-xl font-semibold text-white mb-6">Monthly Trend</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={budgetProgress}>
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
                      <Line type="monotone" dataKey="planned" stroke="#64748B" strokeWidth={2} name="Planned" />
                      <Line type="monotone" dataKey="actual" stroke="#06B6D4" strokeWidth={2} name="Actual" />
                    </LineChart>
                  </ResponsiveContainer>
                </Card>
              </div>

              {/* Budget Categories */}
              <Card className="bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
                <div className="p-6 border-b border-slate-700/50">
                  <h3 className="text-xl font-semibold text-white">Budget Categories</h3>
                </div>
                <div className="p-6 space-y-6">
                  {mockBudgets.map((budget, index) => {
                    const percentUsed = (budget.spent / budget.allocated) * 100;
                    const isOverBudget = percentUsed > 100;
                    
                    return (
                      <motion.div
                        key={budget.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/30"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className={`w-12 h-12 bg-gradient-to-r ${budget.color} rounded-xl flex items-center justify-center text-xl`}>
                              {budget.icon}
                            </div>
                            <div>
                              <h4 className="font-medium text-white">{budget.category}</h4>
                              <p className="text-sm text-slate-400">
                                ₹{budget.spent.toLocaleString()} of ₹{budget.allocated.toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Badge className={`${isOverBudget ? 'bg-red-500/20 text-red-400 border-red-500/30' : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'}`}>
                              {budget.trend}
                            </Badge>
                            <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                              <Edit className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-slate-300">{percentUsed.toFixed(1)}% used</span>
                            <span className={`font-medium ${isOverBudget ? 'text-red-400' : 'text-emerald-400'}`}>
                              ₹{(budget.allocated - budget.spent).toLocaleString()} remaining
                            </span>
                          </div>
                          <Progress 
                            value={Math.min(percentUsed, 100)} 
                            className={`h-3 ${isOverBudget ? 'bg-red-500/20' : 'bg-slate-700'}`}
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'goals' && (
            <motion.div
              key="goals"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Goals Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-300 text-sm">Total Goal Value</p>
                      <p className="text-2xl font-bold text-white">₹{(totalGoalTarget / 100000).toFixed(1)}L</p>
                    </div>
                    <Target className="w-8 h-8 text-purple-400" />
                  </div>
                </Card>

                <Card className="p-6 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-emerald-300 text-sm">Progress</p>
                      <p className="text-2xl font-bold text-white">{overallGoalProgress.toFixed(1)}%</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-emerald-400" />
                  </div>
                </Card>

                <Card className="p-6 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-cyan-300 text-sm">Active Goals</p>
                      <p className="text-2xl font-bold text-white">{mockGoals.length}</p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-cyan-400" />
                  </div>
                </Card>
              </div>

              {/* Goals Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {mockGoals.map((goal, index) => {
                  const progress = (goal.currentAmount / goal.targetAmount) * 100;
                  const monthsRemaining = Math.ceil((goal.targetAmount - goal.currentAmount) / goal.monthlyContribution);
                  const GoalIcon = goal.icon;
                  
                  return (
                    <motion.div
                      key={goal.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl hover:bg-slate-800/70 transition-all duration-300">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className={`w-12 h-12 bg-gradient-to-r ${goal.color} rounded-xl flex items-center justify-center`}>
                              <GoalIcon className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-white">{goal.title}</h4>
                              <p className="text-sm text-slate-400">{goal.description}</p>
                            </div>
                          </div>
                          <Badge className={`${
                            goal.priority === 'high' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                            goal.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                            'bg-green-500/20 text-green-400 border-green-500/30'
                          }`}>
                            {goal.priority}
                          </Badge>
                        </div>

                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-slate-300 text-sm">Progress</span>
                            <span className="text-white font-medium">{progress.toFixed(1)}%</span>
                          </div>
                          <Progress value={progress} className="h-3 bg-slate-700" />
                          
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-slate-400">Current</p>
                              <p className="text-white font-medium">₹{goal.currentAmount.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-slate-400">Target</p>
                              <p className="text-white font-medium">₹{goal.targetAmount.toLocaleString()}</p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
                            <div className="flex items-center space-x-2 text-sm text-slate-400">
                              <Calendar className="w-4 h-4" />
                              <span>{monthsRemaining} months left</span>
                            </div>
                            <div className="flex space-x-2">
                              <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline" className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          <Card className="p-6 bg-gradient-to-r from-purple-500/10 via-cyan-500/10 to-teal-500/10 border border-cyan-500/20 backdrop-blur-xl">
            <div className="flex items-center space-x-3 mb-4">
              <Zap className="w-6 h-6 text-cyan-400" />
              <h3 className="text-xl font-semibold text-white">Smart Budget Insights</h3>
              <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                AI Powered
              </Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                <h4 className="font-medium text-white mb-2">💰 Budget Optimization</h4>
                <p className="text-slate-300 text-sm">
                  You're consistently under budget in Shopping but over in Entertainment. 
                  Consider reallocating ₹1,000 from Shopping to Entertainment for better balance.
                </p>
              </div>
              <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                <h4 className="font-medium text-white mb-2">🎯 Goal Achievement</h4>
                <p className="text-slate-300 text-sm">
                  Increase your Emergency Fund contribution by ₹2,500/month to reach your goal 3 months earlier. 
                  Your current savings rate allows for this adjustment.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}