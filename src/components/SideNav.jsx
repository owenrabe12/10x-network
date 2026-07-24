import React from 'react';
import {
  Hash,
  Instagram,
  BookOpen,
} from 'lucide-react';
import '../styles/SideNav.css';

export default function SideNav({ category, onCategoryChange, mobileMenuOpen, onToggleMobileMenu }) {
  const categories = [
    { id: 'general', label: 'general', icon: Hash },
    { id: 'resources', label: 'resources', icon: BookOpen },
  ];

  const platforms = [
    {
      name: 'Instagram',
      url: 'https://instagram.com',
      icon: Instagram,
      color: '#E4405F',
    },
    {
      name: 'TikTok',
      url: 'https://tiktok.com',
      icon: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.1 1.75 2.9 2.9 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.07A6.85 6.85 0 0 0 5 20.1a6.85 6.85 0 0 0 11.13-4.98v-6.7a7.24 7.24 0 0 0 4.46 1.36v-3.4a7 7 0 0 1-.41-.01z" />
        </svg>
      ),
      color: '#000000',
    },
    {
      name: 'X (Twitter)',
      url: 'https://twitter.com',
      icon: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 9-1.5 9-1.5z" />
        </svg>
      ),
      color: '#000000',
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com',
      icon: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
      color: '#0A66C2',
    },
    {
      name: 'Handshake',
      url: 'https://joinhandshake.com',
      icon: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M11 17l-5-5m10-7H8a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2z" />
          <path d="M9 9h6m-2 4h2" />
        </svg>
      ),
      color: '#4A90E2',
    },
    {
      name: 'Claude AI',
      url: 'https://claude.ai',
      icon: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="7" fill="white" />
        </svg>
      ),
      color: '#9D8189',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com',
      icon: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11z" />
        </svg>
      ),
      color: '#00A67E',
    },
  ];

  return (
    <>
      {mobileMenuOpen && <div className="mobile-overlay" onClick={onToggleMobileMenu} />}
      <nav className={`side-nav ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="nav-header">
          <h1 className="nav-title">10X Network</h1>
        </div>

        <div className="nav-channels">
          <p className="nav-label">Channels</p>
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                className={`channel-btn ${category === cat.id ? 'active' : ''}`}
                onClick={() => {
                  onCategoryChange(cat.id);
                  onToggleMobileMenu();
                }}
              >
                <Icon size={18} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <hr className="nav-divider" />

        <div className="nav-platforms">
          <p className="nav-label">Platforms</p>
          <div className="platforms-grid">
            {platforms.map((platform) => {
              const Icon = platform.icon;
              return (
                <a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="platform-btn"
                  title={platform.name}
                  style={{ color: platform.color }}
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
