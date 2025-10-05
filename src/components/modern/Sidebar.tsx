import React from 'react';
import { motion } from 'motion/react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { 
  TrendingUp, 
  Menu, 
  X,
  Sparkles,
  Zap
} from 'lucide-react';

interface SidebarProps {
  navigationItems: any[];
  activeView: string;
  setActiveView: (view: string) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  user: any;
}

export function Sidebar({ 
  navigationItems, 
  activeView, 
  setActiveView, 
  collapsed, 
  setCollapsed, 
  user 
}: SidebarProps) {
  return (
    <div className="h-full bg-slate-800/50 backdrop-blur-xl border-r border-slate-700/50 shadow-2xl relative">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-800/80 via-slate-800/60 to-slate-900/80" />
      
      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-700/50">
          <div className="flex items-center justify-between">
            {!collapsed && (
              <motion.div
                className="flex items-center space-x-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-teal-500 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                    NeoWealth
                  </h1>
                  <p className="text-xs text-slate-400">FinTech Evolution</p>
                </div>
              </motion.div>
            )}
            
            <Button
              onClick={() => setCollapsed(!collapsed)}
              size="sm"
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              {collapsed ? <Menu className="w-4 h-4" /> : <X className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* User Info */}
        {!collapsed && (
          <motion.div
            className="p-6 border-b border-slate-700/50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full flex items-center justify-center text-xl">
                {user.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{user.name}</p>
                <p className="text-xs text-slate-400 truncate">{user.email}</p>
              </div>
            </div>
            <div className="mt-3 flex space-x-2">
              <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-xs">
                <Sparkles className="w-3 h-3 mr-1" />
                Pro
              </Badge>
              <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 text-xs">
                Level 12
              </Badge>
            </div>
          </motion.div>
        )}
        
        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navigationItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <motion.button
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${
                  activeView === item.id
                    ? item.isSpecial
                      ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white border border-purple-500/30'
                      : 'bg-gradient-to-r from-cyan-500/20 to-teal-500/20 text-white border border-cyan-500/30'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Active Background Effect */}
                {activeView === item.id && (
                  <motion.div
                    className={`absolute inset-0 ${
                      item.isSpecial
                        ? 'bg-gradient-to-r from-purple-500/10 to-pink-500/10'
                        : 'bg-gradient-to-r from-cyan-500/10 to-teal-500/10'
                    } rounded-xl`}
                    layoutId="activeBackground"
                    transition={{ duration: 0.3 }}
                  />
                )}
                
                <div className={`w-5 h-5 relative z-10 ${
                  activeView === item.id && item.isSpecial ? 'text-purple-400' :
                  activeView === item.id ? 'text-cyan-400' : ''
                }`}>
                  <item.icon className="w-5 h-5" />
                </div>
                
                {!collapsed && (
                  <>
                    <span className="font-medium relative z-10">{item.label}</span>
                    {item.isSpecial && (
                      <div className="ml-auto flex items-center space-x-1 relative z-10">
                        <Zap className="w-3 h-3 text-yellow-400" />
                        <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                      </div>
                    )}
                  </>
                )}
              </motion.button>
            </motion.div>
          ))}
        </nav>

        {/* Footer */}
        {!collapsed && (
          <motion.div
            className="p-6 border-t border-slate-700/50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <div className="bg-gradient-to-r from-cyan-500/10 to-teal-500/10 rounded-xl p-4 border border-cyan-500/20">
              <div className="flex items-center space-x-2 mb-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-medium text-white">Upgrade to Premium</span>
              </div>
              <p className="text-xs text-slate-400 mb-3">
                Unlock advanced AI insights and premium features
              </p>
              <Button
                size="sm"
                className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-0"
              >
                Upgrade Now
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}