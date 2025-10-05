import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  Brain, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Lightbulb, 
  MessageSquare,
  Send,
  BarChart3,
  PieChart,
  Target,
  Shield,
  Zap,
  Eye
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const predictiveData = [
  { month: 'Jul', predicted: 72000, actual: 70800, income: 75000 },
  { month: 'Aug', predicted: 73500, actual: null, income: 75000 },
  { month: 'Sep', predicted: 71200, actual: null, income: 75000 },
  { month: 'Oct', predicted: 74800, actual: null, income: 77000 },
  { month: 'Nov', predicted: 72600, actual: null, income: 77000 },
  { month: 'Dec', predicted: 76200, actual: null, income: 80000 }
];

const financialHealthScore = {
  overall: 78,
  categories: [
    { subject: 'Savings Rate', score: 85, maxScore: 100 },
    { subject: 'Debt Management', score: 72, maxScore: 100 },
    { subject: 'Investment Diversity', score: 68, maxScore: 100 },
    { subject: 'Emergency Fund', score: 80, maxScore: 100 },
    { subject: 'Budget Adherence', score: 75, maxScore: 100 },
    { subject: 'Credit Health', score: 88, maxScore: 100 }
  ]
};

const aiInsights = [
  {
    type: 'optimization',
    title: 'Savings Optimization Opportunity',
    description: 'Analysis shows you can increase savings by ₹3,500/month by optimizing recurring subscriptions and dining expenses.',
    impact: 'High',
    confidence: 92,
    action: 'Review and cancel unused subscriptions',
    icon: Lightbulb,
    color: 'from-yellow-500 to-orange-500'
  },
  {
    type: 'prediction',
    title: 'Investment Portfolio Rebalancing',
    description: 'Your equity allocation is 15% higher than optimal for your risk profile. Consider rebalancing to reduce volatility.',
    impact: 'Medium',
    confidence: 87,
    action: 'Rebalance portfolio allocation',
    icon: BarChart3,
    color: 'from-blue-500 to-indigo-500'
  },
  {
    type: 'alert',
    title: 'Spending Pattern Change Detected',
    description: 'Entertainment expenses increased 40% this month. This could impact your savings goal achievement timeline.',
    impact: 'Medium',
    confidence: 95,
    action: 'Set entertainment spending limits',
    icon: AlertTriangle,
    color: 'from-red-500 to-pink-500'
  },
  {
    type: 'opportunity',
    title: 'Tax Optimization Strategy',
    description: 'You can save ₹18,000 in taxes by maximizing Section 80C investments before March.',
    impact: 'High',
    confidence: 98,
    action: 'Increase ELSS investments',
    icon: Shield,
    color: 'from-green-500 to-emerald-500'
  }
];

const anomalyDetection = [
  { date: '2024-12-10', transaction: 'Large ATM Withdrawal', amount: 15000, risk: 'Medium', status: 'Verified' },
  { date: '2024-12-08', transaction: 'Unusual Merchant', amount: 2500, risk: 'Low', status: 'Under Review' },
  { date: '2024-12-05', transaction: 'High-Value Online Purchase', amount: 25000, risk: 'Low', status: 'Verified' }
];

