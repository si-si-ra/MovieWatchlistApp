import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import MovieCard from '../components/MovieCard';
import SearchBar from '../components/SearchBar';
import styles from './MovieList.module.css';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'unwatched', label: 'Unwatched' },
  { key: 'watched', label: 'Watched' },
  { key: 'favorite', label: 'Faves' },
];

export default function MovieList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  const fetchMovies = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const params = {};
      if (search) params.search = search;
      if (filter === 'watched') params.watched = 'true';
      if (filter === 'unwatched') params.watched = 'false';
      if (filter === 'favorite') params.favorite = 'true';
      const data = await api.getMovies(params);
      setMovies(Array.isArray(data) ? data : data.results ?? []);
    } catch (e) {
      setError('Could not connect to backend. Make sure Django is running on port 8000.');
    } finally {
      setLoading(false);
    }
  }, [search, filter]);

  useEffect(() => {
    const t = setTimeout(fetchMovies, search ? 300 : 0);
    return () => clearTimeout(t);
  }, [fetchMovies, search]);

  const handleToggleWatched = async (movie) => {
    try {
      const updated = await api.patchMovie(movie.id, { watched: !movie.watched });
      setMovies((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
    } catch {
      alert('Failed to update movie.');
    }
  };

  const handleToggleFavorite = async (movie) => {
    try {
      const updated = await api.patchMovie(movie.id, { favorite: !movie.favorite });
      setMovies((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
    } catch {
      alert('Failed to update favourite.');
    }
  };

  const handleRate = async (movie, rating) => {
    try {
      const updated = await api.patchMovie(movie.id, { rating });
      setMovies((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
    } catch {
      alert('Failed to save rating.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this movie?')) return;
    try {
      await api.deleteMovie(id);
      setMovies((prev) => prev.filter((m) => m.id !== id));
    } catch {
      alert('Failed to delete movie.');
    }
  };

  const stats = {
    total: movies.length,
    watched: movies.filter((m) => m.watched).length,
    fav: movies.filter((m) => m.favorite).length,
  };

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>🎬</span>
          <div>
            <h1 className={styles.logoText}>Watchlist</h1>
            <p className={styles.logoSub}>your personal cinema</p>
          </div>
        </div>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>{stats.total}</span>
            <span className={styles.statLabel}>Total</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>{stats.watched}</span>
            <span className={styles.statLabel}>Watched</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>{stats.fav}</span>
            <span className={styles.statLabel}>Faves</span>
          </div>
        </div>
      </header>

      {/* Toolbar */}
      <div className={styles.toolbar}>
        <SearchBar value={search} onChange={setSearch} />
        <div className={styles.filters}>
          {FILTERS.map((f) => (
            <button
              key={f.key}
              className={`${styles.filterBtn} ${filter === f.key ? styles.filterActive : ''}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <button className={styles.addBtn} onClick={() => navigate('/add')}>
          + Add Movie
        </button>
      </div>

      {/* Content */}
      {loading && <p className={styles.status}>Loading movies...</p>}
      {error && <p className={styles.error}>{error}</p>}
      {!loading && !error && movies.length === 0 && (
        <div className={styles.empty}>
          <span>🎥</span>
          <p>No movies found.</p>
          <button className={styles.addBtn} onClick={() => navigate('/add')}>
            Add your first movie
          </button>
        </div>
      )}
      {!loading && !error && movies.length > 0 && (
        <div className={styles.grid}>
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onToggleWatched={handleToggleWatched}
              onEdit={(m) => navigate(`/edit/${m.id}`)}
              onDelete={handleDelete}
              onToggleFavorite={handleToggleFavorite}
              onRate={handleRate}
            />
          ))}
        </div>
      )}
    </div>
  );
}
