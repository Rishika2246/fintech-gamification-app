import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Camera, 
  Upload, 
  Scan, 
  Check, 
  X, 
  Eye, 
  Edit, 
  Trash2,
  FileText,
  Calendar,
  DollarSign,
  MapPin,
  Clock,
  Zap,
  Brain,
  ShoppingBag,
  Receipt,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

const mockScannedReceipts = [
  {
    id: 1,
    merchantName: 'FreshMart Supermarket',
    date: '2025-01-15',
    time: '14:32',
    amount: 2847.50,
    items: [
      { name: 'Organic Apples (1kg)', price: 180, category: 'Fruits' },
      { name: 'Whole Wheat Bread', price: 45, category: 'Bakery' },
      { name: 'Greek Yogurt (500g)', price: 120, category: 'Dairy' },
      { name: 'Olive Oil (500ml)', price: 450, category: 'Cooking' },
      { name: 'Quinoa (1kg)', price: 380, category: 'Grains' }
    ],
    category: 'Groceries',
    paymentMethod: 'UPI',
    confidence: 98,
    status: 'verified',
    location: 'Mumbai, MH',
    receiptImage: '📄'
  },
  {
    id: 2,
    merchantName: 'Cafe Mocha',
    date: '2025-01-14',
    time: '11:15',
    amount: 485.00,
    items: [
      { name: 'Cappuccino Large', price: 180, category: 'Beverages' },
      { name: 'Blueberry Muffin', price: 150, category: 'Bakery' },
      { name: 'Avocado Toast', price: 155, category: 'Food' }
    ],
    category: 'Food & Dining',
    paymentMethod: 'Credit Card',
    confidence: 95,
    status: 'verified',
    location: 'Delhi, DL',
    receiptImage: '🧾'
  },
  {
    id: 3,
    merchantName: 'TechWorld Electronics',
    date: '2025-01-13',
    time: '16:45',
    amount: 15999.00,
    items: [
      { name: 'Wireless Headphones', price: 12999, category: 'Electronics' },
      { name: 'Phone Case', price: 899, category: 'Accessories' },
      { name: 'Screen Protector', price: 599, category: 'Accessories' },
      { name: 'Extended Warranty', price: 1502, category: 'Services' }
    ],
    category: 'Electronics',
    paymentMethod: 'Debit Card',
    confidence: 92,
    status: 'pending_review',
    location: 'Bangalore, KA',
    receiptImage: '🧾'
  }
];

const scanningSteps = [
  { step: 1, title: 'Image Upload', status: 'completed' },
  { step: 2, title: 'OCR Processing', status: 'completed' },
  { step: 3, title: 'Data Extraction', status: 'completed' },
  { step: 4, title: 'AI Categorization', status: 'in-progress' },
  { step: 5, title: 'Verification', status: 'pending' }
];

