import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Shield, 
  Lock, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  Eye, 
  Download,
  Clock,
  Users,
  Database,
  Zap,
  Activity,
  BarChart3
} from 'lucide-react';

const complianceStatus = {
  overall: 94,
  frameworks: [
    { name: 'GDPR', status: 'compliant', score: 96, lastAudit: '2024-11-15' },
    { name: 'RBI Guidelines', status: 'compliant', score: 92, lastAudit: '2024-11-20' },
    { name: 'PCI DSS', status: 'compliant', score: 98, lastAudit: '2024-12-01' },
    { name: 'SOX', status: 'pending', score: 88, lastAudit: '2024-10-15' },
    { name: 'DORA', status: 'compliant', score: 90, lastAudit: '2024-11-28' }
  ]
};

const auditLogs = [
  {
    id: 1,
    timestamp: '2024-12-15 14:30:25',
    action: 'Data Access',
    user: 'AI System',
    resource: 'Transaction Analytics',
    status: 'approved',
    riskLevel: 'low',
    details: 'Automated analysis for spending pattern detection'
  },
  {
    id: 2,
    timestamp: '2024-12-15 14:28:12',
    action: 'Model Training',
    user: 'ML Pipeline',
    resource: 'Investment Recommendations',
    status: 'approved',
    riskLevel: 'medium',
    details: 'Training recommendation model with anonymized data'
  },
  {
    id: 3,
    timestamp: '2024-12-15 14:25:48',
    action: 'Data Export',
    user: 'User Request',
    resource: 'Personal Financial Data',
    status: 'approved',
    riskLevel: 'low',
    details: 'User-initiated data export for external analysis'
  },
  {
    id: 4,
    timestamp: '2024-12-15 14:20:33',
    action: 'AI Decision',
    user: 'Investment Engine',
    resource: 'Portfolio Allocation',
    status: 'flagged',
    riskLevel: 'high',
    details: 'Unusual allocation recommendation requires review'
  }
];

const dataGovernance = {
  dataQuality: 97,
  privacyCompliance: 95,
  securityLevel: 98,
  auditTrail: 100,
  userConsent: 96
};

const biasMetrics = [
  { category: 'Gender', bias_score: 0.02, status: 'excellent', description: 'No significant gender bias detected' },
  { category: 'Age', bias_score: 0.08, status: 'good', description: 'Minor age-related variance within acceptable limits' },
  { category: 'Income Level', bias_score: 0.05, status: 'good', description: 'Well-balanced across income segments' },
  { category: 'Geographic', bias_score: 0.03, status: 'excellent', description: 'No regional bias in recommendations' }
];

const privacyControls = [
  {
    title: 'Data Minimization',
    status: 'active',
    description: 'Only necessary data is collected and processed',
    implementation: 'Automated data lifecycle management'
  },
  {
    title: 'Anonymization',
    status: 'active',
    description: 'Personal identifiers removed from ML training data',
    implementation: 'K-anonymity and differential privacy'
  },
  {
    title: 'Right to be Forgotten',
    status: 'active',
    description: 'Users can request complete data deletion',
    implementation: 'Automated deletion workflows'
  },
  {
    title: 'Data Portability',
    status: 'active',
    description: 'Users can export their data in standard formats',
    implementation: 'JSON/CSV export functionality'
  }
];

