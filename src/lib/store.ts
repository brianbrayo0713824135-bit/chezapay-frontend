import { create } from 'zustand';
import { toast } from 'sonner';

export type Role = 'user' | 'admin';

export interface User {
  id: string;
  phone: string;
  balance: number;
  role: Role;
}

export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeOdds: number;
  drawOdds: number;
  awayOdds: number;
  category: 'Football' | 'Basketball';
  startTime: string;
  status: 'pending' | 'finished';
  result?: '1' | 'X' | '2';
}

export interface Bet {
  id: string;
  userId: string;
  matchId: string;
  selection: '1' | 'X' | '2';
  odds: number;
  amount: number;
  potentialWin: number;
  status: 'pending' | 'won' | 'lost';
  timestamp: string;
}

export interface Deposit {
  id: string;
  userId: string;
  phone: string;
  amount: number;
  code: string;
  status: 'PENDING' | 'AUTO-DETECTED' | 'APPROVED' | 'REJECTED';
  timestamp: string;
}

interface State {
  user: User | null;
  matches: Match[];
  bets: Bet[];
  deposits: Deposit[];
  setUser: (user: User | null) => void;
  initialize: () => void;
  addDeposit: (amount: number, code: string) => void;
  placeBet: (matchId: string, selection: '1' | 'X' | '2', amount: number) => void;
  updateDepositStatus: (id: string, status: Deposit['status']) => void;
  addMatch: (match: Omit<Match, 'id' | 'status'>) => void;
  settleMatch: (matchId: string, result: '1' | 'X' | '2') => void;
}

const MOCK_MATCHES: Match[] = [
  { id: '1', homeTeam: 'Arsenal', awayTeam: 'Man City', homeOdds: 2.5, drawOdds: 3.4, awayOdds: 2.8, category: 'Football', startTime: '2023-12-20T20:00:00Z', status: 'pending' },
  { id: '2', homeTeam: 'Lakers', awayTeam: 'Warriors', homeOdds: 1.9, drawOdds: 15.0, awayOdds: 2.1, category: 'Basketball', startTime: '2023-12-20T03:00:00Z', status: 'pending' },
  { id: '3', homeTeam: 'Real Madrid', awayTeam: 'Barcelona', homeOdds: 2.1, drawOdds: 3.5, awayOdds: 3.2, category: 'Football', startTime: '2023-12-21T21:00:00Z', status: 'pending' },
];

export const useStore = create<State>((set, get) => ({
  user: null,
  matches: MOCK_MATCHES,
  bets: [],
  deposits: [],

  setUser: (user) => set({ user }),

  initialize: () => {
    const savedUser = localStorage.getItem('chezapay_user');
    if (savedUser) {
      set({ user: JSON.parse(savedUser) });
    }
  },

  addDeposit: (amount, code) => {
    const { user } = get();
    if (!user) return;

    const newDeposit: Deposit = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      phone: user.phone,
      amount,
      code,
      status: 'PENDING',
      timestamp: new Date().toISOString(),
    };

    set((state) => ({ deposits: [newDeposit, ...state.deposits] }));
    toast.success('Deposit request submitted! Please wait for approval.');
    
    // Simulate WhatsApp Alert for Admin
    console.log(`[WhatsApp Admin Alert]: NEW DEPOSIT from ${user.phone}, Amount: ${amount}, Code: ${code}`);
  },

  placeBet: (matchId, selection, amount) => {
    const { user, matches } = get();
    if (!user || user.balance < amount) {
      toast.error('Insufficient balance');
      return;
    }

    const match = matches.find(m => m.id === matchId);
    if (!match) return;

    const odds = selection === '1' ? match.homeOdds : selection === 'X' ? match.drawOdds : match.awayOdds;
    
    const newBet: Bet = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      matchId,
      selection,
      odds,
      amount,
      potentialWin: amount * odds,
      status: 'pending',
      timestamp: new Date().toISOString(),
    };

    set((state) => ({
      user: { ...user, balance: user.balance - amount },
      bets: [newBet, ...state.bets]
    }));

    toast.success('Bet placed successfully!');
  },

  updateDepositStatus: (id, status) => {
    set((state) => {
      const deposit = state.deposits.find(d => d.id === id);
      if (!deposit) return state;

      let balanceUpdate = 0;
      if (status === 'APPROVED' && deposit.status !== 'APPROVED') {
        balanceUpdate = deposit.amount;
        toast.success(`Deposit of KES ${deposit.amount} approved!`);
      }

      const updatedUser = state.user && state.user.id === deposit.userId 
        ? { ...state.user, balance: state.user.balance + balanceUpdate }
        : state.user;

      return {
        ...state,
        user: updatedUser,
        deposits: state.deposits.map(d => d.id === id ? { ...d, status } : d)
      };
    });
  },

  addMatch: (matchData) => {
    const newMatch: Match = {
      ...matchData,
      id: Math.random().toString(36).substr(2, 9),
      status: 'pending',
    };
    set((state) => ({ matches: [newMatch, ...state.matches] }));
    toast.success('Match added successfully!');
  },

  settleMatch: (matchId, result) => {
    set((state) => {
      const updatedMatches = state.matches.map(m => 
        m.id === matchId ? { ...m, status: 'finished', result } : m
      );

      const updatedBets = state.bets.map(bet => {
        if (bet.matchId === matchId && bet.status === 'pending') {
          const isWin = bet.selection === result;
          return { ...bet, status: isWin ? 'won' : 'lost' };
        }
        return bet;
      });

      // Update balance for winning bets
      let balanceGain = 0;
      updatedBets.forEach(bet => {
        if (bet.matchId === matchId && bet.status === 'won') {
          balanceGain += bet.potentialWin;
        }
      });

      const updatedUser = state.user ? { ...state.user, balance: state.user.balance + balanceGain } : null;

      return {
        ...state,
        matches: updatedMatches as Match[],
        bets: updatedBets as Bet[],
        user: updatedUser
      };
    });
    toast.info('Match results settled!');
  }
}));