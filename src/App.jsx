import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { supabase } from './lib/supabase';
import PasswordGate from './pages/PasswordGate';
import Auth from './pages/Auth';
import ChatApp from './pages/ChatApp';
import Profile from './pages/Profile';
import './App.css';

export default function App() {
  const [passwordVerified, setPasswordVerified] = useState(false);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if password was verified in session
    const verified = sessionStorage.getItem('passwordVerified');
    if (verified) {
      setPasswordVerified(true);
    }

    // Check auth session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!passwordVerified) {
    return <PasswordGate onVerify={() => setPasswordVerified(true)} />;
  }

  if (!session) {
    return <Auth />;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<ChatApp />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}
