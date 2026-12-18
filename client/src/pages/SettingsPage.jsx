import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Save, User, Image, MapPin, Globe, Info } from 'lucide-react';

const ImageUrlInput = ({ label, value, onChange, placeholder, aspectRatio = '1/1' }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
    <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-main)' }}>{label}</label>

    {/* Live Preview */}
    {value && (
      <div style={{
        width: aspectRatio === '3/1' ? '100%' : '80px',
        height: aspectRatio === '3/1' ? '120px' : '80px',
        borderRadius: aspectRatio === '3/1' ? 'var(--radius-sm)' : '50%',
        overflow: 'hidden',
        border: '2px solid var(--border-color)',
        background: 'var(--bg-surface)',
      }}>
        <img
          src={value}
          alt="preview"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      </div>
    )}

    <input
      type="url"
      className="input-field"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>
      Paste a direct image URL (e.g. from Imgur, Unsplash, etc.)
    </p>
  </div>
);

export const SettingsPage = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    avatar: '',
    banner: '',
    bio: '',
    location: '',
    website: '',
    gender: '',
    birthDate: '',
  });

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }
    setForm({
      avatar: user.avatar || '',
      banner: user.banner || '',
      bio: user.bio || '',
      location: user.location || '',
      website: user.website || '',
      gender: user.gender || '',
      birthDate: user.birthDate ? user.birthDate.slice(0, 10) : '',
    });
  }, [user]);

  const handleChange = (field) => (value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const updated = await api.updateProfile(form);
      updateUser(updated);
      setSaved(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!user) return null;

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '2.5rem 1.5rem 5rem' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <Link to={`/profile/${user.username}`} className="btn btn-ghost btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <ArrowLeft size={15} /> Back to Profile
        </Link>
      </div>

      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.25rem' }}>
        Profile Settings
      </h1>
      <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
        Customize how others see you on Fables.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

        {/* Section: Images */}
        <div className="card-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h2 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.4rem', margin: 0 }}>
            <Image size={15} /> Images
          </h2>

          {/* Banner preview strip */}
          <div style={{ borderRadius: 'var(--radius-sm)', overflow: 'hidden', height: '120px', background: 'linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%)', position: 'relative', border: '1px solid var(--border-color)' }}>
            {form.banner && (
              <img src={form.banner} alt="banner preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={(e) => { e.target.style.display = 'none'; }} />
            )}
            {/* Avatar bubble on top of banner preview */}
            <div style={{
              position: 'absolute', bottom: '-20px', left: '1rem',
              width: '60px', height: '60px', borderRadius: '50%',
              border: '3px solid var(--bg-main)', overflow: 'hidden',
              background: 'var(--bg-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {form.avatar
                ? <img src={form.avatar} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(e) => { e.target.style.display = 'none'; }} />
                : <span style={{ fontWeight: 800, fontSize: '1.25rem', color: '#fff' }}>{user.username.charAt(0).toUpperCase()}</span>
              }
            </div>
          </div>
          <div style={{ height: '20px' }} />

          <ImageUrlInput
            label="Avatar URL"
            value={form.avatar}
            onChange={handleChange('avatar')}
            placeholder="https://i.imgur.com/your-avatar.jpg"
            aspectRatio="1/1"
          />
          <ImageUrlInput
            label="Banner URL"
            value={form.banner}
            onChange={handleChange('banner')}
            placeholder="https://images.unsplash.com/photo-..."
            aspectRatio="3/1"
          />
        </div>

        {/* Section: About */}
        <div className="card-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.4rem', margin: 0 }}>
            <Info size={15} /> About
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-main)' }}>Bio</label>
            <textarea
              className="input-field"
              rows={4}
              maxLength={500}
              placeholder="Tell the world about yourself..."
              value={form.bio}
              onChange={(e) => handleChange('bio')(e.target.value)}
              style={{ resize: 'vertical' }}
            />
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0, textAlign: 'right' }}>
              {form.bio.length}/500
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <MapPin size={13} /> Location
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="City, Country"
              maxLength={100}
              value={form.location}
              onChange={(e) => handleChange('location')(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Globe size={13} /> Website
            </label>
            <input
              type="url"
              className="input-field"
              placeholder="https://yourwebsite.com"
              value={form.website}
              onChange={(e) => handleChange('website')(e.target.value)}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-main)' }}>Gender</label>
              <select
                className="input-field"
                value={form.gender}
                onChange={(e) => handleChange('gender')(e.target.value)}
              >
                <option value="">Prefer not to say</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Non-binary">Non-binary</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-main)' }}>Birthday</label>
              <input
                type="date"
                className="input-field"
                value={form.birthDate}
                onChange={(e) => handleChange('birthDate')(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Error / Success */}
        {error && (
          <p style={{ color: '#ef4444', fontSize: '0.85rem', background: 'rgba(239,68,68,0.1)', padding: '0.65rem 1rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(239,68,68,0.3)' }}>
            {error}
          </p>
        )}
        {saved && (
          <p style={{ color: '#22c55e', fontSize: '0.85rem', background: 'rgba(34,197,94,0.1)', padding: '0.65rem 1rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(34,197,94,0.3)' }}>
            Profile saved successfully!
          </p>
        )}

        {/* Submit */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="btn btn-primary" disabled={saving} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Save size={15} />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SettingsPage;
