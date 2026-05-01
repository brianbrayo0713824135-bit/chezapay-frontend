import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, 
  Activity, 
  Users, 
  TrendingUp, 
  CheckCircle2, 
  XCircle, 
  Plus, 
  LayoutList,
  MessageSquare,
  BellRing
} from 'lucide-react';
import { useStore, Deposit, Match } from '../lib/store';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

export function AdminDashboard() {
  const { deposits, matches, updateDepositStatus, addMatch, settleMatch } = useStore();
  const [activeTab, setActiveTab] = useState<'deposits' | 'matches' | 'analytics'>('deposits');
  
  // Stats
  const totalDeposits = deposits.filter(d => d.status === 'APPROVED').reduce((sum, d) => sum + d.amount, 0);
  const pendingDepositsCount = deposits.filter(d => d.status === 'PENDING' || d.status === 'AUTO-DETECTED').length;

  // New Match Form
  const [newMatch, setNewMatch] = useState({
    homeTeam: '',
    awayTeam: '',
    homeOdds: '2.0',
    drawOdds: '3.0',
    awayOdds: '2.5',
    category: 'Football' as const
  });

  const handleAddMatch = () => {
    if (!newMatch.homeTeam || !newMatch.awayTeam) return toast.error('Fill in team names');
    addMatch({
      homeTeam: newMatch.homeTeam,
      awayTeam: newMatch.awayTeam,
      homeOdds: parseFloat(newMatch.homeOdds),
      drawOdds: parseFloat(newMatch.drawOdds),
      awayOdds: parseFloat(newMatch.awayOdds),
      category: newMatch.category,
      startTime: new Date().toISOString()
    });
    setNewMatch({ homeTeam: '', awayTeam: '', homeOdds: '2.0', drawOdds: '3.0', awayOdds: '2.5', category: 'Football' });
  };

  const playNotificationSound = () => {
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
    audio.play().catch(e => console.log('Audio play failed', e));
  };

  // Mock SMS Auto-detection trigger
  const simulateSMS = () => {
    const pending = deposits.find(d => d.status === 'PENDING');
    if (pending) {
      updateDepositStatus(pending.id, 'AUTO-DETECTED');
      playNotificationSound();
      toast.info(`SMS Auto-detected for Transaction ${pending.code}!`, {
        description: `Phone: ${pending.phone} | Amount: ${pending.amount}`,
        icon: <BellRing className="text-emerald-500" />,
        duration: 5000,
      });
    } else {
      toast.error('No pending deposits to simulate SMS for');
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-2">
            Admin Console <ShieldAlert className="text-emerald-500" />
          </h1>
          <p className="text-slate-400">Manage deposits, matches and platform settings</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" onClick={simulateSMS} className="border-emerald-500 text-emerald-500 hover:bg-emerald-500/10">
              <MessageSquare className="mr-2" size={18} />
              Simulate SMS Webhook
           </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: `KES ${totalDeposits.toLocaleString()}`, icon: TrendingUp, color: 'text-emerald-500' },
          { label: 'Pending Requests', value: pendingDepositsCount, icon: Activity, color: 'text-amber-500' },
          { label: 'Active Matches', value: matches.filter(m => m.status === 'pending').length, icon: LayoutList, color: 'text-blue-500' },
          { label: 'Total Users', value: '1,284', icon: Users, color: 'text-slate-400' },
        ].map((stat, i) => (
          <Card key={i} className="bg-slate-900 border-slate-800 p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
              </div>
              <div className={`p-2 bg-slate-800 rounded-lg ${stat.color}`}>
                <stat.icon size={20} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Main Admin Section */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Side: Deposits Monitor */}
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-4 mb-4">
            <button 
              onClick={() => setActiveTab('deposits')}
              className={`pb-2 px-1 text-sm font-bold uppercase tracking-widest transition-all ${activeTab === 'deposits' ? 'text-emerald-500 border-b-2 border-emerald-500' : 'text-slate-500'}`}
            >
              Live Deposits
            </button>
            <button 
              onClick={() => setActiveTab('matches')}
              className={`pb-2 px-1 text-sm font-bold uppercase tracking-widest transition-all ${activeTab === 'matches' ? 'text-emerald-500 border-b-2 border-emerald-500' : 'text-slate-500'}`}
            >
              Match Control
            </button>
          </div>

          {activeTab === 'deposits' ? (
            <div className="space-y-3">
              {deposits.length === 0 ? (
                <div className="p-12 text-center bg-slate-900/50 rounded-2xl border border-dashed border-slate-800">
                  <p className="text-slate-500">No deposit records found</p>
                </div>
              ) : (
                deposits.map((dep) => (
                  <Card key={dep.id} className="p-4 bg-slate-900 border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold ${
                        dep.status === 'PENDING' ? 'bg-amber-500/10 text-amber-500' : 
                        dep.status === 'AUTO-DETECTED' ? 'bg-blue-500/10 text-blue-500 animate-pulse' :
                        dep.status === 'APPROVED' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'
                      }`}>
                        {dep.status[0]}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-white">KES {dep.amount.toLocaleString()}</p>
                          <Badge variant="secondary" className="bg-slate-800 text-[10px] text-slate-400 font-mono">
                            {dep.code}
                          </Badge>
                        </div>
                        <p className="text-xs text-slate-500">{dep.phone} • {new Date(dep.timestamp).toLocaleTimeString()}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {dep.status !== 'APPROVED' && dep.status !== 'REJECTED' && (
                        <>
                          <Button 
                            size="sm" 
                            variant="secondary"
                            className="bg-emerald-600 hover:bg-emerald-700 text-white"
                            onClick={() => updateDepositStatus(dep.id, 'APPROVED')}
                          >
                            <CheckCircle2 size={16} className="mr-1" /> Approve
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost"
                            className="text-red-400 hover:bg-red-400/10"
                            onClick={() => updateDepositStatus(dep.id, 'REJECTED')}
                          >
                            <XCircle size={16} className="mr-1" /> Reject
                          </Button>
                        </>
                      )}
                      {dep.status === 'APPROVED' && <span className="text-emerald-500 text-xs font-bold uppercase">Settled</span>}
                      {dep.status === 'REJECTED' && <span className="text-red-500 text-xs font-bold uppercase">Rejected</span>}
                      {dep.status === 'AUTO-DETECTED' && <Badge className="bg-blue-600 text-white animate-pulse">VERIFIED VIA SMS</Badge>}
                    </div>
                  </Card>
                ))
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {matches.map((match) => (
                <Card key={match.id} className="p-4 bg-slate-900 border-slate-800">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-bold text-emerald-500">{match.category}</span>
                    <Badge variant={match.status === 'pending' ? 'default' : 'secondary'} className={match.status === 'pending' ? 'bg-amber-600' : ''}>
                      {match.status.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-center font-bold text-lg text-white mb-4">
                    {match.homeTeam} VS {match.awayTeam}
                  </p>
                  
                  {match.status === 'pending' ? (
                    <div className="grid grid-cols-3 gap-2">
                      <Button onClick={() => settleMatch(match.id, '1')} size="sm" variant="outline" className="border-slate-700 hover:bg-emerald-500 hover:text-white">Win Home</Button>
                      <Button onClick={() => settleMatch(match.id, 'X')} size="sm" variant="outline" className="border-slate-700 hover:bg-slate-700 text-white">Draw</Button>
                      <Button onClick={() => settleMatch(match.id, '2')} size="sm" variant="outline" className="border-slate-700 hover:bg-emerald-500 hover:text-white">Win Away</Button>
                    </div>
                  ) : (
                    <p className="text-center text-emerald-500 font-bold">Result: {match.result}</p>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Add Match Form */}
        <div className="w-full lg:w-96 space-y-6">
          <Card className="p-6 bg-slate-900 border-slate-800">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <Plus className="text-emerald-500" /> Add New Match
            </h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs text-slate-500 font-bold uppercase">Home Team</label>
                <Input 
                  value={newMatch.homeTeam}
                  onChange={e => setNewMatch({...newMatch, homeTeam: e.target.value})}
                  className="bg-slate-800 border-slate-700" 
                  placeholder="e.g. Liverpool" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-slate-500 font-bold uppercase">Away Team</label>
                <Input 
                  value={newMatch.awayTeam}
                  onChange={e => setNewMatch({...newMatch, awayTeam: e.target.value})}
                  className="bg-slate-800 border-slate-700" 
                  placeholder="e.g. Chelsea" 
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-2">
                  <label className="text-[10px] text-slate-500 font-bold uppercase">Home Odds</label>
                  <Input 
                    value={newMatch.homeOdds}
                    onChange={e => setNewMatch({...newMatch, homeOdds: e.target.value})}
                    type="number" step="0.01" className="bg-slate-800 border-slate-700" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-slate-500 font-bold uppercase">Draw Odds</label>
                  <Input 
                    value={newMatch.drawOdds}
                    onChange={e => setNewMatch({...newMatch, drawOdds: e.target.value})}
                    type="number" step="0.01" className="bg-slate-800 border-slate-700" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-slate-500 font-bold uppercase">Away Odds</label>
                  <Input 
                    value={newMatch.awayOdds}
                    onChange={e => setNewMatch({...newMatch, awayOdds: e.target.value})}
                    type="number" step="0.01" className="bg-slate-800 border-slate-700" 
                  />
                </div>
              </div>
              <Button 
                onClick={handleAddMatch}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-12 font-bold"
              >
                CREATE MATCH
              </Button>
            </div>
          </Card>

          {/* WhatsApp Simulation Display */}
          <Card className="p-6 bg-slate-900 border-slate-800">
             <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center">
                   <MessageSquare size={16} className="text-slate-900" />
                </div>
                <h3 className="font-bold text-white">WhatsApp Integration</h3>
             </div>
             <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[10px] font-mono text-emerald-400">
                <p className="mb-1 text-slate-600">// WhatsApp Cloud API Logs</p>
                <p>Status: Connected</p>
                <p>Webhooks: Active</p>
                <p>Admin Mobile: +254 700 000 000</p>
                <div className="mt-4 p-2 bg-emerald-500/10 rounded border border-emerald-500/20 text-xs">
                   <p className="font-bold">Last Message Sent:</p>
                   <p className="text-white mt-1">NEW DEPOSIT ALERT! KES 500 from 0712345678. Code: XYZ987</p>
                </div>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
}