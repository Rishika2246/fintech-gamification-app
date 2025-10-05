import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  TrendingUp, 
  TrendingDown,
  ShoppingCart,
  Car,
  Home,
  Utensils,
  Gamepad,
  Heart,
  Smartphone,
  Coffee
} from 'lucide-react';

const mockTransactions = [
  {
    id: '1',
    date: '2024-12-15',
    description: 'Grocery Shopping - Fresh Mart',
    category: 'Food & Dining',
    amount: -2500,
    type: 'expense',
    icon: ShoppingCart,
    merchant: 'Fresh Mart',
    paymentMethod: 'Credit Card'
  },
  {
    id: '2',
    date: '2024-12-14',
    description: 'Salary Credit',
    category: 'Income',
    amount: 75000,
    type: 'income',
    icon: TrendingUp,
    merchant: 'Tech Corp Ltd',
    paymentMethod: 'Bank Transfer'
  },
  {
    id: '3',
    date: '2024-12-13',
    description: 'Uber Ride to Airport',
    category: 'Transportation',
    amount: -850,
    type: 'expense',
    icon: Car,
    merchant: 'Uber',
    paymentMethod: 'Digital Wallet'
  },
  {
    id: '4',
    date: '2024-12-12',
    description: 'Electricity Bill Payment',
    category: 'Utilities',
    amount: -3200,
    type: 'expense',
    icon: Home,
    merchant: 'State Electricity Board',
    paymentMethod: 'Net Banking'
  },
  {
    id: '5',
    date: '2024-12-11',
    description: 'Restaurant Dinner',
    category: 'Food & Dining',
    amount: -1800,
    type: 'expense',
    icon: Utensils,
    merchant: 'Fine Dine Restaurant',
    paymentMethod: 'Credit Card'
  },
  {
    id: '6',
    date: '2024-12-10',
    description: 'Investment SIP',
    category: 'Investments',
    amount: -10000,
    type: 'investment',
    icon: TrendingUp,
    merchant: 'Mutual Fund House',
    paymentMethod: 'Auto Debit'
  },
  {
    id: '7',
    date: '2024-12-09',
    description: 'Gaming Subscription',
    category: 'Entertainment',
    amount: -799,
    type: 'expense',
    icon: Gamepad,
    merchant: 'Gaming Platform',
    paymentMethod: 'Credit Card'
  },
  {
    id: '8',
    date: '2024-12-08',
    description: 'Health Insurance Premium',
    category: 'Insurance',
    amount: -4500,
    type: 'expense',
    icon: Heart,
    merchant: 'Health Insurance Co',
    paymentMethod: 'Net Banking'
  }
];

const categories = [
  'All Categories',
  'Food & Dining',
  'Transportation',
  'Utilities',
  'Entertainment',
  'Shopping',
  'Healthcare',
  'Insurance',
  'Income',
  'Investments'
];

export function TransactionTracker() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedPeriod, setSelectedPeriod] = useState('This Month');

  const filteredTransactions = mockTransactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.merchant.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All Categories' || transaction.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const totalIncome = mockTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = mockTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const totalInvestments = mockTransactions
    .filter(t => t.type === 'investment')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  return (
    <div className="h-full overflow-auto bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-blue-200 p-6 sticky top-0 z-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-blue-900">Transaction Tracker</h1>
            <p className="text-blue-600 mt-1">Monitor and analyze your financial transactions</p>
          </div>
          <div className="flex items-center space-x-4">
            <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Transaction
            </Button>
            <Button variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Total Income</p>
                <p className="text-2xl font-bold">₹{totalIncome.toLocaleString()}</p>
                <p className="text-sm text-green-100 mt-1">This month</p>
              </div>
              <TrendingUp className="w-12 h-12 text-green-200" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-red-500 to-red-600 text-white border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100">Total Expenses</p>
                <p className="text-2xl font-bold">₹{totalExpenses.toLocaleString()}</p>
                <p className="text-sm text-red-100 mt-1">This month</p>
              </div>
              <TrendingDown className="w-12 h-12 text-red-200" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100">Investments</p>
                <p className="text-2xl font-bold">₹{totalInvestments.toLocaleString()}</p>
                <p className="text-sm text-purple-100 mt-1">This month</p>
              </div>
              <TrendingUp className="w-12 h-12 text-purple-200" />
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-400" />
                <Input
                  placeholder="Search transactions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-blue-200 focus:ring-blue-500"
                />
              </div>
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full lg:w-48 border-blue-200">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-full lg:w-48 border-blue-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="This Week">This Week</SelectItem>
                <SelectItem value="This Month">This Month</SelectItem>
                <SelectItem value="Last Month">Last Month</SelectItem>
                <SelectItem value="Last 3 Months">Last 3 Months</SelectItem>
                <SelectItem value="This Year">This Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Transactions List */}
        <Card className="bg-white/80 backdrop-blur-sm border-blue-200">
          <div className="p-6 border-b border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900">Recent Transactions</h3>
            <p className="text-blue-600 text-sm">Showing {filteredTransactions.length} transactions</p>
          </div>
          <div className="space-y-0">
            {filteredTransactions.map((transaction, index) => {
              const IconComponent = transaction.icon;
              return (
                <div
                  key={transaction.id}
                  className={`p-6 flex items-center justify-between hover:bg-blue-50 transition-colors ${
                    index !== filteredTransactions.length - 1 ? 'border-b border-blue-100' : ''
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      transaction.type === 'income' 
                        ? 'bg-green-100 text-green-600'
                        : transaction.type === 'investment'
                        ? 'bg-purple-100 text-purple-600'
                        : 'bg-red-100 text-red-600'
                    }`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-medium text-blue-900">{transaction.description}</h4>
                      <div className="flex items-center space-x-3 mt-1">
                        <span className="text-sm text-blue-600">{transaction.merchant}</span>
                        <Badge variant="outline" className="text-xs border-blue-200 text-blue-700">
                          {transaction.category}
                        </Badge>
                        <span className="text-xs text-blue-500">{transaction.paymentMethod}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${
                      transaction.type === 'income' 
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}>
                      {transaction.type === 'income' ? '+' : ''}₹{Math.abs(transaction.amount).toLocaleString()}
                    </p>
                    <p className="text-sm text-blue-500">{transaction.date}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* AI Insights */}
        <Card className="p-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-0">
          <h3 className="text-lg font-semibold mb-4">AI Transaction Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-medium mb-2">Spending Pattern</h4>
              <p className="text-sm opacity-90">You spent 15% more on dining this week. Consider cooking at home to save ₹2,000/month.</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-medium mb-2">Unusual Activity</h4>
              <p className="text-sm opacity-90">Detected 3 new merchants this week. All transactions appear legitimate.</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}