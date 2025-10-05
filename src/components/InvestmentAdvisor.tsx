import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  TrendingUp, 
  TrendingDown, 
  PieChart, 
  Target, 
  DollarSign,
  Shield,
  Zap,
  Award,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  Calculator
} from 'lucide-react';
import { PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, AreaChart, Area } from 'recharts';

const portfolioData = [
  { name: 'Large Cap Equity', value: 450000, allocation: 45, target: 40, color: '#3B82F6' },
  { name: 'Mid Cap Equity', value: 200000, allocation: 20, target: 25, color: '#10B981' },
  { name: 'Small Cap Equity', value: 100000, allocation: 10, target: 15, color: '#F59E0B' },
  { name: 'International Equity', value: 50000, allocation: 5, target: 10, color: '#EF4444' },
  { name: 'Debt Funds', value: 150000, allocation: 15, target: 10, color: '#8B5CF6' },
  { name: 'Gold/Commodities', value: 50000, allocation: 5, target: 0, color: '#EC4899' }
];

const performanceData = [
  { month: 'Jan', portfolio: 950000, benchmark: 945000, target: 960000 },
  { month: 'Feb', portfolio: 975000, benchmark: 955000, target: 980000 },
  { month: 'Mar', portfolio: 960000, benchmark: 948000, target: 975000 },
  { month: 'Apr', portfolio: 985000, benchmark: 970000, target: 990000 },
  { month: 'May', portfolio: 1020000, benchmark: 985000, target: 1010000 },
  { month: 'Jun', portfolio: 1000000, benchmark: 975000, target: 1025000 }
];

const investmentRecommendations = [
  {
    fund: 'Axis Bluechip Fund',
    category: 'Large Cap Equity',
    risk: 'Moderate',
    returns: '12.5%',
    rating: 5,
    minInvestment: 5000,
    sipRecommended: 10000,
    reason: 'Consistent performance with low volatility. Perfect for core portfolio allocation.',
    pros: ['Experienced fund manager', 'Diversified holdings', 'Low expense ratio'],
    cons: ['May underperform in bull markets'],
    allocation: 'Increase by 5%'
  },
  {
    fund: 'Mirae Asset Emerging Bluechip',
    category: 'Mid Cap Equity',
    risk: 'High',
    returns: '15.8%',
    rating: 4,
    minInvestment: 5000,
    sipRecommended: 8000,
    reason: 'Strong growth potential with quality mid-cap stocks selection.',
    pros: ['High growth potential', 'Strong research team', 'Good track record'],
    cons: ['Higher volatility', 'Market cap risk'],
    allocation: 'Increase by 10%'
  },
  {
    fund: 'PPFAS Long Term Equity',
    category: 'International Equity',
    risk: 'Moderate',
    returns: '14.2%',
    rating: 4,
    minInvestment: 1000,
    sipRecommended: 5000,
    reason: 'Unique international exposure with currency hedging benefits.',
    pros: ['International diversification', 'Currency hedge', 'Transparent communication'],
    cons: ['Limited track record', 'Complex strategy'],
    allocation: 'New addition - 10%'
  }
];

const riskProfile = {
  risk_score: 7,
  risk_category: 'Moderately Aggressive',
  time_horizon: '15+ years',
  equity_tolerance: 75,
  volatility_comfort: 'Medium-High'
};

const goalBasedInvestments = [
  {
    goal: 'Retirement Planning',
    target: 50000000,
    current: 12500000,
    timeline: '25 years',
    monthlyRequired: 45000,
    currentSip: 35000,
    status: 'On Track',
    recommendation: 'Increase SIP by ₹10,000 to reach target earlier'
  },
  {
    goal: 'Child Education',
    target: 8000000,
    current: 1200000,
    timeline: '12 years',
    monthlyRequired: 28000,
    currentSip: 25000,
    status: 'Slight Delay',
    recommendation: 'Consider aggressive equity funds to bridge the gap'
  },
  {
    goal: 'Emergency Fund',
    target: 900000,
    current: 600000,
    timeline: '2 years',
    monthlyRequired: 12500,
    currentSip: 15000,
    status: 'Ahead',
    recommendation: 'On track, consider liquid funds for better returns'
  }
];

