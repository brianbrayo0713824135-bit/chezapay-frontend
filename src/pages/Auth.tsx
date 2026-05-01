import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Lock, UserPlus, LogIn, Copy } from 'lucide-react';
import { useStore } from '../lib/store';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { toast } from 'sonner';

export function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const { setUser } = useStore();

  const handleCopy = async (text: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        toast.success('Admin phone copied!');
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        textArea.style.top = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
          document.execCommand('copy');
          toast.success('Admin phone copied!');
        } catch (err) {
          toast.error('Failed to copy. Please copy manually.');
        }
        document.body.removeChild(textArea);
      }
    } catch (err) {
      toast.error('Failed to copy. Please copy manually.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || !password) return toast.error('Please fill in all fields');

    // Simple mock auth
    const userRole = phone === '0700000000' ? 'admin' : 'user';
    const mockUser = {
      id: Math.random().toString(36).substr(2, 9),
      phone,
      balance: userRole === 'admin' ? 1000000 : 0,
      role: userRole as 'user' | 'admin',
    };

    setUser(mockUser);
    localStorage.setItem('chezapay_user', JSON.stringify(mockUser));
    toast.success(`Welcome ${isLogin ? 'back' : ''}!`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[url('https://storage.googleapis.com/dala-prod-public-storage/generated-images/1ab67fbf-d3c2-4731-a1b5-68a7d75b3d65/sports-bg-84b8be06-1775764177239.webp')] bg-cover bg-center">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="p-8 pb-0 text-center">
            <h1 className="text-4xl font-black text-emerald-500 tracking-tighter mb-2">CHEZAPAY</h1>
            <p className="text-slate-400">Join the ultimate betting experience</p>
          </div>

          <div className="p-8">
            <div className="flex bg-slate-800 p-1 rounded-xl mb-8">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${isLogin ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
              >
                LOGIN
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${!isLogin ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
              >
                REGISTER
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <Input
                    type="tel"
                    placeholder="07XXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="pl-12 bg-slate-800 border-slate-700 h-14 text-white focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-12 bg-slate-800 border-slate-700 h-14 text-white focus:ring-emerald-500"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-14 rounded-2xl font-bold shadow-lg shadow-emerald-900/20 group"
              >
                {isLogin ? (
                  <span className="flex items-center justify-center gap-2">
                    SIGN IN <LogIn size={18} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    CREATE ACCOUNT <UserPlus size={18} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-slate-500 text-sm flex items-center justify-center gap-2">
                For Admin access, use phone: 
                <button 
                  onClick={() => handleCopy('0700000000')}
                  className="text-emerald-500 font-mono hover:text-emerald-400 flex items-center gap-1 transition-colors"
                >
                  0700000000 <Copy size={12} />
                </button>
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}