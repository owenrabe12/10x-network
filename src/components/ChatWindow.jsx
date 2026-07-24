import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import '../styles/ChatWindow.css';

export default function ChatWindow({ messages, profile, messagesEndRef }) {
  const formatTime = (timestamp) => {
    try {
      return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
    } catch {
      return 'now';
    }
  };

  const isUrl = (text) => {
    try {
      new URL(text);
      return true;
    } catch {
      return text.startsWith('http://') || text.startsWith('https://');
    }
  };

  const renderMessageContent = (content) => {
    // Simple URL detection and linking
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = content.split(urlRegex);

    return parts.map((part, idx) => {
      if (isUrl(part)) {
        return (
          <a key={idx} href={part} target="_blank" rel="noopener noreferrer" className="message-link">
            {part}
          </a>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  };

  if (messages.length === 0) {
    return (
      <div className="chat-window empty">
        <div className="empty-state">
          <p>No messages yet. Start the conversation!</p>
        </div>
        <div ref={messagesEndRef} />
      </div>
    );
  }

  return (
    <div className="chat-window">
      <div className="messages-container">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`message ${msg.user_id === profile?.id ? 'own-message' : 'other-message'}`}
          >
            <div className="message-content">
              <div className="message-header">
                <span className="message-author">
                  {msg.profiles?.display_name || 'Anonymous'}
                </span>
                <span className="message-time">{formatTime(msg.created_at)}</span>
              </div>
              <div className="message-body">{renderMessageContent(msg.content)}</div>
            </div>
          </div>
        ))}
      </div>
      <div ref={messagesEndRef} />
    </div>
  );
}
