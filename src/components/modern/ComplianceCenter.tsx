import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Shield, 
  Lock, 
  FileText, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Download,
  Upload,
  Database,
  Fingerprint,
  Key,
  Globe,
  Award,
  Bell,
  Calendar,
  Filter,
  Search,
  Settings,
  UserCheck,
  ShieldCheck,
  FileCheck,
  AlertCircle,
  Zap
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const complianceScore = {
  overall: 92,
  categories: {
    dataPrivacy: 95,
    security: 89,
    regulatory: 94,
    auditTrail: 88,
    riskManagement: 93
  }
};

const complianceChecks = [
  {
    id: 1,
    category: 'Data Privacy',
    title: 'GDPR Compliance',
    description: 'Personal data processing and consent management',
    status: 'compliant',
    lastCheck: '2025-01-10',
    nextReview: '2025-04-10',
    score: 95,
    requirements: ['Data encryption', 'Consent tracking', 'Right to deletion', 'Data portability']
  },
  {
    id: 2,
    category: 'Security',
    title: 'ISO 27001 Standards',
    description: 'Information security management system',
    status: 'compliant',
    lastCheck: '2025-01-08',
    nextReview: '2025-03-08',
    score: 89,
    requirements: ['Access controls', 'Incident response', 'Risk assessment', 'Security awareness']
  },
  {
    id: 3,
    category: 'Regulatory',
    title: 'PCI DSS Compliance',
    description: 'Payment card industry data security standards',
    status: 'compliant',
    lastCheck: '2025-01-05',
    nextReview: '2025-02-05',
    score: 94,
    requirements: ['Secure network', 'Cardholder data protection', 'Vulnerability management', 'Monitoring']
  },
  {
    id: 4,
    category: 'Audit Trail',
    title: 'SOX Compliance',
    description: 'Sarbanes-Oxley Act financial reporting',
    status: 'warning',
    lastCheck: '2025-01-03',
    nextReview: '2025-01-20',
    score: 88,
    requirements: ['Internal controls', 'Financial reporting', 'Documentation', 'Management assessment']
  }
];

const auditLogs = [
  {
    id: 1,
    timestamp: '2025-01-15 14:32:18',
    action: 'User Login',
    user: 'john.doe@company.com',
    resource: 'Financial Dashboard',
    riskLevel: 'low',
    location: 'Mumbai, India',
    status: 'success'
  },
  {
    id: 2,
    timestamp: '2025-01-15 14:28:45',
    action: 'Data Export',
    user: 'sarah.smith@company.com',
    resource: 'Transaction Reports',
    riskLevel: 'medium',
    location: 'Delhi, India',
    status: 'success'
  },
  {
    id: 3,
    timestamp: '2025-01-15 14:15:22',
    action: 'Permission Change',
    user: 'admin@company.com',
    resource: 'User Management',
    riskLevel: 'high',
    location: 'Bangalore, India',
    status: 'success'
  },
  {
    id: 4,
    timestamp: '2025-01-15 13:58:11',
    action: 'Failed Login Attempt',
    user: 'unknown@suspicious.com',
    resource: 'System Access',
    riskLevel: 'high',
    location: 'Unknown',
    status: 'blocked'
  }
];

const riskAssessments = [
  {
    id: 1,
    title: 'Data Breach Risk',
    category: 'Cybersecurity',
    probability: 'Low',
    impact: 'High',
    riskScore: 35,
    status: 'monitored',
    lastAssessment: '2025-01-10',
    mitigations: ['Multi-factor authentication', 'Regular security training', 'Encrypted data storage']
  },
  {
    id: 2,
    title: 'Regulatory Changes',
    category: 'Compliance',
    probability: 'Medium',
    impact: 'Medium',
    riskScore: 45,
    status: 'active',
    lastAssessment: '2025-01-08',
    mitigations: ['Regulatory monitoring', 'Legal consultation', 'Policy updates']
  },
  {
    id: 3,
    title: 'Third-party Vendor Risk',
    category: 'Operational',
    probability: 'Medium',
    impact: 'High',
    riskScore: 55,
    status: 'review_required',
    lastAssessment: '2025-01-05',
    mitigations: ['Vendor assessments', 'Contract reviews', 'Performance monitoring']
  }
];

