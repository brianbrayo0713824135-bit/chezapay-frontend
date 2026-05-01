import React from 'react';
import { motion } from 'framer-motion';
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  History, 
  Trophy, 
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle,
  Smartphone
} from 'lucide-react';
import { useStore } from '../lib/store';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { useNavigate } from 'react-router-dom';

export function UserDashboard() {
  const { user, bets, deposits } = useStore();
  const navigate = useNavigate();

  const activeBets = bets.filter(b => b.status === 'pending');
  const pastBets = bets.filter(b => b.status !== 'pending');

  return (
    <div className="space-y-8 pb-12">
      {/* Hero / Balance Section */}
      <div className="relative rounded-3xl overflow-hidden p-8 md:p-12 bg-gradient-to-br from-emerald-600 to-emerald-900 shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <p className="text-emerald-100/80 font-bold uppercase tracking-widest text-xs mb-2">Available Balance</p>
            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter">
              KES {user?.balance.toLocaleString()}
            </h1>
            <div className="flex items-center gap-4 mt-6">
              <Button 
                onClick={() => navigate('/deposit')}
                className="bg-white text-emerald-700 hover:bg-emerald-50 px-8 py-6 rounded-2xl font-bold flex items-center gap-2"
              >
                <ArrowUpRight size={20} /> DEPOSIT
              </Button>
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 px-8 py-6 rounded-2xl font-bold flex items-center gap-2">
                <ArrowDownLeft size={20} /> WITHDRAW
              </Button>
            </div>
          </div>
          <div className="hidden lg:block">
             <Smartphone size={120} className="text-white/20 -rotate-12" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Bets Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Trophy size={20} className="text-emerald-500" /> Active Bets
            </h2>
            <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500 border-none">
              {activeBets.length} Running
            </Badge>
          </div>

          <div className="space-y-4">
            {activeBets.length === 0 ? (
              <div className="p-12 text-center bg-slate-900/50 rounded-3xl border border-dashed border-slate-800">
                <p className="text-slate-500">You have no active bets. Start winning now!</p>
                <Button 
                  variant="link" 
                  onClick={() => navigate('/betting')}
                  className="text-emerald-500 mt-2"
                >
                  View Matches
                </Button>
              </div>
            ) : (
              activeBets.map((bet, idx) => (
                <motion.div
                  key={bet.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className="p-5 bg-slate-900 border-slate-800">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-bold text-emerald-500 uppercase mb-1">Bet #{bet.id}</p>
                        <p className="text-sm text-slate-400 flex items-center gap-1">
                          <Clock size={12} /> {new Date(bet.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-500 uppercase">Potential Win</p>
                        <p className="text-lg font-bold text-white">KES {bet.potentialWin.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center">
                       <p className="text-sm">Stake: <span className="text-white font-bold">KES {bet.amount}</span></p>
                       <Badge className="bg-amber-600">PENDING</Badge>
                    </div>
                  </Card>
                </motion.div>
              ))
            )}
          </div>

          {/* Transaction History */}
          <div className="space-y-6 pt-8">
             <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <History size={20} className="text-emerald-500" /> Transaction History
             </h2>
             <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
                <div className="p-4 bg-slate-800/50 grid grid-cols-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                   <div className="col-span-1 px-4">Date</div>
                   <div className="col-span-1">Type</div>
                   <div className="col-span-1">Amount</div>
                   <div className="col-span-1 text-right px-4">Status</div>
                </div>
                <div className="divide-y divide-slate-800">
                   {deposits.map((dep) => (
                      <div key={dep.id} className="p-4 grid grid-cols-4 items-center text-sm hover:bg-slate-800/30 transition-colors">
                         <div className="col-span-1 px-4 text-slate-400">
                            {new Date(dep.timestamp).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                         </div>
                         <div className="col-span-1 font-bold text-emerald-500 flex items-center gap-1">
                            <ArrowUpRight size={14} /> Deposit
                         </div>
                         <div className="col-span-1 font-mono font-bold text-white">
                            KES {dep.amount}
                         </div>
                         <div className="col-span-1 text-right px-4">
                            <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-full ${
                               dep.status === 'APPROVED' ? 'bg-emerald-500/10 text-emerald-500' :
                               dep.status === 'REJECTED' ? 'bg-red-500/10 text-red-500' :
                               'bg-amber-500/10 text-amber-500'
                            }`}>
                               {dep.status}
                            </span>
                         </div>
                      </div>
                   ))}
                   {deposits.length === 0 && (
                      <div className="p-12 text-center text-slate-500 italic">No transactions yet</div>
                   )}
                </div>
             </div>
          </div>
        </div>

        {/* Sidebar Column: Stats & Past Bets */}
        <div className="space-y-8">
           <Card className="p-6 bg-slate-900 border-slate-800">
              <h3 className="text-lg font-bold text-white mb-6">Betting Insights</h3>
              <div className="space-y-6">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                       <TrendingUp size={24} />
                    </div>
                    <div>
                       <p className="text-xs text-slate-500 font-bold uppercase">Win Rate</p>
                       <p className="text-2xl font-bold text-white">64%</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                       <Trophy size={24} />
                    </div>
                    <div>
                       <p className="text-xs text-slate-500 font-bold uppercase">Total Won</p>
                       <p className="text-2xl font-bold text-white">KES 4,200</p>
                    </div>
                 </div>
              </div>
           </Card>

           <Card className="bg-slate-900 border-slate-800 overflow-hidden">
              <div className="p-4 bg-slate-800/50">
                 <h3 className="font-bold text-white text-sm">Recently Settled</h3>
              </div>
              <div className="divide-y divide-slate-800">
                 {pastBets.length === 0 ? (
                    <div className="p-8 text-center text-xs text-slate-500">No settled bets yet</div>
                 ) : (
                    pastBets.map(bet => (
                       <div key={bet.id} className="p-4 flex justify-between items-center">
                          <div>
                             <p className="text-xs text-slate-400 mb-1">Bet #{bet.id}</p>
                             <p className="text-xs font-bold text-white">@{bet.odds.toFixed(2)}</p>
                          </div>
                          <div className="text-right">
                             <p className={`text-sm font-bold ${bet.status === 'won' ? 'text-emerald-500' : 'text-red-500'}`}>
                                {bet.status === 'won' ? `+KES ${bet.potentialWin}` : `-KES ${bet.amount}`}
                             </p>
                             <span className="text-[10px] text-slate-500 uppercase">{bet.status}</span>
                          </div>
                       </div>
                    ))
                 )}
              </div>
           </Card>
        </div>
      </div>
    </div>
  );
}