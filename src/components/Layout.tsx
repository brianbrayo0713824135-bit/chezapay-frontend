import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Trophy, 
  Wallet, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  ShieldCheck,
  Bell
} from 'lucide-react';
import { useStore } from '../lib/store';
import { Button } from './ui/button';

export function Layout() {
  const { user, setUser } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('chezapay_user');
    navigate('/auth');
  };

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { label: 'Betting', icon: Trophy, path: '/betting' },
    { label: 'Deposit', icon: Wallet, path: '/deposit' },
    ...(user?.role === 'admin' ? [{ label: 'Admin', icon: ShieldCheck, path: '/admin' }] : []),
  ];

  return (
    <div className="flex min-h-screen">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex w-64 flex-col bg-slate-900 border-r border-slate-800">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-emerald-500 tracking-tighter">CHEZAPAY</h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                location.pathname === item.path 
                  ? 'bg-emerald-500/10 text-emerald-500 shadow-[inset_0_0_12px_rgba(16,185,129,0.1)]' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 px-4 py-3 mb-4 rounded-xl bg-slate-800/50">
            <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-slate-900 font-bold">
              {user?.phone.slice(-2)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user?.phone}</p>
              <p className="text-xs text-emerald-500 font-bold">KES {user?.balance.toLocaleString()}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#0f172a]">
        {/* Header Mobile */}
        <header className="md:hidden flex items-center justify-between p-4 bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
          <h1 className="text-xl font-bold text-emerald-500">CHEZAPAY</h1>
          <div className="flex items-center gap-3">
            <div className="text-right mr-2">
               <p className="text-[10px] text-slate-400 uppercase tracking-wider">Balance</p>
               <p className="text-sm font-bold text-emerald-500">KES {user?.balance.toLocaleString()}</p>
            </div>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </header>

        {/* Page Container */}
        <div className="flex-1 p-4 md:p-8 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-40 bg-slate-900 md:hidden flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <h1 className="text-xl font-bold text-emerald-500">CHEZAPAY</h1>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
                <X size={24} />
              </button>
            </div>
            <nav className="flex-1 p-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-4 px-4 py-4 rounded-xl ${
                    location.pathname === item.path ? 'bg-emerald-500/10 text-emerald-500' : 'text-slate-400'
                  }`}
                >
                  <item.icon size={24} />
                  <span className="text-lg font-medium">{item.label}</span>
                </Link>
              ))}
            </nav>
            <div className="p-6 border-t border-slate-800">
              <button
                onClick={handleLogout}
                className="flex items-center gap-4 w-full px-4 py-4 text-red-400 bg-red-400/10 rounded-xl"
              >
                <LogOut size={24} />
                <span className="text-lg font-medium">Logout</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}