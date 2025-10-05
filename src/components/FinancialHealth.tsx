import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Heart, 
  Shield, 
  TrendingUp, 
  Target, 
  AlertTriangle, 
  CheckCircle,
  Activity,
  BarChart3,
  PieChart,
  Zap
} from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, AreaChart, Area } from 'recharts';

const healthScore = {
  overall: 82,
  categories: [
    { subject: 'Emergency Fund', score: 90, maxScore: 100, status: 'excellent' },
    { subject: 'Debt Management', score: 78, maxScore: 100, status: 'good' },
    { subject: 'Savings Rate', score: 85, maxScore: 100, status: 'excellent' },
    { subject: 'Investment Diversity', score: 72, maxScore: 100, status: 'good' },
    { subject: 'Credit Health', score: 88, maxScore: 100, status: 'excellent' },
    { subject: 'Budget Adherence', score: 75, maxScore: 100, status: 'good' }
  ]
};

const healthTrend = [
  { month: 'Jan', score: 75, emergency: 70, debt: 80, savings: 78 },
  { month: 'Feb', score: 77, emergency: 75, debt: 82, savings: 80 },
  { month: 'Mar', score: 79, emergency: 78, debt: 78, savings: 82 },
  { month: 'Apr', score: 80, emergency: 85, debt: 76, savings: 83 },
  { month: 'May', score: 81, emergency: 88, debt: 78, savings: 84 },
  { month: 'Jun', score: 82, emergency: 90, debt: 78, savings: 85 }
];

const healthMetrics = [
  {
    title: 'Emergency Fund Ratio',
    current: 6.2,
    target: 6,
    unit: 'months',
    status: 'excellent',
    description: 'Months of expenses covered',
    icon: Shield,
    color: 'from-green-500 to-emerald-600'
  },
  {
    title: 'Debt-to-Income Ratio',
    current: 12,
    target: 20,
    unit: '%',
    status: 'excellent',
    description: 'Percentage of income going to debt',
    icon: TrendingUp,
    color: 'from-blue-500 to-indigo-600'
  },
  {
    title: 'Savings Rate',
    current: 22,
    target: 20,
    unit: '%',
    status: 'excellent',
    description: 'Percentage of income saved',
    icon: Target,
    color: 'from-purple-500 to-purple-600'
  },
  {
    title: 'Credit Utilization',
    current: 15,
    target: 30,
    unit: '%',
    status: 'excellent',
    description: 'Credit card utilization ratio',
    icon: Activity,
    color: 'from-orange-500 to-red-500'
  }
];

const recommendations = [
  {
    category: 'Emergency Fund',
    type: 'achievement',
    title: 'Emergency Fund Goal Achieved!',
    description: 'You have successfully built an emergency fund covering 6.2 months of expenses. This puts you ahead of 90% of people.',
    action: 'Consider investing surplus emergency funds in liquid funds for better returns',
    impact: 'High',
    icon: CheckCircle,
    color: 'from-green-500 to-emerald-600'
  },
  {
    category: 'Investment',
    type: 'improvement',
    title: 'Diversify Your Portfolio',
    description: 'Your investment portfolio could benefit from more international exposure and alternative assets.',
    action: 'Add international equity funds (10%) and REITs (5%) to your portfolio',
    impact: 'Medium',
    icon: PieChart,
    color: 'from-blue-500 to-indigo-600'
  },
  {
    category: 'Budget',
    type: 'warning',
    title: 'Entertainment Spending Alert',
    description: 'Entertainment expenses have increased by 40% this month, affecting your budget adherence score.',
    action: 'Set a monthly entertainment budget limit of ₹8,000',
    impact: 'Medium',
    icon: AlertTriangle,
    color: 'from-yellow-500 to-orange-500'
  },
  {
    category: 'Credit',
    type: 'opportunity',
    title: 'Credit Score Optimization',
    description: 'Your credit utilization is excellent. You could potentially increase your credit limit for better flexibility.',
    action: 'Request credit limit increase on your primary card',
    impact: 'Low',
    icon: TrendingUp,
    color: 'from-purple-500 to-purple-600'
  }
];

const benchmarkComparison = [
  { category: 'Emergency Fund', you: 90, peers: 65, target: 85 },
  { category: 'Debt Management', you: 78, peers: 70, target: 80 },
  { category: 'Savings Rate', you: 85, peers: 60, target: 75 },
  { category: 'Credit Health', you: 88, peers: 75, target: 85 }
];

