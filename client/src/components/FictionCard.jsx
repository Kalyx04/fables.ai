import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Star, User } from 'lucide-react';

export const FictionCard = ({ fiction }) => {
  return (
    <Link
      to={`/fiction/${fiction._id}`}
      style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', height: '100%' }}
    >
      <div
        className="card-panel"
        style={{
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          position: 'relative',
        }}
      >
        {/* Cover Image Header */}
        <div style={{ position: 'relative', aspectRatio: '3/4', width: '100%', overflow: 'hidden', background: '#121215' }}>
          <img
            src={fiction.coverUrl}
            alt={fiction.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
            onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          />

          {/* Rating Badge */}
          <div
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              background: 'rgba(9, 9, 11, 0.85)',
              backdropFilter: 'blur(4px)',
              padding: '3px 8px',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.75rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '3px',
              color: '#f4f4f5',
              border: '1px solid var(--border-color)',
            }}
          >
            <Star size={12} fill="#e4e4e7" color="#e4e4e7" /> {fiction.rating || 4.9}
          </div>

          {/* Status Badge */}
          <div
            style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              background: 'rgba(9, 9, 11, 0.85)',
              backdropFilter: 'blur(4px)',
              color: '#a1a1aa',
              border: '1px solid var(--border-color)',
              padding: '2px 7px',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.7rem',
              fontWeight: 500,
            }}
          >
            {fiction.status}
          </div>
        </div>

        {/* Content Details */}
        <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '0.5rem' }}>
          
          {/* Genre Tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {fiction.genres?.map((genre, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 500,
                  color: 'var(--text-muted)',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-color)',
                  padding: '1px 6px',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                {genre}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3
            style={{
              fontSize: '1.05rem',
              fontWeight: 700,
              color: '#ffffff',
              lineHeight: 1.3,
            }}
          >
            {fiction.title}
          </h3>

          {/* Synopsis snippet */}
          <p
            style={{
              fontSize: '0.825rem',
              color: 'var(--text-muted)',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              flexGrow: 1,
              lineHeight: 1.5,
            }}
          >
            {fiction.synopsis}
          </p>

          {/* Card Footer: Author & Stats */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '0.65rem',
              borderTop: '1px solid var(--border-color)',
              fontSize: '0.775rem',
              color: 'var(--text-dim)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <User size={13} color="var(--text-muted)" />
              <span>{fiction.author?.username || 'Author'}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
              <Eye size={13} /> {fiction.views || 0}
            </div>
          </div>

        </div>
      </div>
    </Link>
  );
};