export function ComplianceCenter() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Compliance Overview', icon: Shield },
    { id: 'audit', label: 'Audit Logs', icon: FileText },
    { id: 'privacy', label: 'Privacy Controls', icon: Lock },
    { id: 'bias', label: 'AI Fairness', icon: BarChart3 }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'compliant': return 'bg-green-100 text-green-800 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'non-compliant': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="h-full overflow-auto bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-blue-200 p-6 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-blue-900">Compliance Center</h1>
              <p className="text-blue-600 mt-1">Data governance, privacy controls, and regulatory compliance</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge className="bg-green-100 text-green-800 border-green-200 text-lg px-4 py-2">
              <Shield className="w-5 h-5 mr-2" />
              {complianceStatus.overall}% Compliant
            </Badge>
            <Button className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700">
              <Download className="w-4 h-4 mr-2" />
              Compliance Report
            </Button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 mt-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg'
                  : 'text-blue-700 hover:bg-blue-100'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-6">
        {activeTab === 'overview' && (
          <>
            {/* Compliance Frameworks */}
            <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
              <h3 className="text-lg font-semibold text-blue-900 mb-4">Regulatory Compliance Status</h3>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {complianceStatus.frameworks.map((framework, index) => (
                  <div key={index} className="text-center">
                    <div className={`w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center ${
                      framework.status === 'compliant' ? 'bg-green-100' : 'bg-yellow-100'
                    }`}>
                      {framework.status === 'compliant' ? (
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      ) : (
                        <Clock className="w-8 h-8 text-yellow-600" />
                      )}
                    </div>
                    <h4 className="font-semibold text-blue-900 mb-1">{framework.name}</h4>
                    <Badge className={getStatusColor(framework.status)}>
                      {framework.status}
                    </Badge>
                    <p className="text-sm text-blue-600 mt-2">Score: {framework.score}%</p>
                    <p className="text-xs text-blue-500">Last audit: {framework.lastAudit}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Data Governance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <Card className="p-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white border-0">
                <div className="text-center">
                  <Database className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-green-100">Data Quality</p>
                  <p className="text-2xl font-bold">{dataGovernance.dataQuality}%</p>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-0">
                <div className="text-center">
                  <Lock className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-blue-100">Privacy</p>
                  <p className="text-2xl font-bold">{dataGovernance.privacyCompliance}%</p>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
                <div className="text-center">
                  <Shield className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-purple-100">Security</p>
                  <p className="text-2xl font-bold">{dataGovernance.securityLevel}%</p>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-orange-500 to-red-500 text-white border-0">
                <div className="text-center">
                  <FileText className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-orange-100">Audit Trail</p>
                  <p className="text-2xl font-bold">{dataGovernance.auditTrail}%</p>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-teal-500 to-cyan-600 text-white border-0">
                <div className="text-center">
                  <Users className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-teal-100">User Consent</p>
                  <p className="text-2xl font-bold">{dataGovernance.userConsent}%</p>
                </div>
              </Card>
            </div>

            {/* Security Measures */}
            <Card className="p-6 bg-gradient-to-r from-slate-700 to-slate-800 text-white border-0">
              <h3 className="text-lg font-semibold mb-4">Active Security Measures</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Lock className="w-5 h-5" />
                    <h4 className="font-medium">Encryption</h4>
                  </div>
                  <p className="text-sm opacity-90">AES-256 encryption for data at rest and in transit. End-to-end encryption for sensitive operations.</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Eye className="w-5 h-5" />
                    <h4 className="font-medium">Monitoring</h4>
                  </div>
                  <p className="text-sm opacity-90">24/7 security monitoring with real-time threat detection and automated incident response.</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Shield className="w-5 h-5" />
                    <h4 className="font-medium">Access Control</h4>
                  </div>
                  <p className="text-sm opacity-90">Role-based access control with multi-factor authentication and principle of least privilege.</p>
                </div>
              </div>
            </Card>
          </>
        )}

        {activeTab === 'audit' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-blue-900">System Audit Logs</h2>
              <div className="flex space-x-2">
                <Button size="sm" variant="outline" className="border-blue-200 text-blue-700">
                  <Download className="w-4 h-4 mr-2" />
                  Export Logs
                </Button>
                <Badge className="bg-green-100 text-green-800 border-green-200">
                  <Activity className="w-4 h-4 mr-1" />
                  Real-time Monitoring
                </Badge>
              </div>
            </div>

            <Card className="bg-white/80 backdrop-blur-sm border-blue-200">
              <div className="p-6 border-b border-blue-200">
                <h3 className="text-lg font-semibold text-blue-900">Recent System Activities</h3>
                <p className="text-blue-600 text-sm">All AI decisions and data access events are logged for transparency</p>
              </div>
              
              <div className="space-y-0">
                {auditLogs.map((log, index) => (
                  <div
                    key={log.id}
                    className={`p-6 border-b border-blue-100 hover:bg-blue-50 transition-colors ${
                      index === auditLogs.length - 1 ? 'border-b-0' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className={`w-3 h-3 rounded-full mt-2 ${
                          log.status === 'approved' ? 'bg-green-500' :
                          log.status === 'flagged' ? 'bg-red-500' :
                          'bg-yellow-500'
                        }`} />
                        <div>
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="font-medium text-blue-900">{log.action}</h4>
                            <Badge className={getRiskColor(log.riskLevel)}>
                              {log.riskLevel} risk
                            </Badge>
                            <Badge variant="outline" className="border-blue-200 text-blue-700">
                              {log.user}
                            </Badge>
                          </div>
                          <p className="text-blue-700 text-sm mb-1">{log.details}</p>
                          <p className="text-blue-600 text-sm">Resource: {log.resource}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-blue-600">{log.timestamp}</p>
                        <Badge className={`mt-1 ${
                          log.status === 'approved' ? 'bg-green-100 text-green-800' :
                          log.status === 'flagged' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {log.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'privacy' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-blue-900">Privacy Controls & Data Protection</h2>
            
            <div className="grid gap-6">
              {privacyControls.map((control, index) => (
                <Card key={index} className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                        <Lock className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-blue-900 mb-2">{control.title}</h3>
                        <p className="text-blue-700 mb-3">{control.description}</p>
                        <div className="bg-blue-50 rounded-lg p-3">
                          <p className="text-blue-800 font-medium text-sm">Implementation:</p>
                          <p className="text-blue-700 text-sm mt-1">{control.implementation}</p>
                        </div>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800 border-green-200">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      {control.status}
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>

            {/* User Rights */}
            <Card className="p-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-0">
              <h3 className="text-lg font-semibold mb-4">Your Data Rights</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-medium mb-2">Right to Access</h4>
                  <p className="text-sm opacity-90">You can request a complete copy of all your personal data we hold, including how it's being used.</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-medium mb-2">Right to Rectification</h4>
                  <p className="text-sm opacity-90">You can request corrections to any inaccurate or incomplete personal data.</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-medium mb-2">Right to Erasure</h4>
                  <p className="text-sm opacity-90">You can request deletion of your personal data under certain circumstances.</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-medium mb-2">Right to Portability</h4>
                  <p className="text-sm opacity-90">You can request your data in a machine-readable format to transfer to another service.</p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'bias' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-blue-900">AI Fairness & Bias Monitoring</h2>
              <Badge className="bg-green-100 text-green-800 border-green-200">
                <CheckCircle className="w-4 h-4 mr-1" />
                Bias Score: 0.045 (Excellent)
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {biasMetrics.map((metric, index) => {
                const getScoreColor = (score) => {
                  if (score <= 0.05) return 'text-green-600 bg-green-100';
                  if (score <= 0.1) return 'text-yellow-600 bg-yellow-100';
                  return 'text-red-600 bg-red-100';
                };

                return (
                  <Card key={index} className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-blue-900">{metric.category} Bias</h3>
                      <Badge className={getScoreColor(metric.bias_score)}>
                        {metric.bias_score.toFixed(3)}
                      </Badge>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-blue-700">Bias Score (lower is better)</span>
                          <span className="font-medium">{metric.bias_score.toFixed(3)}</span>
                        </div>
                        <Progress value={(1 - metric.bias_score) * 100} className="h-2" />
                      </div>
                      <p className="text-blue-700 text-sm">{metric.description}</p>
                      <Badge className={`${
                        metric.status === 'excellent' ? 'bg-green-100 text-green-800' :
                        metric.status === 'good' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {metric.status}
                      </Badge>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Model Explainability */}
            <Card className="p-6 bg-gradient-to-r from-purple-500 to-indigo-600 text-white border-0">
              <h3 className="text-lg font-semibold mb-4">Model Explainability & Transparency</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <BarChart3 className="w-5 h-5" />
                    <h4 className="font-medium">SHAP Analysis</h4>
                  </div>
                  <p className="text-sm opacity-90">Feature importance analysis using SHAP values for all AI recommendations.</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Eye className="w-5 h-5" />
                    <h4 className="font-medium">Decision Trees</h4>
                  </div>
                  <p className="text-sm opacity-90">Visual decision paths showing how AI arrives at specific recommendations.</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <FileText className="w-5 h-5" />
                    <h4 className="font-medium">Model Cards</h4>
                  </div>
                  <p className="text-sm opacity-90">Detailed documentation of model performance, limitations, and ethical considerations.</p>
                </div>
              </div>
            </Card>

            {/* Fairness Metrics */}
            <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
              <h3 className="text-lg font-semibold text-blue-900 mb-4">Fairness Validation Results</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="font-semibold text-blue-900 mb-1">Demographic Parity</h4>
                  <p className="text-green-600 font-medium">Passed</p>
                  <p className="text-blue-600 text-sm mt-1">Equal recommendation rates across groups</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="font-semibold text-blue-900 mb-1">Equalized Odds</h4>
                  <p className="text-green-600 font-medium">Passed</p>
                  <p className="text-blue-600 text-sm mt-1">Equal true positive rates across groups</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="font-semibold text-blue-900 mb-1">Calibration</h4>
                  <p className="text-green-600 font-medium">Passed</p>
                  <p className="text-blue-600 text-sm mt-1">Equal prediction accuracy across groups</p>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}