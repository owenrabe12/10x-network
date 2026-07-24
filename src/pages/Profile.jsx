import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { ArrowLeft, Save } from 'lucide-react';
import '../styles/Profile.css';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getProfile();
  }, []);

  const getProfile = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);

    if (user) {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      setProfile(data);
      setDisplayName(data?.display_name || '');
      setBio(data?.bio || '');
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!user || !displayName.trim()) {
      setMessage('Display name is required');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      await supabase
        .from('profiles')
        .update({
          display_name: displayName,
          bio: bio,
          updated_at: new Date(),
        })
        .eq('id', user.id);

      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error updating profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <button onClick={() => navigate('/')} className="back-btn">
            <ArrowLeft size={24} />
          </button>
          <h1>My Profile</h1>
        </div>

        <div className="profile-card">
          <div className="profile-info">
            <div className="profile-email">
              <label>Email</label>
              <p>{user?.email || 'Loading...'}</p>
            </div>

            <form onSubmit={handleSaveProfile} className="profile-form">
              <div className="form-group">
                <label htmlFor="displayName">Display Name</label>
                <input
                  id="displayName"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  disabled={loading}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="bio">Bio</label>
                <textarea
                  id="bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  disabled={loading}
                  placeholder="Tell us about yourself..."
                  rows="4"
                />
              </div>

              <button type="submit" disabled={loading} className="save-btn">
                <Save size={20} />
                {loading ? 'Saving...' : 'Save Profile'}
              </button>
            </form>

            {message && <p className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>{message}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
