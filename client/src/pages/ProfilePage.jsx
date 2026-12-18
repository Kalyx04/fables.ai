import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { MapPin, Globe, Calendar, BookOpen, Edit, Star, Eye, User as UserIcon } from 'lucide-react';

export const ProfilePage = () => {
  const { username } = useParams();
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [fictions, setFictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [fictionsLoaded, setFictionsLoaded] = useState(false);

  const isOwner = currentUser && currentUser.username === username;

  useEffect(() => {
    setLoading(true);
    setProfile(null);
    setFictions([]);
    setFictionsLoaded(false);
    setActiveTab('overview');

    api.getUserProfile(username)
      .then(({ user }) => setProfile(user))
      .catch(() => navigate('/'))
      .finally(() => setLoading(false));
  }, [username]);

  useEffect(() => {
    if (activeTab === 'fictions' && !fictionsLoaded && profile) {
      api.getUserFictions(username)
        .then((data) => {
          setFictions(data);
          setFictionsLoaded(true);
        })
        .catch(console.error);
    }
  }, [activeTab, fictionsLoaded, profile, username]);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--text-muted)' }}>
        Loading profile...
      </div>
    );
  }

  if (!profile) return null;

  const joinDate = new Date(profile.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const tabs = ['overview', 'fictions'];

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', paddingBottom: '5rem' }}>

      {/* ─── Banner ─── */}
      <div style={{ position: 'relative', height: '220px', background: 'var(--bg-surface)', overflow: 'hidden', borderBottom: '1px solid var(--border-color)' }}>
        {profile.banner ? (
          <img
            src={profile.banner}
            alt="banner"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div style={{
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)',
          }} />
        )}

        {/* Avatar overlaid on banner */}
        <div style={{
          position: 'absolute',
          bottom: '-50px',
          left: '2rem',
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          border: '4px solid var(--bg-main)',
          overflow: 'hidden',
          background: 'var(--bg-surface)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2.5rem',
          fontWeight: 800,
          color: '#fff',
        }}>
          {profile.avatar ? (
            <img src={profile.avatar} alt={profile.username} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <span>{profile.username.charAt(0).toUpperCase()}</span>
          )}
        </div>
      </div>

      {/* ─── Profile Header ─── */}
      <div style={{ padding: '0 2rem', marginTop: '60px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.15rem' }}>
            {profile.username}
          </h1>
          <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Calendar size={13} /> Joined {joinDate}
          </p>
        </div>

        {isOwner && (
          <Link to="/settings/profile" className="btn btn-secondary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Edit size={14} /> Edit Profile
          </Link>
        )}
      </div>

      {/* ─── Main Layout ─── */}
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '2rem', padding: '1.5rem 2rem', alignItems: 'start' }}>

        {/* Sidebar */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card-panel" style={{ padding: '1.25rem' }}>
            <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              About
            </h3>

            {profile.bio ? (
              <p style={{ fontSize: '0.875rem', color: 'var(--text-main)', lineHeight: 1.65, marginBottom: '1rem' }}>
                {profile.bio}
              </p>
            ) : (
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontStyle: 'italic', marginBottom: '1rem' }}>
                No bio written yet.
              </p>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {profile.location && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                  <MapPin size={14} />
                  <span>{profile.location}</span>
                </div>
              )}
              {profile.website && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.825rem' }}>
                  <Globe size={14} color="var(--text-muted)" />
                  <a href={profile.website} target="_blank" rel="noopener noreferrer"
                    style={{ color: 'var(--accent)', textDecoration: 'underline', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {profile.website.replace(/^https?:\/\//, '')}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="card-panel" style={{ padding: '1.25rem' }}>
            <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Stats
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div style={{ textAlign: 'center', background: 'var(--bg-main)', borderRadius: 'var(--radius-sm)', padding: '0.75rem 0.5rem', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff' }}>{profile.stats?.fictions || 0}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>Fictions</div>
              </div>
              <div style={{ textAlign: 'center', background: 'var(--bg-main)', borderRadius: 'var(--radius-sm)', padding: '0.75rem 0.5rem', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff' }}>0</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>Reviews</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div>
          {/* Tabs */}
          <div style={{ display: 'flex', gap: '0.25rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.25rem' }}>
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '0.6rem 1.1rem',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  background: 'transparent',
                  border: 'none',
                  borderBottom: activeTab === tab ? '2px solid #ffffff' : '2px solid transparent',
                  color: activeTab === tab ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                  transition: 'color 0.15s, border-color 0.15s',
                  marginBottom: '-1px',
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="card-panel" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              <BookOpen size={36} style={{ marginBottom: '0.75rem', opacity: 0.4 }} />
              <p style={{ fontSize: '0.9rem' }}>Recent activity will appear here.</p>
            </div>
          )}

          {/* Fictions Tab */}
          {activeTab === 'fictions' && (
            <div>
              {!fictionsLoaded ? (
                <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>Loading fictions...</div>
              ) : fictions.length === 0 ? (
                <div className="card-panel" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <p>No fictions published yet.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {fictions.map((f) => (
                    <Link
                      key={f._id}
                      to={`/fiction/${f._id}`}
                      className="card-panel"
                      style={{ display: 'flex', gap: '1rem', padding: '1rem', textDecoration: 'none', alignItems: 'center' }}
                    >
                      <img
                        src={f.coverUrl}
                        alt={f.title}
                        style={{ width: '60px', height: '85px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', flexShrink: 0 }}
                      />
                      <div style={{ flexGrow: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 700, color: '#ffffff', marginBottom: '0.25rem', fontSize: '0.975rem' }}>
                          {f.title}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                          {f.genres?.join(', ')} • {f.status}
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-main)', lineHeight: 1.5, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                          {f.synopsis}
                        </p>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', alignItems: 'flex-end', flexShrink: 0, fontSize: '0.775rem', color: 'var(--text-muted)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Star size={12} fill="currentColor" /> {f.rating || 4.8}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Eye size={12} /> {f.views || 0}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
