import React from 'react';
import { Feather } from 'lucide-react';

export const Footer = () => {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-color)',
        padding: '2rem 1.5rem',
        marginTop: 'auto',
        background: 'var(--bg-main)',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          fontSize: '0.825rem',
          color: 'var(--text-muted)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Feather size={15} color="var(--text-muted)" />
          <span style={{ fontWeight: 600, color: '#ffffff' }}>Fables.ai</span>
          <span>— Minimalist Web Novel Engine</span>
        </div>

        <div>
          Kindle reading experience • Notion writing desk
        </div>
      </div>
    </footer>
  );
};
