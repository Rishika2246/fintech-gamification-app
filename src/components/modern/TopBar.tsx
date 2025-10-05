import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { 
  Search, 
  Bell, 
  Settings, 
  LogOut, 
  Moon, 
  Sun,
  Zap,
  TrendingUp,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

interface TopBarProps {
  user: any;
  onLogout: () => void;
}

export function TopBar({ user, onLogout }: TopBarProps) {
  const [darkMode, setDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const notifications = [
    { id: 1, type: 'success', message: 'Investment goal achieved!', time: '2m ago' },
    { id: 2, type: 'warning', message: 'Budget limit approaching', time: '1h ago' },
    { id: 3, type: 'info', message: 'New AI insight available', time: '3h ago' }
  ];

  return (
    <div className="h-16 bg-slate-800/30 backdrop-blur-xl border-b border-slate-700/50 px-6 flex items-center justify-between">
      {/* Left Section - Search */}
      <div className="flex items-center space-x-4 flex-1 max-w-2xl">
        <motion.div
          className="relative flex-1 max-w-md"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            type="text"
            placeholder="Search transactions, goals, insights..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:bg-slate-700 focus:border-cyan-500"
          />
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          className="hidden lg:flex items-center space-x-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
            <TrendingUp className="w-3 h-3 mr-1" />
            +12.5% this month
          </Badge>
          <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
            <Zap className="w-3 h-3 mr-1" />
            3 active goals
          </Badge>
        </motion.div>
      </div>

      {/* Right Section - Controls */}
      <div className="flex items-center space-x-3">
        {/* Theme Toggle */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            onClick={() => setDarkMode(!darkMode)}
            size="sm"
            variant="outline"
            className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
        </motion.div>

        {/* Notifications */}
        <motion.div
          className="relative"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            size="sm"
            variant="outline"
            className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white relative"
          >
            <Bell className="w-4 h-4" />
            <motion.div
              className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-white text-xs">3</span>
            </motion.div>
          </Button>
        </motion.div>

        {/* Settings */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            size="sm"
            variant="outline"
            className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
          >
            <Settings className="w-4 h-4" />
          </Button>
        </motion.div>

        {/* User Menu */}
        <motion.div
          className="flex items-center space-x-3 pl-3 border-l border-slate-700"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full flex items-center justify-center text-sm">
              {user.avatar}
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-white">{user.name}</p>
              <p className="text-xs text-slate-400">Premium Member</p>
            </div>
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={onLogout}
              size="sm"
              variant="outline"
              className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Notifications Panel */}
      <motion.div
        className="absolute top-full right-6 mt-2 w-80 bg-slate-800/90 backdrop-blur-xl rounded-xl border border-slate-700 shadow-2xl z-50 hidden"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
      >
        <div className="p-4 border-b border-slate-700">
          <h3 className="font-semibold text-white">Notifications</h3>
          <p className="text-sm text-slate-400">You have {notifications.length} new notifications</p>
        </div>
        <div className="max-h-64 overflow-y-auto">
          {notifications.map((notification) => (
            <div key={notification.id} className="p-4 border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
              <div className="flex items-start space-x-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  notification.type === 'success' ? 'bg-emerald-500' :
                  notification.type === 'warning' ? 'bg-yellow-500' :
                  'bg-cyan-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm text-white">{notification.message}</p>
                  <p className="text-xs text-slate-400 mt-1">{notification.time}</p>
                </div>
                {notification.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                {notification.type === 'warning' && <AlertCircle className="w-4 h-4 text-yellow-500" />}
                {notification.type === 'info' && <Zap className="w-4 h-4 text-cyan-500" />}
              </div>
            </div>
          ))}
        </div>
        <div className="p-4">
          <Button
            size="sm"
            className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-0"
          >
            View All Notifications
          </Button>
        </div>
      </motion.div>
    </div>
  );
}