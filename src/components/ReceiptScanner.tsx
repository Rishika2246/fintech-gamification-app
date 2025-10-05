import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  Camera, 
  Upload, 
  Scan, 
  Check, 
  X, 
  Edit3, 
  Download,
  FileText,
  ShoppingCart,
  Receipt,
  Zap,
  Eye,
  Brain
} from 'lucide-react';

const mockScannedReceipts = [
  {
    id: 1,
    date: '2024-12-15',
    merchant: 'Fresh Mart Supermarket',
    total: 2485,
    category: 'Groceries',
    items: [
      { name: 'Organic Apples (1kg)', price: 180, quantity: 1 },
      { name: 'Whole Wheat Bread', price: 45, quantity: 2 },
      { name: 'Greek Yogurt', price: 120, quantity: 1 },
      { name: 'Chicken Breast (500g)', price: 285, quantity: 1 },
      { name: 'Olive Oil (500ml)', price: 320, quantity: 1 },
      { name: 'Mixed Vegetables', price: 150, quantity: 1 },
      { name: 'Basmati Rice (1kg)', price: 180, quantity: 1 }
    ],
    status: 'verified',
    confidence: 98,
    processingTime: '2.3s'
  },
  {
    id: 2,
    date: '2024-12-14',
    merchant: 'Metro Coffee House',
    total: 485,
    category: 'Food & Dining',
    items: [
      { name: 'Cappuccino Large', price: 180, quantity: 1 },
      { name: 'Chocolate Croissant', price: 120, quantity: 1 },
      { name: 'Fresh Orange Juice', price: 85, quantity: 1 },
      { name: 'Service Charge', price: 25, quantity: 1 }
    ],
    status: 'verified',
    confidence: 94,
    processingTime: '1.8s'
  },
  {
    id: 3,
    date: '2024-12-13',
    merchant: 'Petrol Pump - Shell',
    total: 3200,
    category: 'Transportation',
    items: [
      { name: 'Petrol (40L)', price: 3200, quantity: 1 }
    ],
    status: 'needs_review',
    confidence: 87,
    processingTime: '3.1s'
  }
];

const scanningFeatures = [
  {
    icon: Brain,
    title: 'AI-Powered OCR',
    description: 'Advanced optical character recognition with 98% accuracy'
  },
  {
    icon: Zap,
    title: 'Instant Processing',
    description: 'Extract data from receipts in under 3 seconds'
  },
  {
    icon: Eye,
    title: 'Smart Detection',
    description: 'Automatically identifies merchant, items, and prices'
  },
  {
    icon: ShoppingCart,
    title: 'Auto Categorization',
    description: 'Intelligent expense categorization using machine learning'
  }
];

