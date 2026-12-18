import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { FictionCard } from '../components/FictionCard';
import { Search, Compass } from 'lucide-react';

const GENRES = ['All', 'Fantasy', 'Sci-Fi', 'Cyberpunk', 'Adventure', 'Romance', 'Mystery'];

export const Home = () => {
  const [fictions, setFictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    fetchFictions();
  }, [selectedGenre, sort]);

  const fetchFictions = async () => {
    setLoading(true);
    try {
      const data = await api.getFictions({
        search,
        genre: selectedGenre,
        sort,
      });
      setFictions(data);
    } catch (error) {
      console.error('Error fetching fictions', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchFictions();
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem 4rem 1.5rem' }}>
      
      {/* Hero Header Section */}
      <div
        style={{
          padding: '4rem 0 3rem',
          textAlign: 'center',
          borderBottom: '1px solid var(--border-color)',
          marginBottom: '2.5rem',
        }}
      >
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1rem', letterSpacing: '-0.03em', color: '#ffffff' }}>
            Stories, simplified.
          </h1>

          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.6 }}>
            A distraction-free web novel platform for readers and writers. Clean typography, paper aesthetics, and effortless drafting.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '0.5rem', maxWidth: '480px', margin: '0 auto' }}>
            <div style={{ position: 'relative', flexGrow: 1 }}>
              <Search
                size={16}
                color="var(--text-muted)"
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                className="input-field"
                placeholder="Search web novels..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ paddingLeft: '2.25rem' }}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Genre Filter & Sorting Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '2rem',
        }}
      >
        {/* Genre Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
          <Compass size={16} color="var(--text-muted)" style={{ marginRight: '4px' }} />
          {GENRES.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`btn btn-sm ${selectedGenre === genre ? 'btn-primary' : 'btn-secondary'}`}
              style={{ borderRadius: 'var(--radius-full)' }}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Sort Select */}
        <div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="input-field"
            style={{ width: 'auto', padding: '0.35rem 0.75rem', fontSize: '0.8rem', cursor: 'pointer' }}
          >
            <option value="newest">Newest Releases</option>
            <option value="popular">Most Popular</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Fictions Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
          Loading fables library...
        </div>
      ) : fictions.length === 0 ? (
        <div
          className="card-panel"
          style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}
        >
          <h3>No fictions found</h3>
          <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>Try adjusting your search query or genre filter.</p>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {fictions.map((fiction) => (
            <FictionCard key={fiction._id} fiction={fiction} />
          ))}
        </div>
      )}

    </div>
  );
};