export function InvestmentAdvisor() {
  const [activeTab, setActiveTab] = useState('portfolio');

  const totalValue = portfolioData.reduce((sum, item) => sum + item.value, 0);
  const totalReturns = 125000; // Mock current returns
  const returnsPercent = (totalReturns / (totalValue - totalReturns)) * 100;

  const tabs = [
    { id: 'portfolio', label: 'Portfolio Analysis' },
    { id: 'recommendations', label: 'AI Recommendations' },
    { id: 'goals', label: 'Goal-Based Planning' },
    { id: 'risk', label: 'Risk Assessment' }
  ];

  return (
    <div className="h-full overflow-auto bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-blue-200 p-6 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl flex items-center justify-center">
              <PieChart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-blue-900">Investment Advisor</h1>
              <p className="text-blue-600 mt-1">AI-powered investment guidance and portfolio optimization</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge className="bg-green-100 text-green-800 border-green-200">
              <TrendingUp className="w-4 h-4 mr-1" />
              +{returnsPercent.toFixed(1)}% Returns
            </Badge>
            <Badge className="bg-blue-100 text-blue-800 border-blue-200">
              Portfolio: ₹{(totalValue/100000).toFixed(1)}L
            </Badge>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 mt-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                  : 'text-blue-700 hover:bg-blue-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-6">
        {activeTab === 'portfolio' && (
          <>
            {/* Portfolio Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="p-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100">Total Value</p>
                    <p className="text-2xl font-bold">₹{(totalValue/100000).toFixed(1)}L</p>
                  </div>
                  <DollarSign className="w-12 h-12 text-blue-200" />
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100">Total Returns</p>
                    <p className="text-2xl font-bold">₹{(totalReturns/1000).toFixed(0)}K</p>
                    <p className="text-sm text-green-100">+{returnsPercent.toFixed(1)}%</p>
                  </div>
                  <TrendingUp className="w-12 h-12 text-green-200" />
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100">Monthly SIP</p>
                    <p className="text-2xl font-bold">₹75K</p>
                    <p className="text-sm text-purple-100">Across 8 funds</p>
                  </div>
                  <Target className="w-12 h-12 text-purple-200" />
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100">Risk Score</p>
                    <p className="text-2xl font-bold">{riskProfile.risk_score}/10</p>
                    <p className="text-sm text-orange-100">{riskProfile.risk_category}</p>
                  </div>
                  <Shield className="w-12 h-12 text-orange-200" />
                </div>
              </Card>
            </div>

            {/* Portfolio Allocation */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
                <h3 className="text-lg font-semibold text-blue-900 mb-4">Current vs Target Allocation</h3>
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
                    <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, '']} />
                  </RechartsPie>
                </ResponsiveContainer>
              </Card>

              <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
                <h3 className="text-lg font-semibold text-blue-900 mb-4">Allocation Analysis</h3>
                <div className="space-y-4">
                  {portfolioData.map((item, index) => {
                    const difference = item.allocation - item.target;
                    return (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-blue-900">{item.name}</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-blue-600">{item.allocation}%</span>
                            <span className="text-xs text-gray-500">Target: {item.target}%</span>
                            {difference !== 0 && (
                              <Badge className={`text-xs ${
                                difference > 0 
                                  ? 'bg-orange-100 text-orange-800' 
                                  : 'bg-blue-100 text-blue-800'
                              }`}>
                                {difference > 0 ? '+' : ''}{difference}%
                              </Badge>
                            )}
                          </div>
                        </div>
                        <Progress value={item.allocation} className="h-2" />
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>

            {/* Performance Chart */}
            <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
              <h3 className="text-lg font-semibold text-blue-900 mb-4">Portfolio Performance</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip 
                    formatter={(value, name) => [`₹${(value/100000).toFixed(1)}L`, name]}
                    labelStyle={{ color: '#1e293b' }}
                  />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="portfolio" 
                    stroke="#3B82F6" 
                    fill="#3B82F6" 
                    fillOpacity={0.3}
                    name="Your Portfolio"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="benchmark" 
                    stroke="#10B981" 
                    fill="#10B981" 
                    fillOpacity={0.2}
                    name="Benchmark"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="target" 
                    stroke="#F59E0B" 
                    fill="#F59E0B" 
                    fillOpacity={0.1}
                    strokeDasharray="5 5"
                    name="Target"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Card>
          </>
        )}

        {activeTab === 'recommendations' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-blue-900">AI Investment Recommendations</h2>
              <Badge className="bg-purple-100 text-purple-800 border-purple-200">
                <Zap className="w-4 h-4 mr-1" />
                Powered by ML
              </Badge>
            </div>

            {investmentRecommendations.map((rec, index) => (
              <Card key={index} className="p-6 bg-white/80 backdrop-blur-sm border-blue-200 hover:shadow-lg transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-blue-900">{rec.fund}</h3>
                    <div className="flex items-center space-x-4 mt-2">
                      <Badge className="bg-blue-100 text-blue-800">{rec.category}</Badge>
                      <Badge className={`${
                        rec.risk === 'Low' ? 'bg-green-100 text-green-800' :
                        rec.risk === 'Moderate' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {rec.risk} Risk
                      </Badge>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Award key={i} className={`w-4 h-4 ${
                            i < rec.rating ? 'text-yellow-500' : 'text-gray-300'
                          }`} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">{rec.returns}</p>
                    <p className="text-sm text-blue-600">Annual Returns</p>
                  </div>
                </div>

                <p className="text-blue-700 mb-4">{rec.reason}</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="bg-green-50 rounded-lg p-3">
                    <h4 className="font-medium text-green-800 mb-2">Pros</h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      {rec.pros.map((pro, i) => (
                        <li key={i} className="flex items-center">
                          <CheckCircle className="w-3 h-3 mr-2" />
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-red-50 rounded-lg p-3">
                    <h4 className="font-medium text-red-800 mb-2">Cons</h4>
                    <ul className="text-sm text-red-700 space-y-1">
                      {rec.cons.map((con, i) => (
                        <li key={i} className="flex items-center">
                          <AlertTriangle className="w-3 h-3 mr-2" />
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-3">
                    <h4 className="font-medium text-blue-800 mb-2">Investment Details</h4>
                    <div className="text-sm text-blue-700 space-y-1">
                      <p>Min Investment: ₹{rec.minInvestment.toLocaleString()}</p>
                      <p>Recommended SIP: ₹{rec.sipRecommended.toLocaleString()}</p>
                      <p>Allocation: {rec.allocation}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-blue-200">
                  <p className="text-blue-600 font-medium">{rec.allocation}</p>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" className="border-blue-200 text-blue-700">
                      Learn More
                    </Button>
                    <Button size="sm" className="bg-gradient-to-r from-blue-500 to-blue-600">
                      Start SIP
                    </Button>
                  </div>
                </div>
              </Card>
            ))}

            {/* Market Insights */}
            <Card className="p-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-0">
              <h3 className="text-lg font-semibold mb-4">Market Insights & Timing</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-medium mb-2">Current Market Sentiment</h4>
                  <p className="text-sm opacity-90">Markets are in a correction phase. Good time for systematic investments and value picking.</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-medium mb-2">Rebalancing Alert</h4>
                  <p className="text-sm opacity-90">Your equity allocation is 5% higher than target. Consider profit booking and rebalancing.</p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'goals' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-blue-900">Goal-Based Investment Planning</h2>
            
            {goalBasedInvestments.map((goal, index) => {
              const progress = (goal.current / goal.target) * 100;
              const shortfall = goal.monthlyRequired - goal.currentSip;
              
              return (
                <Card key={index} className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-blue-900">{goal.goal}</h3>
                      <p className="text-blue-600">Target: ₹{(goal.target/100000).toFixed(1)}L in {goal.timeline}</p>
                    </div>
                    <Badge className={`${
                      goal.status === 'On Track' ? 'bg-green-100 text-green-800' :
                      goal.status === 'Ahead' ? 'bg-blue-100 text-blue-800' :
                      'bg-orange-100 text-orange-800'
                    }`}>
                      {goal.status}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div className="bg-blue-50 rounded-lg p-3">
                      <p className="text-sm text-blue-600">Current Value</p>
                      <p className="text-lg font-bold text-blue-900">₹{(goal.current/100000).toFixed(1)}L</p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-3">
                      <p className="text-sm text-green-600">Required Monthly</p>
                      <p className="text-lg font-bold text-green-900">₹{goal.monthlyRequired.toLocaleString()}</p>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-3">
                      <p className="text-sm text-purple-600">Current SIP</p>
                      <p className="text-lg font-bold text-purple-900">₹{goal.currentSip.toLocaleString()}</p>
                    </div>
                    <div className="bg-orange-50 rounded-lg p-3">
                      <p className="text-sm text-orange-600">Gap</p>
                      <p className={`text-lg font-bold ${shortfall > 0 ? 'text-red-900' : 'text-green-900'}`}>
                        {shortfall > 0 ? `₹${shortfall.toLocaleString()}` : 'Surplus'}
                      </p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-blue-700">Progress to Goal</span>
                      <span className="font-medium text-blue-900">{progress.toFixed(1)}%</span>
                    </div>
                    <Progress value={progress} className="h-3" />
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-medium text-blue-900 mb-2">AI Recommendation</h4>
                    <p className="text-blue-700 text-sm">{goal.recommendation}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {activeTab === 'risk' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-blue-900">Risk Assessment & Profile</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-0">
                <h3 className="text-lg font-semibold mb-4">Your Risk Profile</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Risk Score</span>
                    <span className="text-2xl font-bold">{riskProfile.risk_score}/10</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Category</span>
                    <span className="font-semibold">{riskProfile.risk_category}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Time Horizon</span>
                    <span className="font-semibold">{riskProfile.time_horizon}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Equity Tolerance</span>
                    <span className="font-semibold">{riskProfile.equity_tolerance}%</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
                <h3 className="text-lg font-semibold text-blue-900 mb-4">Risk Metrics</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Portfolio Volatility</span>
                      <span className="font-medium">12.5%</span>
                    </div>
                    <Progress value={62.5} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Sharpe Ratio</span>
                      <span className="font-medium">1.8</span>
                    </div>
                    <Progress value={90} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Maximum Drawdown</span>
                      <span className="font-medium">-15.2%</span>
                    </div>
                    <Progress value={25} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Beta (Market Risk)</span>
                      <span className="font-medium">0.95</span>
                    </div>
                    <Progress value={95} className="h-2" />
                  </div>
                </div>
              </Card>
            </div>

            <Card className="p-6 bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-0">
              <h3 className="text-lg font-semibold mb-4">Risk Management Insights</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-medium mb-2">Diversification</h4>
                  <p className="text-sm opacity-90">Your portfolio is well-diversified across asset classes, reducing concentration risk.</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-medium mb-2">Volatility Alert</h4>
                  <p className="text-sm opacity-90">Current volatility is within acceptable range for your risk profile.</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-medium mb-2">Recommendation</h4>
                  <p className="text-sm opacity-90">Consider adding more international equity for better risk-adjusted returns.</p>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}