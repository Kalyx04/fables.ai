import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Feather, BookOpen, Edit3, LogOut, Settings } from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav style={{ borderBottom: '1px solid var(--border-color)', background: 'var(--bg-main)', position: 'sticky', top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0.75rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
          <div style={{ background: '#ffffff', color: '#09090b', padding: '0.4rem', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Feather size={18} />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.5px' }}>
            Fables<span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>.ai</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/" className="btn btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <BookOpen size={16} /> Library
          </Link>

          {user ? (
            <>
              <Link to="/desk" className="btn btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Edit3 size={16} /> Writing Desk
              </Link>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', paddingLeft: '0.5rem', borderLeft: '1px solid var(--border-color)' }}>
                <img
                  src={user.avatar}
                  alt={user.username}
                  style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--border-color)' }}
                />
                <Link
                  to={`/profile/${user.username}`}
                  style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-main)', textDecoration: 'none' }}
                >
                  {user.username}
                </Link>
                <Link to="/settings/profile" className="btn btn-ghost btn-sm" title="Settings">
                  <Settings size={15} />
                </Link>
                <button onClick={logout} className="btn btn-ghost btn-sm" title="Log out">
                  <LogOut size={15} />
                </button>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Link to="/auth?mode=login" className="btn btn-ghost btn-sm">
                Sign In
              </Link>
              <Link to="/auth?mode=register" className="btn btn-primary btn-sm">
                Get Started
              </Link>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
};