export function AIAnalytics() {
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    {
      type: 'ai',
      message: 'Hello! I\'m your AI financial assistant. Ask me anything about your finances, investment strategies, or spending patterns.'
    }
  ]);

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;

    setChatHistory(prev => [...prev, { type: 'user', message: chatMessage }]);
    
    // Simulate AI response
    setTimeout(() => {
      const responses = [
        'Based on your spending pattern, I recommend setting up an automatic transfer of ₹5,000 to your emergency fund every month.',
        'Your investment portfolio shows good diversification. However, consider increasing your international equity exposure to 15% for better risk-adjusted returns.',
        'I notice your dining expenses have increased. Cooking at home 3 more times per week could save you ₹8,000 monthly.',
        'Your debt-to-income ratio is healthy at 12%. You could consider increasing your EMI by ₹2,000 to save ₹45,000 in interest over the loan tenure.'
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setChatHistory(prev => [...prev, { type: 'ai', message: randomResponse }]);
    }, 1000);

    setChatMessage('');
  };

  return (
    <div className="h-full overflow-auto bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-blue-200 p-6 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-blue-900">AI Analytics Engine</h1>
              <p className="text-blue-600 mt-1">Intelligent insights powered by advanced machine learning</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge className="bg-green-100 text-green-800 border-green-200">
              <Zap className="w-4 h-4 mr-1" />
              AI Active
            </Badge>
            <Badge className="bg-blue-100 text-blue-800 border-blue-200">
              Confidence: 91%
            </Badge>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Financial Health Score */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-blue-900">Financial Health Score</h3>
              <div className="text-right">
                <p className="text-3xl font-bold text-blue-900">{financialHealthScore.overall}</p>
                <p className="text-blue-600">out of 100</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <RadarChart data={financialHealthScore.categories}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#64748b' }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-0">
            <h3 className="text-lg font-semibold mb-4">AI Chat Assistant</h3>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 h-64 overflow-y-auto mb-4 space-y-3">
              {chatHistory.map((chat, index) => (
                <div key={index} className={`flex ${chat.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-3/4 p-3 rounded-lg ${
                    chat.type === 'user' 
                      ? 'bg-white/30 text-white' 
                      : 'bg-white text-gray-800'
                  }`}>
                    <p className="text-sm">{chat.message}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex space-x-2">
              <Input
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask about your finances..."
                className="bg-white/20 border-white/30 text-white placeholder-white/70"
              />
              <Button 
                onClick={handleSendMessage}
                className="bg-white text-indigo-600 hover:bg-gray-100"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </div>

        {/* Predictive Analytics */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">Predictive Spending Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={predictiveData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                formatter={(value, name) => [`₹${value?.toLocaleString()}`, name]}
                labelStyle={{ color: '#1e293b' }}
              />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="income" 
                stackId="1"
                stroke="#10B981" 
                fill="#10B981" 
                fillOpacity={0.3}
                name="Predicted Income"
              />
              <Area 
                type="monotone" 
                dataKey="predicted" 
                stackId="2"
                stroke="#3B82F6" 
                fill="#3B82F6" 
                fillOpacity={0.3}
                strokeDasharray="5 5"
                name="Predicted Expenses"
              />
              <Area 
                type="monotone" 
                dataKey="actual" 
                stackId="2"
                stroke="#EF4444" 
                fill="#EF4444" 
                fillOpacity={0.5}
                name="Actual Expenses"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* AI Insights */}
        <div className="grid gap-6">
          <h3 className="text-lg font-semibold text-blue-900">Personalized AI Insights</h3>
          {aiInsights.map((insight, index) => {
            const IconComponent = insight.icon;
            return (
              <Card key={index} className="p-6 bg-white/80 backdrop-blur-sm border-blue-200 hover:shadow-lg transition-all">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${insight.color} flex items-center justify-center flex-shrink-0`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-blue-900 mb-1">{insight.title}</h4>
                        <p className="text-blue-700 text-sm">{insight.description}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={`${
                          insight.impact === 'High' ? 'bg-red-100 text-red-800' :
                          insight.impact === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {insight.impact} Impact
                        </Badge>
                        <Badge variant="outline" className="border-blue-200 text-blue-700">
                          {insight.confidence}% confident
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-blue-600 text-sm font-medium">
                        Recommended Action: {insight.action}
                      </p>
                      <Button size="sm" className="bg-gradient-to-r from-blue-500 to-blue-600">
                        Take Action
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Anomaly Detection */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-blue-900">Anomaly Detection & Fraud Monitoring</h3>
            <Badge className="bg-green-100 text-green-800 border-green-200">
              <Eye className="w-4 h-4 mr-1" />
              All Clear
            </Badge>
          </div>
          <div className="space-y-4">
            {anomalyDetection.map((anomaly, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${
                    anomaly.risk === 'High' ? 'bg-red-500' :
                    anomaly.risk === 'Medium' ? 'bg-yellow-500' :
                    'bg-green-500'
                  }`} />
                  <div>
                    <p className="font-medium text-blue-900">{anomaly.transaction}</p>
                    <p className="text-sm text-blue-600">{anomaly.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-blue-900">₹{anomaly.amount.toLocaleString()}</p>
                  <div className="flex items-center space-x-2">
                    <Badge className={`${
                      anomaly.risk === 'High' ? 'bg-red-100 text-red-800' :
                      anomaly.risk === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {anomaly.risk} Risk
                    </Badge>
                    <Badge variant="outline" className={`border-blue-200 ${
                      anomaly.status === 'Verified' ? 'text-green-700' : 'text-blue-700'
                    }`}>
                      {anomaly.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Explainable AI Report */}
        <Card className="p-6 bg-gradient-to-r from-teal-500 to-cyan-600 text-white border-0">
          <h3 className="text-lg font-semibold mb-4">Model Explainability & Transparency</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-medium mb-2">Data Sources</h4>
              <p className="text-sm opacity-90">Transaction history, bank statements, investment portfolios, and spending patterns</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-medium mb-2">Model Performance</h4>
              <p className="text-sm opacity-90">91% accuracy on spending predictions, 87% on investment recommendations</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-medium mb-2">Bias Mitigation</h4>
              <p className="text-sm opacity-90">Regular fairness audits ensure unbiased recommendations across all user segments</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}