export function FinancialHealth() {
  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent': return 'text-green-600 bg-green-100';
      case 'good': return 'text-blue-600 bg-blue-100';
      case 'fair': return 'text-yellow-600 bg-yellow-100';
      case 'poor': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 70) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="h-full overflow-auto bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-blue-200 p-6 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-600 rounded-xl flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-blue-900">Financial Health Center</h1>
              <p className="text-blue-600 mt-1">Comprehensive analysis of your financial wellness</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge className={`text-lg px-4 py-2 ${getStatusColor('excellent')}`}>
              <Heart className="w-5 h-5 mr-2" />
              Health Score: {healthScore.overall}/100
            </Badge>
            <Badge className="bg-green-100 text-green-800 border-green-200">
              <CheckCircle className="w-4 h-4 mr-1" />
              Excellent Health
            </Badge>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Health Score Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">Financial Health Radar</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={healthScore.categories}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#64748b' }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
                <Radar
                  name="Your Score"
                  dataKey="score"
                  stroke="#EF4444"
                  fill="#EF4444"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-red-500 to-pink-600 text-white border-0">
            <h3 className="text-lg font-semibold mb-4">Health Score Breakdown</h3>
            <div className="space-y-4">
              {healthScore.categories.map((category, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-red-100">{category.subject}</span>
                    <span className="font-semibold">{category.score}/100</span>
                  </div>
                  <Progress 
                    value={category.score} 
                    className="h-2 bg-red-900/50"
                  />
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Key Health Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {healthMetrics.map((metric, index) => {
            const IconComponent = metric.icon;
            const isGood = metric.unit === '%' ? 
              (metric.title.includes('Debt') || metric.title.includes('Utilization') ? metric.current <= metric.target : metric.current >= metric.target) :
              metric.current >= metric.target;
            
            return (
              <Card key={index} className={`p-6 bg-gradient-to-r ${metric.color} text-white border-0`}>
                <div className="flex items-center justify-between mb-3">
                  <IconComponent className="w-8 h-8 text-white/80" />
                  <Badge className={`${getStatusColor(metric.status)} border-0`}>
                    {metric.status}
                  </Badge>
                </div>
                <h4 className="font-semibold mb-1">{metric.title}</h4>
                <div className="flex items-baseline space-x-2 mb-2">
                  <span className="text-2xl font-bold">{metric.current}</span>
                  <span className="text-lg">{metric.unit}</span>
                  {isGood ? (
                    <CheckCircle className="w-5 h-5 text-green-300" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-yellow-300" />
                  )}
                </div>
                <p className="text-sm opacity-90">{metric.description}</p>
                <p className="text-xs opacity-75 mt-1">Target: {metric.target}{metric.unit}</p>
              </Card>
            );
          })}
        </div>

        {/* Health Trend */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">Financial Health Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={healthTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                formatter={(value, name) => [value, name]}
                labelStyle={{ color: '#1e293b' }}
              />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="score" 
                stroke="#EF4444" 
                fill="#EF4444" 
                fillOpacity={0.3}
                name="Overall Score"
              />
              <Area 
                type="monotone" 
                dataKey="emergency" 
                stroke="#10B981" 
                fill="#10B981" 
                fillOpacity={0.2}
                name="Emergency Fund"
              />
              <Area 
                type="monotone" 
                dataKey="savings" 
                stroke="#3B82F6" 
                fill="#3B82F6" 
                fillOpacity={0.2}
                name="Savings Rate"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Recommendations */}
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-blue-900">Personalized Health Recommendations</h3>
          <div className="grid gap-6">
            {recommendations.map((rec, index) => {
              const IconComponent = rec.icon;
              return (
                <Card key={index} className="p-6 bg-white/80 backdrop-blur-sm border-blue-200 hover:shadow-lg transition-all">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${rec.color} flex items-center justify-center flex-shrink-0`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-blue-900 mb-1">{rec.title}</h4>
                          <p className="text-blue-700 text-sm">{rec.description}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={`${
                            rec.impact === 'High' ? 'bg-red-100 text-red-800' :
                            rec.impact === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {rec.impact} Impact
                          </Badge>
                          <Badge variant="outline" className="border-blue-200 text-blue-700">
                            {rec.category}
                          </Badge>
                        </div>
                      </div>
                      <div className="bg-blue-50 rounded-lg p-3">
                        <p className="text-blue-800 font-medium text-sm">Recommended Action:</p>
                        <p className="text-blue-700 text-sm mt-1">{rec.action}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Peer Comparison */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">How You Compare to Peers</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benchmarkComparison.map((item, index) => (
              <div key={index} className="space-y-3">
                <h4 className="font-medium text-blue-900">{item.category}</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-700">You</span>
                    <span className={`font-medium ${getScoreColor(item.you)}`}>{item.you}</span>
                  </div>
                  <Progress value={item.you} className="h-2" />
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Average</span>
                    <span className="font-medium text-gray-700">{item.peers}</span>
                  </div>
                  <Progress value={item.peers} className="h-2 bg-gray-200" />
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-green-600">Target</span>
                    <span className="font-medium text-green-700">{item.target}</span>
                  </div>
                  <Progress value={item.target} className="h-2 bg-green-100" />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Health Insights */}
        <Card className="p-6 bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-0">
          <h3 className="text-lg font-semibold mb-4">AI Health Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Zap className="w-5 h-5" />
                <h4 className="font-medium">Strength</h4>
              </div>
              <p className="text-sm opacity-90">Your emergency fund and savings rate are exceptional, putting you in the top 10% of your peer group.</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Target className="w-5 h-5" />
                <h4 className="font-medium">Focus Area</h4>
              </div>
              <p className="text-sm opacity-90">Work on diversifying your investment portfolio to improve long-term wealth creation potential.</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="w-5 h-5" />
                <h4 className="font-medium">Prediction</h4>
              </div>
              <p className="text-sm opacity-90">If you maintain current habits, your health score could reach 90+ within 6 months.</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}