export function ReceiptScanner() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setIsScanning(true);
      setScanProgress(0);
      
      // Simulate scanning process
      const interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsScanning(false);
            setShowUploadModal(false);
            return 100;
          }
          return prev + 10;
        });
      }, 300);
    }
  };

  const handleCameraCapture = () => {
    setIsScanning(true);
    setScanProgress(0);
    
    // Simulate camera capture and processing
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          return 100;
        }
        return prev + 15;
      });
    }, 400);
  };

  const totalReceipts = mockScannedReceipts.length;
  const totalAmount = mockScannedReceipts.reduce((sum, receipt) => sum + receipt.amount, 0);
  const avgConfidence = mockScannedReceipts.reduce((sum, receipt) => sum + receipt.confidence, 0) / totalReceipts;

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
              📷 Smart Receipt Scanner
            </motion.h1>
            <motion.p
              className="text-slate-400 mt-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              AI-powered OCR and automatic expense categorization
            </motion.p>
          </div>
          <motion.div
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
              <Brain className="w-4 h-4 mr-1" />
              AI Accuracy: {avgConfidence.toFixed(0)}%
            </Badge>
            <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
              <CheckCircle className="w-4 h-4 mr-1" />
              {totalReceipts} Receipts Scanned
            </Badge>
          </motion.div>
        </div>

        {/* Quick Stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="p-4 bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-500/20 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-cyan-300 text-sm">Total Scanned</p>
                <p className="text-xl font-bold text-white">{totalReceipts}</p>
              </div>
              <Receipt className="w-6 h-6 text-cyan-400" />
            </div>
          </Card>

          <Card className="p-4 bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/20 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-300 text-sm">Total Amount</p>
                <p className="text-xl font-bold text-white">₹{totalAmount.toLocaleString()}</p>
              </div>
              <DollarSign className="w-6 h-6 text-emerald-400" />
            </div>
          </Card>

          <Card className="p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-300 text-sm">Avg Accuracy</p>
                <p className="text-xl font-bold text-white">{avgConfidence.toFixed(0)}%</p>
              </div>
              <Brain className="w-6 h-6 text-purple-400" />
            </div>
          </Card>

          <Card className="p-4 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-300 text-sm">This Month</p>
                <p className="text-xl font-bold text-white">{totalReceipts}</p>
              </div>
              <Calendar className="w-6 h-6 text-orange-400" />
            </div>
          </Card>
        </motion.div>
      </motion.div>

      <div className="p-6 space-y-8">
        {/* Upload Section */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="p-8 bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-500/20 backdrop-blur-xl text-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Camera Capture</h3>
              <p className="text-slate-400 mb-4">Take a photo of your receipt instantly</p>
              <Button 
                onClick={handleCameraCapture}
                className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-0"
                disabled={isScanning}
              >
                <Camera className="w-4 h-4 mr-2" />
                Open Camera
              </Button>
            </motion.div>
          </Card>

          <Card className="p-8 bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/20 backdrop-blur-xl text-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Upload Image</h3>
              <p className="text-slate-400 mb-4">Select receipt image from your device</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button 
                onClick={() => fileInputRef.current?.click()}
                className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white border-0"
                disabled={isScanning}
              >
                <Upload className="w-4 h-4 mr-2" />
                Choose File
              </Button>
            </motion.div>
          </Card>
        </motion.div>

        {/* Scanning Progress */}
        <AnimatePresence>
          {isScanning && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center"
            >
              <Card className="p-8 bg-slate-800/90 border border-slate-700 backdrop-blur-xl max-w-md w-full mx-4">
                <div className="text-center space-y-6">
                  <motion.div
                    className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Scan className="w-10 h-10 text-white" />
                  </motion.div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Processing Receipt</h3>
                    <p className="text-slate-400">AI is analyzing your receipt...</p>
                  </div>

                  <div className="space-y-3">
                    <Progress value={scanProgress} className="h-3 bg-slate-700" />
                    <p className="text-sm text-slate-300">{scanProgress}% Complete</p>
                  </div>

                  <div className="space-y-2">
                    {scanningSteps.map((step, index) => (
                      <div key={step.step} className="flex items-center space-x-3 text-sm">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          step.status === 'completed' ? 'bg-emerald-500' :
                          step.status === 'in-progress' ? 'bg-cyan-500' :
                          'bg-slate-600'
                        }`}>
                          {step.status === 'completed' ? (
                            <Check className="w-4 h-4 text-white" />
                          ) : step.status === 'in-progress' ? (
                            <motion.div
                              className="w-3 h-3 bg-white rounded-full"
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 1, repeat: Infinity }}
                            />
                          ) : (
                            <Clock className="w-4 h-4 text-slate-400" />
                          )}
                        </div>
                        <span className={`${
                          step.status === 'completed' ? 'text-emerald-400' :
                          step.status === 'in-progress' ? 'text-cyan-400' :
                          'text-slate-400'
                        }`}>
                          {step.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Recent Scans */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Card className="bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
            <div className="p-6 border-b border-slate-700/50">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white">Recent Scans</h3>
                <div className="flex items-center space-x-2">
                  <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                    <Zap className="w-3 h-3 mr-1" />
                    Auto-categorized
                  </Badge>
                </div>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              {mockScannedReceipts.map((receipt, index) => (
                <motion.div
                  key={receipt.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 hover:bg-slate-700/50 transition-all duration-200 cursor-pointer"
                  onClick={() => setSelectedReceipt(receipt)}
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-lg flex items-center justify-center text-xl">
                        {receipt.receiptImage}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-medium text-white">{receipt.merchantName}</h4>
                          <Badge className={`text-xs ${
                            receipt.status === 'verified' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
                            'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                          }`}>
                            {receipt.status === 'verified' ? 'Verified' : 'Pending Review'}
                          </Badge>
                          <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 text-xs">
                            <Brain className="w-3 h-3 mr-1" />
                            {receipt.confidence}%
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-400">{receipt.category} • {receipt.date} • {receipt.time}</p>
                        <div className="flex items-center space-x-4 mt-1 text-xs text-slate-500">
                          <span className="flex items-center space-x-1">
                            <MapPin className="w-3 h-3" />
                            <span>{receipt.location}</span>
                          </span>
                          <span>{receipt.paymentMethod}</span>
                          <span>{receipt.items.length} items</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-lg font-semibold text-white">₹{receipt.amount.toLocaleString()}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                          <Eye className="w-3 h-3 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                          <Edit className="w-3 h-3 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Receipt Detail Modal */}
        <AnimatePresence>
          {selectedReceipt && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedReceipt(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-slate-800 border border-slate-700 rounded-xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-white">Receipt Details</h3>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedReceipt(null)}
                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-6">
                  {/* Receipt Header */}
                  <div className="p-4 bg-slate-700/30 rounded-lg border border-slate-600/30">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-semibold text-white text-lg">{selectedReceipt.merchantName}</h4>
                        <p className="text-slate-400">{selectedReceipt.location}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-white">₹{selectedReceipt.amount.toLocaleString()}</p>
                        <p className="text-sm text-slate-400">{selectedReceipt.date} • {selectedReceipt.time}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm">
                      <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                        {selectedReceipt.category}
                      </Badge>
                      <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                        {selectedReceipt.paymentMethod}
                      </Badge>
                      <Badge className={`${
                        selectedReceipt.status === 'verified' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
                        'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                      }`}>
                        {selectedReceipt.status === 'verified' ? 'Verified' : 'Pending Review'}
                      </Badge>
                    </div>
                  </div>

                  {/* Items List */}
                  <div>
                    <h5 className="font-semibold text-white mb-3">Items ({selectedReceipt.items.length})</h5>
                    <div className="space-y-2">
                      {selectedReceipt.items.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-slate-700/20 rounded-lg"
                        >
                          <div>
                            <p className="font-medium text-white">{item.name}</p>
                            <p className="text-sm text-slate-400">{item.category}</p>
                          </div>
                          <p className="font-medium text-white">₹{item.price.toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-3 pt-4 border-t border-slate-700/50">
                    <Button className="flex-1 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-0">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Add to Transactions
                    </Button>
                    <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="outline" className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>
              </motion.div>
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
              <Brain className="w-6 h-6 text-cyan-400" />
              <h3 className="text-xl font-semibold text-white">Receipt Intelligence</h3>
              <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                ML Powered
              </Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                <h4 className="font-medium text-white mb-2">🛒 Smart Categorization</h4>
                <p className="text-slate-300 text-sm">
                  AI automatically categorizes 98% of your receipts correctly. Recent scans show consistent grocery shopping patterns with focus on organic products.
                </p>
              </div>
              <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                <h4 className="font-medium text-white mb-2">💰 Spending Insights</h4>
                <p className="text-slate-300 text-sm">
                  Electronics purchases increased 45% this month. Consider setting alerts for high-value transactions to track budget adherence.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}