export function ReceiptScanner() {
  const [isScanning, setIsScanning] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  const handleScan = async () => {
    setIsScanning(true);
    // Simulate scanning process
    setTimeout(() => {
      setIsScanning(false);
      // Add a new mock receipt
    }, 3000);
  };

  return (
    <div className="h-full overflow-auto bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-blue-200 p-6 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
              <Scan className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-blue-900">Receipt Scanner</h1>
              <p className="text-blue-600 mt-1">AI-powered receipt scanning and expense tracking</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge className="bg-green-100 text-green-800 border-green-200">
              <Brain className="w-4 h-4 mr-1" />
              98% Accuracy
            </Badge>
            <Button 
              onClick={handleScan}
              disabled={isScanning}
              className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
            >
              {isScanning ? (
                <>
                  <Zap className="w-4 h-4 mr-2 animate-pulse" />
                  Scanning...
                </>
              ) : (
                <>
                  <Camera className="w-4 h-4 mr-2" />
                  Scan Receipt
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Scanner Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">Upload Receipt</h3>
            <div className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center">
              {isScanning ? (
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mx-auto flex items-center justify-center animate-pulse">
                    <Scan className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-blue-900">Scanning Receipt...</p>
                    <p className="text-blue-600">AI is extracting data from your receipt</p>
                  </div>
                  <div className="w-full bg-blue-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full animate-pulse" style={{ width: '70%' }}></div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto flex items-center justify-center">
                    <Upload className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-blue-900">Drop receipt here or click to upload</p>
                    <p className="text-blue-600">Supports JPG, PNG, PDF formats</p>
                  </div>
                  <div className="flex space-x-4 justify-center">
                    <Button variant="outline" className="border-blue-200 text-blue-700">
                      <Upload className="w-4 h-4 mr-2" />
                      Choose File
                    </Button>
                    <Button 
                      onClick={handleScan}
                      className="bg-gradient-to-r from-indigo-500 to-purple-600"
                    >
                      <Camera className="w-4 h-4 mr-2" />
                      Take Photo
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Card>

          <Card className="p-6 bg-white/80 backdrop-blur-sm border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">AI Features</h3>
            <div className="space-y-4">
              {scanningFeatures.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-medium text-blue-900">{feature.title}</h4>
                    <p className="text-blue-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Scans */}
        <Card className="bg-white/80 backdrop-blur-sm border-blue-200">
          <div className="p-6 border-b border-blue-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-blue-900">Recent Scans</h3>
              <div className="flex space-x-2">
                <Button size="sm" variant="outline" className="border-blue-200 text-blue-700">
                  <Download className="w-4 h-4 mr-2" />
                  Export All
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-0">
            {mockScannedReceipts.map((receipt, index) => (
              <div
                key={receipt.id}
                className={`p-6 border-b border-blue-100 hover:bg-blue-50 transition-colors cursor-pointer ${
                  index === mockScannedReceipts.length - 1 ? 'border-b-0' : ''
                }`}
                onClick={() => setSelectedReceipt(selectedReceipt === receipt.id ? null : receipt.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <Receipt className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-blue-900">{receipt.merchant}</h4>
                      <div className="flex items-center space-x-3 mt-1">
                        <span className="text-sm text-blue-600">{receipt.date}</span>
                        <Badge variant="outline" className="text-xs border-blue-200 text-blue-700">
                          {receipt.category}
                        </Badge>
                        <Badge className={`text-xs ${
                          receipt.status === 'verified' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {receipt.status === 'verified' ? (
                            <>
                              <Check className="w-3 h-3 mr-1" />
                              Verified
                            </>
                          ) : (
                            <>
                              <Eye className="w-3 h-3 mr-1" />
                              Needs Review
                            </>
                          )}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-blue-900">₹{receipt.total.toLocaleString()}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-xs text-blue-500">{receipt.confidence}% confidence</span>
                      <span className="text-xs text-blue-500">{receipt.processingTime}</span>
                    </div>
                  </div>
                </div>

                {selectedReceipt === receipt.id && (
                  <div className="mt-4 pt-4 border-t border-blue-200">
                    <h5 className="font-medium text-blue-900 mb-3">Extracted Items</h5>
                    <div className="space-y-2">
                      {receipt.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-center justify-between py-2 px-3 bg-blue-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <span className="text-blue-900">{item.name}</span>
                            {item.quantity > 1 && (
                              <Badge variant="outline" className="text-xs border-blue-200">
                                Qty: {item.quantity}
                              </Badge>
                            )}
                          </div>
                          <span className="font-medium text-blue-900">₹{item.price.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-blue-200">
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="border-blue-200 text-blue-700">
                          <Edit3 className="w-4 h-4 mr-2" />
                          Edit Items
                        </Button>
                        {receipt.status === 'needs_review' && (
                          <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">
                            <Check className="w-4 h-4 mr-2" />
                            Verify
                          </Button>
                        )}
                      </div>
                      <p className="font-semibold text-blue-900">Total: ₹{receipt.total.toLocaleString()}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6 bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            <div className="text-center">
              <p className="text-green-100">Receipts Scanned</p>
              <p className="text-3xl font-bold">248</p>
              <p className="text-sm text-green-100">This month</p>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
            <div className="text-center">
              <p className="text-blue-100">Accuracy Rate</p>
              <p className="text-3xl font-bold">98.2%</p>
              <p className="text-sm text-blue-100">AI confidence</p>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
            <div className="text-center">
              <p className="text-purple-100">Time Saved</p>
              <p className="text-3xl font-bold">12.5h</p>
              <p className="text-sm text-purple-100">Manual entry</p>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
            <div className="text-center">
              <p className="text-orange-100">Auto-categorized</p>
              <p className="text-3xl font-bold">94%</p>
              <p className="text-sm text-orange-100">Success rate</p>
            </div>
          </Card>
        </div>

        {/* AI Insights */}
        <Card className="p-6 bg-gradient-to-r from-teal-500 to-cyan-600 text-white border-0">
          <h3 className="text-lg font-semibold mb-4">Smart Receipt Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-medium mb-2">Spending Pattern</h4>
              <p className="text-sm opacity-90">You spend most on groceries (45%) and dining (25%). Consider meal planning to optimize costs.</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-medium mb-2">Merchant Analysis</h4>
              <p className="text-sm opacity-90">Fresh Mart is your most frequent vendor. Check for loyalty programs to save more.</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}