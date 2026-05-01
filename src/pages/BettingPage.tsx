import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Clock, Search, Filter, CircleDot, ChevronRight } from 'lucide-react';
import { useStore, Match } from '../lib/store';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

export function BettingPage() {
  const { matches, placeBet, user } = useStore();
  const [filter, setFilter] = useState<'All' | 'Football' | 'Basketball'>('All');
  const [betAmount, setBetAmount] = useState<string>('100');
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [selection, setSelection] = useState<'1' | 'X' | '2' | null>(null);

  const filteredMatches = matches.filter(m => 
    (filter === 'All' || m.category === filter) && m.status === 'pending'
  );

  const handlePlaceBet = () => {
    if (!selectedMatch || !selection) {
      toast.error('Please select a match and outcome');
      return;
    }
    const amount = parseFloat(betAmount);
    if (isNaN(amount) || amount < 10) {
      toast.error('Minimum bet is KES 10');
      return;
    }
    placeBet(selectedMatch.id, selection, amount);
    setSelectedMatch(null);
    setSelection(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Sports Betting</h1>
          <p className="text-slate-400">Place your bets on live and upcoming matches</p>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          {['All', 'Football', 'Basketball'].map((cat) => (
            <Button
              key={cat}
              variant={filter === cat ? 'default' : 'secondary'}
              className={filter === cat ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-slate-800'}
              onClick={() => setFilter(cat as any)}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {filteredMatches.map((match, idx) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Card className="p-6 bg-slate-900 border-slate-800 hover:border-emerald-500/50 transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="border-emerald-500/30 text-emerald-500">
                      {match.category}
                    </Badge>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Clock size={12} />
                      {new Date(match.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <CircleDot size={16} className="text-emerald-500 animate-pulse" />
                </div>

                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex-1 text-center">
                    <p className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {match.homeTeam}
                    </p>
                  </div>
                  <div className="px-3 py-1 bg-slate-800 rounded-full text-xs font-mono text-slate-400">
                    VS
                  </div>
                  <div className="flex-1 text-center">
                    <p className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {match.awayTeam}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => { setSelectedMatch(match); setSelection('1'); }}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                      selectedMatch?.id === match.id && selection === '1'
                        ? 'bg-emerald-600 border-emerald-500 text-white'
                        : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    <span className="text-[10px] uppercase tracking-tighter mb-1">Home</span>
                    <span className="text-lg font-bold">{match.homeOdds.toFixed(2)}</span>
                  </button>
                  <button
                    onClick={() => { setSelectedMatch(match); setSelection('X'); }}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                      selectedMatch?.id === match.id && selection === 'X'
                        ? 'bg-emerald-600 border-emerald-500 text-white'
                        : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    <span className="text-[10px] uppercase tracking-tighter mb-1">Draw</span>
                    <span className="text-lg font-bold">{match.drawOdds.toFixed(2)}</span>
                  </button>
                  <button
                    onClick={() => { setSelectedMatch(match); setSelection('2'); }}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                      selectedMatch?.id === match.id && selection === '2'
                        ? 'bg-emerald-600 border-emerald-500 text-white'
                        : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    <span className="text-[10px] uppercase tracking-tighter mb-1">Away</span>
                    <span className="text-lg font-bold">{match.awayOdds.toFixed(2)}</span>
                  </button>
                </div>
              </Card>
            </motion.div>
          ))}
          
          {filteredMatches.length === 0 && (
            <div className="text-center py-20 bg-slate-900/50 rounded-3xl border border-dashed border-slate-800">
              <Trophy size={48} className="mx-auto text-slate-700 mb-4" />
              <p className="text-slate-500">No active matches available for this category</p>
            </div>
          )}
        </div>

        {/* Bet Slip */}
        <div className="lg:col-sticky lg:top-8 h-fit">
          <Card className="bg-slate-900 border-slate-800 overflow-hidden shadow-2xl">
            <div className="p-4 bg-emerald-600 flex items-center justify-between">
              <h3 className="font-bold text-white flex items-center gap-2">
                <Trophy size={18} />
                BET SLIP
              </h3>
              <Badge variant="secondary" className="bg-white/20 text-white border-none">
                {selectedMatch ? '1 Selection' : '0 Selections'}
              </Badge>
            </div>
            
            <div className="p-6 space-y-6">
              {!selectedMatch ? (
                <div className="py-12 text-center">
                  <p className="text-slate-500 text-sm">Select a match outcome to start betting</p>
                </div>
              ) : (
                <>
                  <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-xs font-bold text-emerald-500 uppercase">
                        {selectedMatch.homeTeam} vs {selectedMatch.awayTeam}
                      </p>
                      <button onClick={() => setSelectedMatch(null)} className="text-slate-500 hover:text-white">
                        <ChevronRight className="rotate-90" size={16} />
                      </button>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-white font-medium">Outcome: {selection === '1' ? 'Home' : selection === 'X' ? 'Draw' : 'Away'}</p>
                      <p className="text-emerald-500 font-bold">@{(selection === '1' ? selectedMatch.homeOdds : selection === 'X' ? selectedMatch.drawOdds : selectedMatch.awayOdds).toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Stake Amount (KES)</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-bold">KES</span>
                      <Input
                        type="number"
                        value={betAmount}
                        onChange={(e) => setBetAmount(e.target.value)}
                        className="pl-12 bg-slate-800 border-slate-700 text-white font-bold h-12"
                      />
                    </div>
                    <div className="grid grid-cols-4 gap-2 pt-2">
                      {['100', '500', '1000', '5000'].map(amt => (
                        <button
                          key={amt}
                          onClick={() => setBetAmount(amt)}
                          className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-slate-300 rounded border border-slate-700"
                        >
                          +{amt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-slate-800">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Total Odds</span>
                      <span className="text-white font-bold">
                        {(selection === '1' ? selectedMatch.homeOdds : selection === 'X' ? selectedMatch.drawOdds : selectedMatch.awayOdds).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Potential Win</span>
                      <span className="text-emerald-500 font-bold">
                        KES {(parseFloat(betAmount) * (selection === '1' ? selectedMatch.homeOdds : selection === 'X' ? selectedMatch.drawOdds : selectedMatch.awayOdds) || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <Button
                      onClick={handlePlaceBet}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-14 rounded-2xl shadow-lg shadow-emerald-900/20"
                    >
                      PLACE BET NOW
                    </Button>
                  </div>
                </>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}