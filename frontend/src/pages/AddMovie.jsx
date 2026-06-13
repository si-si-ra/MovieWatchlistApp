import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import styles from './AddMovie.module.css';

const GENRES = [
  'Action', 'Animation', 'Comedy', 'Documentary', 'Drama',
  'Fantasy', 'Horror', 'Romance', 'Sci-Fi', 'Thriller',
];

const CURRENT_YEAR = new Date().getFullYear();

function StarPicker({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className={styles.stars} role="group" aria-label="Select rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className={`${styles.star} ${n <= (hover || value) ? styles.starLit : ''}`}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange(n === value ? 0 : n)}
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
        >
          ★
        </button>
      ))}
      {value > 0 && (
        <span className={styles.ratingLabel}>{value}/5</span>
      )}
    </div>
  );
}

export default function AddMovie() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    title: '',
    genre: '',
    release_year: CURRENT_YEAR,
    poster_url: '',
    rating: 0,
    watched: false,
    favorite: false,
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    api.getMovie(id)
      .then((data) => {
        setForm({
          title: data.title,
          genre: data.genre,
          release_year: data.release_year,
          poster_url: data.poster_url || '',
          rating: data.rating,
          watched: data.watched,
          favorite: data.favorite,
        });
      })
      .catch(() => setError('Could not load movie data.'))
      .finally(() => setFetching(false));
  }, [id, isEdit]);

  const set = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError('Title is required.');
    if (!form.genre) return setError('Please select a genre.');
    const year = Number(form.release_year);
    if (year < 1900 || year > 2030) return setError('Enter a valid year between 1900 and 2030.');
    try {
      setLoading(true);
      setError('');
      const payload = { ...form, release_year: year };
      if (isEdit) {
        await api.updateMovie(id, payload);
      } else {
        await api.createMovie(payload);
      }
      navigate('/');
    } catch {
      setError('Failed to save movie. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <p className={styles.status}>Loading...</p>;

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <button className={styles.backBtn} onClick={() => navigate('/')} aria-label="Go back">
            ← Back
          </button>
          <h1 className={styles.title}>{isEdit ? 'Edit movie' : 'Add movie'}</h1>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {error && <p className={styles.error}>{error}</p>}

          <div className={styles.field}>
            <label htmlFor="title" className={styles.label}>Title *</label>
            <input
              id="title"
              className={styles.input}
              type="text"
              value={form.title}
              onChange={set('title')}
              placeholder="e.g. Inception"
              autoFocus
            />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="genre" className={styles.label}>Genre *</label>
              <select id="genre" className={styles.input} value={form.genre} onChange={set('genre')}>
                <option value="">Select genre</option>
                {GENRES.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="year" className={styles.label}>Release year *</label>
              <input
                id="year"
                className={styles.input}
                type="number"
                value={form.release_year}
                onChange={set('release_year')}
                min="1900"
                max="2030"
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="poster" className={styles.label}>Poster URL (optional)</label>
            <input
              id="poster"
              className={styles.input}
              type="url"
              value={form.poster_url}
              onChange={set('poster_url')}
              placeholder="https://..."
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Rating</label>
            <StarPicker value={form.rating} onChange={(v) => setForm((p) => ({ ...p, rating: v }))} />
          </div>

          <div className={styles.checkboxRow}>
            <label className={styles.checkLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={form.watched}
                onChange={set('watched')}
              />
              Already watched
            </label>
            <label className={styles.checkLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={form.favorite}
                onChange={set('favorite')}
              />
              Mark as favourite
            </label>
          </div>

          <div className={styles.formActions}>
            <button type="button" className={styles.cancelBtn} onClick={() => navigate('/')}>
              Cancel
            </button>
            <button type="submit" className={styles.saveBtn} disabled={loading}>
              {loading ? 'Saving...' : isEdit ? 'Save changes' : 'Add movie'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