const complianceTrend = [
  { month: 'Jul', overall: 88, privacy: 90, security: 85, regulatory: 89, audit: 82, risk: 90 },
  { month: 'Aug', overall: 89, privacy: 91, security: 86, regulatory: 90, audit: 84, risk: 91 },
  { month: 'Sep', overall: 90, privacy: 92, security: 87, regulatory: 91, audit: 85, risk: 92 },
  { month: 'Oct', overall: 91, privacy: 93, security: 88, regulatory: 92, audit: 86, risk: 92 },
  { month: 'Nov', overall: 91, privacy: 94, security: 88, regulatory: 93, audit: 87, risk: 93 },
  { month: 'Dec', overall: 92, privacy: 95, security: 89, regulatory: 94, audit: 88, risk: 93 }
];

const alertsData = [
  { type: 'Critical', count: 2, color: '#EF4444' },
  { type: 'Warning', count: 8, color: '#F59E0B' },
  { type: 'Info', count: 15, color: '#06B6D4' },
  { type: 'Resolved', count: 45, color: '#10B981' }
];

export function ComplianceCenter() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedTimeframe, setSelectedTimeframe] = useState('6months');

  const getRiskColor = (score) => {
    if (score <= 30) return 'text-emerald-400';
    if (score <= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'compliant': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'warning': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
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
              🛡️ Compliance & Security Center
            </motion.h1>
            <motion.p
              className="text-slate-400 mt-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              Comprehensive compliance monitoring and risk management
            </motion.p>
          </div>
          <motion.div
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
              <ShieldCheck className="w-4 h-4 mr-1" />
              Compliance Score: {complianceScore.overall}%
            </Badge>
            <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
              <CheckCircle className="w-4 h-4 mr-1" />
              {complianceChecks.filter(c => c.status === 'compliant').length}/{complianceChecks.length} Compliant
            </Badge>
          </motion.div>
        </div>

        {/* Compliance Overview Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-5 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {Object.entries(complianceScore.categories).map(([category, score], index) => (
            <Card key={category} className="p-4 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl text-center">
              <div className="flex items-center justify-center mb-2">
                {category === 'dataPrivacy' && <Database className="w-5 h-5 text-cyan-400" />}
                {category === 'security' && <Lock className="w-5 h-5 text-emerald-400" />}
                {category === 'regulatory' && <FileText className="w-5 h-5 text-purple-400" />}
                {category === 'auditTrail' && <Eye className="w-5 h-5 text-orange-400" />}
                {category === 'riskManagement' && <Shield className="w-5 h-5 text-red-400" />}
              </div>
              <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">
                {category.replace(/([A-Z])/g, ' $1').trim()}
              </p>
              <p className="text-lg font-bold text-white">{score}%</p>
            </Card>
          ))}
        </motion.div>
      </motion.div>

      <div className="p-6">
        {/* Tabs Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-slate-800/50 border border-slate-700/50">
            <TabsTrigger value="overview" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-teal-500">
              <Shield className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="compliance" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-teal-500">
              <FileCheck className="w-4 h-4 mr-2" />
              Compliance
            </TabsTrigger>
            <TabsTrigger value="audit" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-teal-500">
              <Eye className="w-4 h-4 mr-2" />
              Audit Logs
            </TabsTrigger>
            <TabsTrigger value="risks" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-teal-500">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Risk Assessment
            </TabsTrigger>
            <TabsTrigger value="reports" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-teal-500">
              <FileText className="w-4 h-4 mr-2" />
              Reports
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="p-6 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-emerald-300 text-sm">Active Policies</p>
                    <p className="text-2xl font-bold text-white">24</p>
                  </div>
                  <FileText className="w-8 h-8 text-emerald-400" />
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-cyan-300 text-sm">Security Events</p>
                    <p className="text-2xl font-bold text-white">127</p>
                  </div>
                  <ShieldCheck className="w-8 h-8 text-cyan-400" />
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-300 text-sm">Risk Score</p>
                    <p className="text-2xl font-bold text-white">Low</p>
                  </div>
                  <AlertTriangle className="w-8 h-8 text-purple-400" />
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-300 text-sm">Pending Reviews</p>
                    <p className="text-2xl font-bold text-white">3</p>
                  </div>
                  <Clock className="w-8 h-8 text-orange-400" />
                </div>
              </Card>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
                <h3 className="text-xl font-semibold text-white mb-6">Compliance Trend</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={complianceTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" domain={[80, 100]} />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#F9FAFB'
                      }}
                    />
                    <Line type="monotone" dataKey="overall" stroke="#06B6D4" strokeWidth={3} name="Overall" />
                    <Line type="monotone" dataKey="privacy" stroke="#10B981" strokeWidth={2} name="Privacy" />
                    <Line type="monotone" dataKey="security" stroke="#8B5CF6" strokeWidth={2} name="Security" />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
                <h3 className="text-xl font-semibold text-white mb-6">Alert Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={alertsData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      dataKey="count"
                      label={({ type, count }) => `${type}: ${count}`}
                    >
                      {alertsData.map((entry, index) => (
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
            </div>
          </TabsContent>

          <TabsContent value="compliance" className="space-y-6">
            <div className="space-y-6">
              {complianceChecks.map((check, index) => (
                <motion.div
                  key={check.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          check.status === 'compliant' ? 'bg-emerald-500' :
                          check.status === 'warning' ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}>
                          {check.status === 'compliant' ? <CheckCircle className="w-6 h-6 text-white" /> :
                           check.status === 'warning' ? <AlertTriangle className="w-6 h-6 text-white" /> :
                           <AlertCircle className="w-6 h-6 text-white" />}
                        </div>
                        <div>
                          <h4 className="font-semibold text-white text-lg">{check.title}</h4>
                          <p className="text-slate-400">{check.description}</p>
                          <p className="text-sm text-slate-500 mt-1">{check.category}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(check.status)}>
                          {check.status.charAt(0).toUpperCase() + check.status.slice(1)}
                        </Badge>
                        <p className="text-2xl font-bold text-white mt-2">{check.score}%</p>
                        <p className="text-xs text-slate-400">Compliance Score</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                      <div>
                        <h5 className="font-medium text-white mb-2">Requirements</h5>
                        <div className="space-y-1">
                          {check.requirements.map((req, reqIndex) => (
                            <div key={reqIndex} className="flex items-center space-x-2 text-sm">
                              <CheckCircle className="w-4 h-4 text-emerald-400" />
                              <span className="text-slate-300">{req}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-slate-400">Last Check</p>
                            <p className="text-white font-medium">{check.lastCheck}</p>
                          </div>
                          <div>
                            <p className="text-slate-400">Next Review</p>
                            <p className="text-white font-medium">{check.nextReview}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <Button size="sm" className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-0">
                        <Eye className="w-4 h-4 mr-1" />
                        View Details
                      </Button>
                      <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                        <Download className="w-4 h-4 mr-1" />
                        Export Report
                      </Button>
                      {check.status === 'warning' && (
                        <Button size="sm" variant="outline" className="border-yellow-600 text-yellow-400 hover:bg-yellow-600 hover:text-white">
                          <Zap className="w-4 h-4 mr-1" />
                          Take Action
                        </Button>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="audit" className="space-y-6">
            <Card className="bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
              <div className="p-6 border-b border-slate-700/50">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-white">Audit Trail</h3>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                      <Filter className="w-4 h-4 mr-1" />
                      Filter
                    </Button>
                    <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                      <Download className="w-4 h-4 mr-1" />
                      Export
                    </Button>
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-4">
                {auditLogs.map((log, index) => (
                  <motion.div
                    key={log.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl border border-slate-600/30"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        log.riskLevel === 'low' ? 'bg-emerald-500' :
                        log.riskLevel === 'medium' ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}>
                        {log.riskLevel === 'low' ? <CheckCircle className="w-5 h-5 text-white" /> :
                         log.riskLevel === 'medium' ? <AlertTriangle className="w-5 h-5 text-white" /> :
                         <AlertCircle className="w-5 h-5 text-white" />}
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{log.action}</h4>
                        <p className="text-sm text-slate-400">{log.user} • {log.resource}</p>
                        <p className="text-xs text-slate-500">{log.location} • {log.timestamp}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <Badge className={`${
                        log.status === 'success' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
                        log.status === 'blocked' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                        'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                      }`}>
                        {log.status}
                      </Badge>
                      <p className={`text-sm mt-1 ${getRiskColor(log.riskLevel === 'low' ? 20 : log.riskLevel === 'medium' ? 50 : 80)}`}>
                        {log.riskLevel} risk
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="risks" className="space-y-6">
            <div className="space-y-6">
              {riskAssessments.map((risk, index) => (
                <motion.div
                  key={risk.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="font-semibold text-white text-lg">{risk.title}</h4>
                        <p className="text-slate-400">{risk.category}</p>
                        <p className="text-sm text-slate-500 mt-1">Last assessed: {risk.lastAssessment}</p>
                      </div>
                      <div className="text-right">
                        <div className={`text-3xl font-bold ${getRiskColor(risk.riskScore)}`}>
                          {risk.riskScore}
                        </div>
                        <p className="text-xs text-slate-400">Risk Score</p>
                        <Badge className={`mt-2 ${
                          risk.status === 'monitored' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
                          risk.status === 'active' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                          'bg-red-500/20 text-red-400 border-red-500/30'
                        }`}>
                          {risk.status.replace('_', ' ')}
                        </Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="text-center p-3 bg-slate-700/20 rounded-lg">
                        <p className="text-xs text-slate-400">Probability</p>
                        <p className="font-medium text-white">{risk.probability}</p>
                      </div>
                      <div className="text-center p-3 bg-slate-700/20 rounded-lg">
                        <p className="text-xs text-slate-400">Impact</p>
                        <p className="font-medium text-white">{risk.impact}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h5 className="font-medium text-white mb-2">Mitigation Strategies</h5>
                      <div className="space-y-1">
                        {risk.mitigations.map((mitigation, mitIndex) => (
                          <div key={mitIndex} className="flex items-center space-x-2 text-sm">
                            <Shield className="w-4 h-4 text-cyan-400" />
                            <span className="text-slate-300">{mitigation}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <Button size="sm" className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-0">
                        <Eye className="w-4 h-4 mr-1" />
                        Review Risk
                      </Button>
                      <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                        <Settings className="w-4 h-4 mr-1" />
                        Update Mitigations
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Compliance Summary Report', description: 'Monthly compliance status overview', type: 'PDF', size: '2.4 MB', date: '2025-01-15' },
                { title: 'Security Audit Report', description: 'Detailed security assessment findings', type: 'PDF', size: '5.8 MB', date: '2025-01-10' },
                { title: 'Risk Assessment Matrix', description: 'Current risk landscape analysis', type: 'Excel', size: '1.2 MB', date: '2025-01-08' },
                { title: 'Incident Response Log', description: 'Security incidents and responses', type: 'PDF', size: '3.1 MB', date: '2025-01-05' },
                { title: 'Regulatory Updates', description: 'Latest compliance requirements', type: 'PDF', size: '800 KB', date: '2025-01-03' },
                { title: 'Policy Review Summary', description: 'Annual policy review results', type: 'PDF', size: '4.2 MB', date: '2025-01-01' }
              ].map((report, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl hover:bg-slate-800/70 transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-white" />
                      </div>
                      <Badge className="bg-slate-700/50 text-slate-300 border-slate-600 text-xs">
                        {report.type}
                      </Badge>
                    </div>
                    
                    <h4 className="font-semibold text-white mb-2">{report.title}</h4>
                    <p className="text-sm text-slate-400 mb-4">{report.description}</p>
                    
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
                      <span>{report.size}</span>
                      <span>{report.date}</span>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button size="sm" className="flex-1 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-0">
                        <Download className="w-3 h-3 mr-1" />
                        Download
                      </Button>
                      <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                        <Eye className="w-3 h-3" />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}