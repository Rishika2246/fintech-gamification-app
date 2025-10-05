import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { 
  Plus, 
  Target, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle, 
  Calendar,
  PiggyBank,
  Home,
  Car,
  GraduationCap,
  Plane,
  Heart
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const budgetCategories = [
  { name: 'Housing', budgeted: 25000, spent: 23500, color: '#3B82F6', icon: Home },
  { name: 'Food & Dining', budgeted: 15000, spent: 16800, color: '#10B981', icon: PiggyBank },
  { name: 'Transportation', budgeted: 8000, spent: 7200, color: '#F59E0B', icon: Car },
  { name: 'Utilities', budgeted: 6000, spent: 5800, color: '#EF4444', icon: Home },
  { name: 'Entertainment', budgeted: 5000, spent: 6200, color: '#8B5CF6', icon: Heart },
  { name: 'Healthcare', budgeted: 4000, spent: 2800, color: '#EC4899', icon: Heart },
  { name: 'Shopping', budgeted: 7000, spent: 8500, color: '#06B6D4', icon: PiggyBank }
];

const financialGoals = [
  {
    id: 1,
    title: 'Emergency Fund',
    target: 300000,
    current: 225000,
    deadline: '2025-06-30',
    priority: 'High',
    category: 'Safety',
    icon: PiggyBank,
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 2,
    title: 'House Down Payment',
    target: 1500000,
    current: 750000,
    deadline: '2026-12-31',
    priority: 'High',
    category: 'Investment',
    icon: Home,
    color: 'from-green-500 to-green-600'
  },
  {
    id: 3,
    title: 'Dream Car',
    target: 800000,
    current: 320000,
    deadline: '2025-12-31',
    priority: 'Medium',
    category: 'Lifestyle',
    icon: Car,
    color: 'from-orange-500 to-orange-600'
  },
  {
    id: 4,
    title: 'Education Fund',
    target: 500000,
    current: 180000,
    deadline: '2027-06-30',
    priority: 'Medium',
    category: 'Education',
    icon: GraduationCap,
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 5,
    title: 'World Tour',
    target: 250000,
    current: 85000,
    deadline: '2025-10-15',
    priority: 'Low',
    category: 'Travel',
    icon: Plane,
    color: 'from-teal-500 to-teal-600'
  }
];

const monthlyBudgetData = [
  { month: 'Jan', budgeted: 70000, spent: 68500 },
  { month: 'Feb', budgeted: 70000, spent: 71200 },
  { month: 'Mar', budgeted: 70000, spent: 69800 },
  { month: 'Apr', budgeted: 70000, spent: 72500 },
  { month: 'May', budgeted: 70000, spent: 70300 },
  { month: 'Jun', budgeted: 70000, spent: 70800 }
];

export function BudgetGoals() {
  const [activeTab, setActiveTab] = useState('budget');

  const totalBudgeted = budgetCategories.reduce((sum, cat) => sum + cat.budgeted, 0);
  const totalSpent = budgetCategories.reduce((sum, cat) => sum + cat.spent, 0);
  const budgetUtilization = (totalSpent / totalBudgeted) * 100;

  return (
    <div className="h-full overflow-auto bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-blue-200 p-6 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-blue-900">Budget & Goals</h1>
            <p className="text-blue-600 mt-1">Track your spending and achieve your financial goals</p>
          </div>
          <div className="flex items-center space-x-4">
            <Badge className={`${
              budgetUtilization > 100 
                ? 'bg-red-100 text-red-800 border-red-200' 
                : budgetUtilization > 90
                ? 'bg-yellow-100 text-yellow-800 border-yellow-200'
                : 'bg-green-100 text-green-800 border-green-200'
            }`}>
              Budget: {budgetUtilization.toFixed(1)}%
            </Badge>
            <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Goal
            </Button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-4 mt-6">
          <button
            onClick={() => setActiveTab('budget')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'budget'
                ? 'bg-blue-500 text-white shadow-lg'
                : 'text-blue-700 hover:bg-blue-100'
            }`}
          >
            Monthly Budget
          </button>
          <button
            onClick={() => setActiveTab('goals')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'goals'
                ? 'bg-blue-500 text-white shadow-lg'
                : 'text-blue-700 hover:bg-blue-100'
            }`}
          >
            Financial Goals
          </button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {activeTab === 'budget' && (
          <>
            {/* Budget Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100">Total Budgeted</p>
                    <p className="text-2xl font-bold">₹{totalBudgeted.toLocaleString()}</p>
                  </div>
                  <Target className="w-12 h-12 text-blue-200" />
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100">Total Spent</p>
                    <p className="text-2xl font-bold">₹{totalSpent.toLocaleString()}</p>
                  </div>
                  <TrendingUp className="w-12 h-12 text-orange-200" />
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100">Remaining</p>
                    <p className="text-2xl font-bold">₹{(totalBudgeted - totalSpent).toLocaleString()}</p>
                  </div>
                  <PiggyBank className="w-12 h-12 text-green-200" />
                </div>
              </Card>
            </div>

            {/* Budget Categories */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
                <h3 className="text-lg font-semibold text-blue-900 mb-4">Budget Categories</h3>
                <div className="space-y-4">
                  {budgetCategories.map((category, index) => {
                    const percentage = (category.spent / category.budgeted) * 100;
                    const IconComponent = category.icon;
                    
                    return (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                              <IconComponent className="w-4 h-4 text-blue-600" />
                            </div>
                            <span className="font-medium text-blue-900">{category.name}</span>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-blue-900">
                              ₹{category.spent.toLocaleString()} / ₹{category.budgeted.toLocaleString()}
                            </p>
                            <p className={`text-sm ${
                              percentage > 100 ? 'text-red-600' : 
                              percentage > 90 ? 'text-yellow-600' : 'text-green-600'
                            }`}>
                              {percentage.toFixed(1)}%
                            </p>
                          </div>
                        </div>
                        <Progress 
                          value={Math.min(percentage, 100)} 
                          className={`h-2 ${
                            percentage > 100 ? 'bg-red-100' : 
                            percentage > 90 ? 'bg-yellow-100' : 'bg-green-100'
                          }`}
                        />
                        {percentage > 100 && (
                          <div className="flex items-center space-x-2 text-red-600">
                            <AlertCircle className="w-4 h-4" />
                            <span className="text-sm">Over budget by ₹{(category.spent - category.budgeted).toLocaleString()}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </Card>

              <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
                <h3 className="text-lg font-semibold text-blue-900 mb-4">Spending Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={budgetCategories}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      dataKey="spent"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {budgetCategories.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, 'Spent']} />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Monthly Trend */}
            <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
              <h3 className="text-lg font-semibold text-blue-900 mb-4">Monthly Budget Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyBudgetData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip 
                    formatter={(value, name) => [`₹${value.toLocaleString()}`, name]}
                    labelStyle={{ color: '#1e293b' }}
                  />
                  <Legend />
                  <Bar dataKey="budgeted" fill="#3B82F6" name="Budgeted" />
                  <Bar dataKey="spent" fill="#EF4444" name="Spent" />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Budget Insights */}
            <Card className="p-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-0">
              <h3 className="text-lg font-semibold mb-4">AI Budget Insights</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-medium mb-2">Overspending Alert</h4>
                  <p className="text-sm opacity-90">You're 12% over budget in Food & Dining. Consider meal planning to save ₹2,000 this month.</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-medium mb-2">Savings Opportunity</h4>
                  <p className="text-sm opacity-90">Healthcare is 30% under budget. Consider allocating surplus to Emergency Fund.</p>
                </div>
              </div>
            </Card>
          </>
        )}

        {activeTab === 'goals' && (
          <>
            {/* Goals Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="p-6 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white border-0">
                <div className="text-center">
                  <p className="text-emerald-100">Active Goals</p>
                  <p className="text-3xl font-bold">{financialGoals.length}</p>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
                <div className="text-center">
                  <p className="text-blue-100">Total Target</p>
                  <p className="text-3xl font-bold">₹{(financialGoals.reduce((sum, goal) => sum + goal.target, 0) / 100000).toFixed(1)}L</p>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
                <div className="text-center">
                  <p className="text-purple-100">Total Saved</p>
                  <p className="text-3xl font-bold">₹{(financialGoals.reduce((sum, goal) => sum + goal.current, 0) / 100000).toFixed(1)}L</p>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
                <div className="text-center">
                  <p className="text-orange-100">Avg Progress</p>
                  <p className="text-3xl font-bold">
                    {(financialGoals.reduce((sum, goal) => sum + (goal.current / goal.target), 0) / financialGoals.length * 100).toFixed(0)}%
                  </p>
                </div>
              </Card>
            </div>

            {/* Goals List */}
            <div className="grid gap-6">
              {financialGoals.map((goal) => {
                const progress = (goal.current / goal.target) * 100;
                const remaining = goal.target - goal.current;
                const daysLeft = Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24));
                const monthlyRequired = remaining / (daysLeft / 30);
                const IconComponent = goal.icon;

                return (
                  <Card key={goal.id} className="p-6 bg-white/80 backdrop-blur-sm border-blue-200 hover:shadow-lg transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${goal.color} flex items-center justify-center`}>
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-blue-900">{goal.title}</h3>
                          <div className="flex items-center space-x-4 mt-1">
                            <Badge className={`${
                              goal.priority === 'High' ? 'bg-red-100 text-red-800' :
                              goal.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {goal.priority} Priority
                            </Badge>
                            <Badge variant="outline" className="border-blue-200 text-blue-700">
                              {goal.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-blue-900">₹{(goal.current / 100000).toFixed(1)}L</p>
                        <p className="text-blue-600">of ₹{(goal.target / 100000).toFixed(1)}L</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-blue-700">Progress</span>
                          <span className="font-medium text-blue-900">{progress.toFixed(1)}%</span>
                        </div>
                        <Progress value={progress} className="h-3" />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div className="bg-blue-50 rounded-lg p-3">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4 text-blue-600" />
                            <span className="text-blue-700">Deadline</span>
                          </div>
                          <p className="font-medium text-blue-900 mt-1">{goal.deadline}</p>
                          <p className="text-blue-600 text-xs">{daysLeft} days left</p>
                        </div>

                        <div className="bg-orange-50 rounded-lg p-3">
                          <div className="flex items-center space-x-2">
                            <Target className="w-4 h-4 text-orange-600" />
                            <span className="text-orange-700">Remaining</span>
                          </div>
                          <p className="font-medium text-orange-900 mt-1">₹{remaining.toLocaleString()}</p>
                        </div>

                        <div className="bg-green-50 rounded-lg p-3">
                          <div className="flex items-center space-x-2">
                            <TrendingUp className="w-4 h-4 text-green-600" />
                            <span className="text-green-700">Monthly Need</span>
                          </div>
                          <p className="font-medium text-green-900 mt-1">₹{monthlyRequired.toFixed(0)}</p>
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-2">
                        <div className="flex items-center space-x-2">
                          {progress >= 100 ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : progress >= 75 ? (
                            <TrendingUp className="w-5 h-5 text-blue-600" />
                          ) : (
                            <AlertCircle className="w-5 h-5 text-orange-600" />
                          )}
                          <span className={`text-sm font-medium ${
                            progress >= 100 ? 'text-green-600' :
                            progress >= 75 ? 'text-blue-600' : 'text-orange-600'
                          }`}>
                            {progress >= 100 ? 'Goal Achieved!' :
                             progress >= 75 ? 'On Track' : 'Needs Attention'}
                          </span>
                        </div>
                        <Button size="sm" className="bg-gradient-to-r from-blue-500 to-blue-600">
                          Add Contribution
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Goal Insights */}
            <Card className="p-6 bg-gradient-to-r from-teal-500 to-cyan-600 text-white border-0">
              <h3 className="text-lg font-semibold mb-4">Goal Achievement Insights</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-medium mb-2">Priority Recommendation</h4>
                  <p className="text-sm opacity-90">Focus on Emergency Fund completion. You're only ₹75,000 away from this critical goal.</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-medium mb-2">Optimization Tip</h4>
                  <p className="text-sm opacity-90">Consider increasing SIP by ₹2,000/month to achieve House Down Payment 6 months earlier.</p>
                </div>
              </div>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}