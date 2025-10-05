import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Target, 
  CreditCard, 
  PiggyBank,
  AlertTriangle,
  CheckCircle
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
  { month: 'Jan', amount: 220000 },
  { month: 'Feb', amount: 225000 },
  { month: 'Mar', amount: 230000 },
  { month: 'Apr', amount: 235000 },
  { month: 'May', amount: 240000 },
  { month: 'Jun', amount: 245000 }
];

const expenseBreakdown = [
  { name: 'Housing', value: 5000, color: '#3B82F6' },
  { name: 'Food', value: 2500, color: '#10B981' },
  { name: 'Transportation', value: 1800, color: '#F59E0B' },
  { name: 'Utilities', value: 1200, color: '#EF4444' },
  { name: 'Entertainment', value: 1000, color: '#8B5CF6' },
  { name: 'Other', value: 1000, color: '#6B7280' }
];

const monthlyFlow = [
  { month: 'Jan', income: 15000, expenses: 12800, savings: 2200 },
  { month: 'Feb', income: 15000, expenses: 12600, savings: 2400 },
  { month: 'Mar', income: 15000, expenses: 12400, savings: 2600 },
  { month: 'Apr', income: 15000, expenses: 12300, savings: 2700 },
  { month: 'May', income: 15000, expenses: 12200, savings: 2800 },
  { month: 'Jun', income: 15000, expenses: 12500, savings: 2500 }
];

export function Dashboard() {
  return (
    <div className="h-full overflow-auto bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-blue-200 p-6 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-blue-900">Financial Dashboard</h1>
            <p className="text-blue-600 mt-1">Welcome back! Here's your financial overview</p>
          </div>
          <div className="flex items-center space-x-4">
            <Badge className="bg-green-100 text-green-800 border-green-200">
              <CheckCircle className="w-4 h-4 mr-1" />
              Account Verified
            </Badge>
            <Badge className="bg-blue-100 text-blue-800 border-blue-200">
              Credit Score: {mockData.creditScore}
            </Badge>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">Net Worth</p>
                <p className="text-2xl font-bold">₹{mockData.netWorth.toLocaleString()}</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span className="text-sm">+5.2% this month</span>
                </div>
              </div>
              <DollarSign className="w-12 h-12 text-blue-200" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Monthly Income</p>
                <p className="text-2xl font-bold">₹{mockData.monthlyIncome.toLocaleString()}</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span className="text-sm">Steady income</span>
                </div>
              </div>
              <TrendingUp className="w-12 h-12 text-green-200" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100">Monthly Expenses</p>
                <p className="text-2xl font-bold">₹{mockData.monthlyExpenses.toLocaleString()}</p>
                <div className="flex items-center mt-2">
                  <TrendingDown className="w-4 h-4 mr-1" />
                  <span className="text-sm">-2.3% vs last month</span>
                </div>
              </div>
              <CreditCard className="w-12 h-12 text-orange-200" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100">Savings Rate</p>
                <p className="text-2xl font-bold">{mockData.savingsRate}%</p>
                <div className="flex items-center mt-2">
                  <Target className="w-4 h-4 mr-1" />
                  <span className="text-sm">Above target!</span>
                </div>
              </div>
              <PiggyBank className="w-12 h-12 text-purple-200" />
            </div>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Net Worth Trend */}
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">Net Worth Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={wealthTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  formatter={(value) => [`₹${value.toLocaleString()}`, 'Net Worth']}
                  labelStyle={{ color: '#1e293b' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#3B82F6" 
                  fill="url(#colorGradient)" 
                />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          {/* Expense Breakdown */}
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">Expense Breakdown</h3>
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
                <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, '']} />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Monthly Cash Flow */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">Monthly Cash Flow</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyFlow}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                formatter={(value, name) => [`₹${value.toLocaleString()}`, name]}
                labelStyle={{ color: '#1e293b' }}
              />
              <Legend />
              <Line type="monotone" dataKey="income" stroke="#10B981" strokeWidth={3} name="Income" />
              <Line type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={3} name="Expenses" />
              <Line type="monotone" dataKey="savings" stroke="#3B82F6" strokeWidth={3} name="Savings" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Financial Goals Progress */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
            <h4 className="font-semibold text-blue-900 mb-3">Emergency Fund</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>₹45,000 / ₹60,000</span>
                <span className="text-blue-600">75%</span>
              </div>
              <Progress value={75} className="h-2" />
              <p className="text-xs text-blue-600">₹15,000 remaining</p>
            </div>
          </Card>

          <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
            <h4 className="font-semibold text-blue-900 mb-3">House Down Payment</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>₹2,50,000 / ₹5,00,000</span>
                <span className="text-blue-600">50%</span>
              </div>
              <Progress value={50} className="h-2" />
              <p className="text-xs text-blue-600">₹2,50,000 remaining</p>
            </div>
          </Card>

          <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
            <h4 className="font-semibold text-blue-900 mb-3">Retirement Fund</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>₹8,50,000 / ₹25,00,000</span>
                <span className="text-blue-600">34%</span>
              </div>
              <Progress value={34} className="h-2" />
              <p className="text-xs text-blue-600">₹16,50,000 remaining</p>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button className="p-4 bg-blue-50 hover:bg-blue-100 rounded-xl border border-blue-200 transition-colors">
              <TrendingUp className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-blue-900">Add Transaction</p>
            </button>
            <button className="p-4 bg-green-50 hover:bg-green-100 rounded-xl border border-green-200 transition-colors">
              <Target className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-green-900">Set New Goal</p>
            </button>
            <button className="p-4 bg-purple-50 hover:bg-purple-100 rounded-xl border border-purple-200 transition-colors">
              <PiggyBank className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-purple-900">Investment Advice</p>
            </button>
            <button className="p-4 bg-orange-50 hover:bg-orange-100 rounded-xl border border-orange-200 transition-colors">
              <AlertTriangle className="w-6 h-6 text-orange-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-orange-900">Budget Alert</p>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}