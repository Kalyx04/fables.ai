import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Edit3, Plus, Trash2, Eye } from 'lucide-react';

export const WritingDesk = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [fictions, setFictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [synopsis, setSynopsis] = useState('');
  const [genre, setGenre] = useState('Fantasy');
  const [coverUrl, setCoverUrl] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }
    fetchMyFictions();
  }, [user]);

  const fetchMyFictions = async () => {
    setLoading(true);
    try {
      const data = await api.getMyFictions();
      setFictions(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateFiction = async (e) => {
    e.preventDefault();
    try {
      await api.createFiction({
        title,
        synopsis,
        genres: [genre],
        coverUrl: coverUrl || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600',
      });
      setShowModal(false);
      setTitle('');
      setSynopsis('');
      fetchMyFictions();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDeleteFiction = async (id) => {
    if (window.confirm('Delete this story and all its chapters?')) {
      try {
        await api.deleteFiction(id);
        fetchMyFictions();
      } catch (error) {
        alert(error.message);
      }
    }
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2.5rem 1.5rem 5rem 1.5rem' }}>
      
      {/* Writing Desk Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff' }}>Writing Desk</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.2rem', fontSize: '0.9rem' }}>
            Manage your web novels, publish chapters, and view statistics.
          </p>
        </div>

        <button onClick={() => setShowModal(true)} className="btn btn-primary">
          <Plus size={16} /> New Story
        </button>
      </div>

      {/* Story List Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>Loading stories...</div>
      ) : fictions.length === 0 ? (
        <div className="card-panel" style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <h3>No stories created yet</h3>
          <p style={{ marginTop: '0.4rem', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
            Start your author desk by drafting your first story!
          </p>
          <button onClick={() => setShowModal(true)} className="btn btn-primary">
            <Plus size={16} /> Create Fiction
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {fictions.map((f) => (
            <div
              key={f._id}
              className="card-panel"
              style={{
                padding: '1.25rem',
                display: 'flex',
                gap: '1rem',
              }}
            >
              <img
                src={f.coverUrl}
                alt={f.title}
                style={{ width: '85px', height: '120px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}
              />

              <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.35rem' }}>{f.title}</h3>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginBottom: '0.5rem' }}>
                    {f.genres?.join(', ')} • {f.status}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.775rem', color: 'var(--text-muted)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                      <Eye size={13} /> {f.views || 0}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.85rem' }}>
                  <Link to={`/fiction/${f._id}`} className="btn btn-secondary btn-sm" style={{ flexGrow: 1 }}>
                    <Edit3 size={13} /> Manage
                  </Link>
                  <button onClick={() => handleDeleteFiction(f._id)} className="btn btn-ghost btn-sm" style={{ color: '#ef4444' }}>
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Story Modal */}
      {showModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: 'rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <div
            className="card-panel"
            style={{
              width: '100%',
              maxWidth: '500px',
              padding: '1.75rem',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '1.25rem', color: '#ffffff' }}>Create New Story</h2>

            <form onSubmit={handleCreateFiction} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 600, marginBottom: '0.3rem' }}>Title</label>
                <input
                  type="text"
                  required
                  className="input-field"
                  placeholder="Story Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 600, marginBottom: '0.3rem' }}>Genre</label>
                <select className="input-field" value={genre} onChange={(e) => setGenre(e.target.value)}>
                  <option value="Fantasy">Fantasy</option>
                  <option value="Sci-Fi">Sci-Fi</option>
                  <option value="Cyberpunk">Cyberpunk</option>
                  <option value="Adventure">Adventure</option>
                  <option value="Romance">Romance</option>
                  <option value="Mystery">Mystery</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 600, marginBottom: '0.3rem' }}>Synopsis</label>
                <textarea
                  required
                  className="input-field"
                  rows={4}
                  placeholder="Synopsis of your story..."
                  value={synopsis}
                  onChange={(e) => setSynopsis(e.target.value)}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 600, marginBottom: '0.3rem' }}>Cover Image URL</label>
                <input
                  type="url"
                  className="input-field"
                  placeholder="https://images.unsplash.com/..."
                  value={coverUrl}
                  onChange={(e) => setCoverUrl(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.5rem' }}>
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary btn-sm">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm">
                  Create Story
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
