import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import SideNav from '../components/SideNav';
import ChatWindow from '../components/ChatWindow';
import '../styles/ChatApp.css';
import { LogOut, Menu, X } from 'lucide-react';

export default function ChatApp() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [messages, setMessages] = useState([]);
  const [category, setCategory] = useState('general');
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const messagesEndRef = useRef(null);

  const navigate = useNavigate();

  useEffect(() => {
    getUser();
    fetchMessages(category);
    const unsubscribe = subscribeToMessages(category);
    return unsubscribe;
  }, [category]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);

    if (user) {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      setProfile(data);
    }
  };

  const fetchMessages = async (cat) => {
    const { data } = await supabase
      .from('messages')
      .select('*, profiles(display_name, avatar_url)')
      .eq('category', cat)
      .order('created_at', { ascending: true })
      .limit(100);

    setMessages(data || []);
  };

  const subscribeToMessages = (cat) => {
    const channel = supabase
      .channel(`messages:${cat}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages', filter: `category=eq.${cat}` },
        (payload) => {
          setMessages((prev) => [...prev, payload.new]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !user) return;

    setLoading(true);
    try {
      await supabase.from('messages').insert([
        {
          user_id: user.id,
          content: newMessage,
          category,
        },
      ]);
      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setLoading(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const categories = ['general', 'resources'];

  return (
    <div className="chat-app">
      <SideNav
        category={category}
        onCategoryChange={(cat) => setCategory(cat)}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
      />

      <div className="chat-main">
        <div className="chat-header">
          <div className="header-content">
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h2>{category.charAt(0).toUpperCase() + category.slice(1)} Chat</h2>
            <div className="header-actions">
              <button onClick={() => navigate('/profile')} className="profile-btn">
                {profile?.display_name || 'Profile'}
              </button>
              <button onClick={handleLogout} className="logout-btn">
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>

        <ChatWindow messages={messages} profile={profile} messagesEndRef={messagesEndRef} />

        <div className="chat-input-container">
          <form onSubmit={sendMessage} className="chat-input-form">
            <input
              type="text"
              placeholder={`Message in #${category}...`}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              disabled={loading}
            />
            <button type="submit" disabled={loading || !newMessage.trim()}>
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
