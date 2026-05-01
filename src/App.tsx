import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';
import { Layout } from './components/Layout';
import { Auth } from './pages/Auth';
import { UserDashboard } from './pages/UserDashboard';
import { BettingPage } from './pages/BettingPage';
import { DepositPage } from './pages/DepositPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { useStore } from './lib/store';

function App() {
  const { user, initialize } = useStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <Router>
      <div className="min-h-screen bg-[#0f172a] text-slate-100 selection:bg-emerald-500/30">
        <Routes>
          <Route path="/auth" element={!user ? <Auth /> : <Navigate to="/" />} />
          
          <Route element={<Layout />}>
            <Route path="/" element={user ? <UserDashboard /> : <Navigate to="/auth" />} />
            <Route path="/betting" element={user ? <BettingPage /> : <Navigate to="/auth" />} />
            <Route path="/deposit" element={user ? <DepositPage /> : <Navigate to="/auth" />} />
            <Route 
              path="/admin/*" 
              element={user?.role === 'admin' ? <AdminDashboard /> : <Navigate to="/" />} 
            />
          </Route>
        </Routes>
        <Toaster position="top-right" richColors closeButton />
      </div>
    </Router>
  );
}

export default App;