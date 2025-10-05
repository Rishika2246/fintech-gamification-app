import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sidebar } from './modern/Sidebar';
import { TopBar } from './modern/TopBar';
import { Dashboard } from './modern/Dashboard';
import { TransactionTracker } from './modern/TransactionTracker';
import { BudgetGoals } from './modern/BudgetGoals';
import { AIAnalytics } from './modern/AIAnalytics';
import { InvestmentAdvisor } from './modern/InvestmentAdvisor';
import { GamificationHub } from './modern/GamificationHub';
import { ReceiptScanner } from './modern/ReceiptScanner';
import { FinancialHealth } from './modern/FinancialHealth';
import { ComplianceCenter } from './modern/ComplianceCenter';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Target, 
  Brain, 
  Gamepad2, 
  Receipt, 
  Shield, 
  Heart,
  PieChart
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

interface MainAppProps {
  user: User;
  onLogout: () => void;
}

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, component: Dashboard },
  { id: 'transactions', label: 'Transactions', icon: TrendingUp, component: TransactionTracker },
  { id: 'budget', label: 'Budget & Goals', icon: Target, component: BudgetGoals },
  { id: 'analytics', label: 'AI Analytics', icon: Brain, component: AIAnalytics },
  { id: 'investments', label: 'Investment Advisor', icon: PieChart, component: InvestmentAdvisor },
  { id: 'scanner', label: 'Receipt Scanner', icon: Receipt, component: ReceiptScanner },
  { id: 'health', label: 'Financial Health', icon: Heart, component: FinancialHealth },
  { id: 'compliance', label: 'Compliance Center', icon: Shield, component: ComplianceCenter },
  { id: 'gamification', label: 'Wealth RPG', icon: Gamepad2, component: GamificationHub, isSpecial: true },
];

export function MainApp({ user, onLogout }: MainAppProps) {
  const [activeView, setActiveView] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  const ActiveComponent = navigationItems.find(item => item.id === activeView)?.component || Dashboard;

  return (
    <div className="h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/10 to-teal-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Sidebar */}
      <motion.div
        className={`${sidebarCollapsed ? 'w-20' : 'w-80'} transition-all duration-300 relative z-10`}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Sidebar
          navigationItems={navigationItems}
          activeView={activeView}
          setActiveView={setActiveView}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
          user={user}
        />
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        {/* Top Bar */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <TopBar user={user} onLogout={onLogout} />
        </motion.div>

        {/* Page Content */}
        <div className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <ActiveComponent />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}