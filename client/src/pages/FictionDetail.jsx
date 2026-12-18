import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Star, Eye, User, Plus, Lock, ChevronRight, ImagePlus, Check, X } from 'lucide-react';

export const FictionDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editingCover, setEditingCover] = useState(false);
  const [coverInputVal, setCoverInputVal] = useState('');
  const [savingCover, setSavingCover] = useState(false);

  useEffect(() => {
    fetchFictionDetail();
  }, [id]);

  const fetchFictionDetail = async () => {
    setLoading(true);
    try {
      const res = await api.getFictionById(id);
      setData(res);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateChapter = async () => {
    try {
      const chapter = await api.createChapter({
        fictionId: id,
        title: `Chapter ${(data.chapters?.length || 0) + 1}`,
      });
      navigate(`/editor/${chapter._id}`);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleSaveCover = async () => {
    if (!coverInputVal.trim()) return;
    setSavingCover(true);
    try {
      await api.updateFiction(id, { coverUrl: coverInputVal.trim() });
      setData((prev) => ({ ...prev, fiction: { ...prev.fiction, coverUrl: coverInputVal.trim() } }));
      setEditingCover(false);
    } catch (err) {
      alert(err.message);
    } finally {
      setSavingCover(false);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--text-muted)' }}>Loading story...</div>;
  }

  if (!data || !data.fiction) {
    return <div style={{ textAlign: 'center', padding: '5rem 0' }}>Fiction not found.</div>;
  }

  const { fiction, chapters } = data;
  const isAuthor = user && user._id === fiction.author?._id;
  const publishedChapters = chapters.filter((c) => c.status === 'published' || isAuthor);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2.5rem 1.5rem 5rem 1.5rem' }}>
      
      {/* Fiction Header */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '180px 1fr',
          gap: '2rem',
          paddingBottom: '2.5rem',
          borderBottom: '1px solid var(--border-color)',
          marginBottom: '2.5rem',
        }}
      >
        {/* Cover image + edit overlay for authors */}
        <div style={{ position: 'relative' }}>
          <img
            src={fiction.coverUrl}
            alt={fiction.title}
            style={{ width: '100%', borderRadius: 'var(--radius-md)', aspectRatio: '3/4', objectFit: 'cover', border: '1px solid var(--border-color)', display: 'block' }}
          />
          {isAuthor && !editingCover && (
            <button
              onClick={() => { setEditingCover(true); setCoverInputVal(fiction.coverUrl || ''); }}
              className="btn btn-secondary btn-sm"
              style={{ position: 'absolute', bottom: '0.5rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', whiteSpace: 'nowrap', background: 'rgba(9,9,11,0.85)', backdropFilter: 'blur(4px)' }}
            >
              <ImagePlus size={13} /> Edit Cover
            </button>
          )}
          {isAuthor && editingCover && (
            <div style={{ position: 'absolute', inset: 0, borderRadius: 'var(--radius-md)', background: 'rgba(9,9,11,0.92)', backdropFilter: 'blur(4px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '0.65rem', padding: '1rem' }}>
              <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#fff', margin: 0, textAlign: 'center' }}>Cover Image URL</p>
              <input
                type="url"
                className="input-field"
                value={coverInputVal}
                onChange={(e) => setCoverInputVal(e.target.value)}
                placeholder="https://..."
                style={{ fontSize: '0.775rem' }}
              />
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <button onClick={handleSaveCover} disabled={savingCover} className="btn btn-primary btn-sm" style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem' }}>
                  <Check size={13} /> {savingCover ? 'Saving...' : 'Save'}
                </button>
                <button onClick={() => setEditingCover(false)} className="btn btn-ghost btn-sm">
                  <X size={13} />
                </button>
              </div>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {fiction.genres?.map((g) => (
              <span key={g} style={{ fontSize: '0.725rem', fontWeight: 500, color: 'var(--text-muted)', background: 'var(--bg-surface)', border: '1px solid var(--border-color)', padding: '2px 8px', borderRadius: 'var(--radius-sm)' }}>
                {g}
              </span>
            ))}
          </div>

          <h1 style={{ fontSize: '2rem', fontWeight: 800, lineHeight: 1.2, color: '#ffffff' }}>{fiction.title}</h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <User size={14} color="var(--text-muted)" /> {fiction.author?.username}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#f4f4f5', fontWeight: 600 }}>
              <Star size={14} fill="#e4e4e7" color="#e4e4e7" /> {fiction.rating}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Eye size={14} /> {fiction.views} views
            </span>
          </div>

          <p style={{ color: 'var(--text-main)', lineHeight: 1.7, fontSize: '0.925rem' }}>{fiction.synopsis}</p>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
            {publishedChapters.length > 0 && (
              <Link to={`/read/${publishedChapters[0]._id}`} className="btn btn-primary">
                <BookOpen size={16} /> Read First Chapter
              </Link>
            )}

            {isAuthor && (
              <button onClick={handleCreateChapter} className="btn btn-secondary">
                <Plus size={16} /> Add Chapter
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Chapters Table of Contents */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff' }}>Chapters ({chapters.length})</h2>
        </div>

        {chapters.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No chapters have been released yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {chapters.map((ch) => {
              const canAccess = ch.status === 'published' || isAuthor;

              return (
                <div
                  key={ch._id}
                  className="card-panel"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.85rem 1.15rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <span style={{ fontWeight: 600, color: 'var(--text-dim)', width: '28px', fontSize: '0.85rem' }}>
                      #{ch.chapterNumber}
                    </span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.95rem', color: '#ffffff' }}>{ch.title}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '2px' }}>
                        {ch.wordCount || 0} words • {ch.status === 'draft' ? 'Draft' : 'Published'}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    {isAuthor && (
                      <Link to={`/editor/${ch._id}`} className="btn btn-secondary btn-sm">
                        Edit
                      </Link>
                    )}

                    {canAccess ? (
                      <Link to={`/read/${ch._id}`} className="btn btn-primary btn-sm">
                        Read <ChevronRight size={14} />
                      </Link>
                    ) : (
                      <span className="btn btn-ghost btn-sm" style={{ opacity: 0.4, cursor: 'not-allowed' }}>
                        <Lock size={14} /> Draft
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
};
