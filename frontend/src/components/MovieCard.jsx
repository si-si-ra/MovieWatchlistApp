import styles from './MovieCard.module.css';

const GENRE_COLORS = {
  'Sci-Fi': '#4a90e2',
  'Action': '#e25c5c',
  'Comedy': '#f5a623',
  'Drama': '#a78bfa',
  'Horror': '#e25c5c',
  'Thriller': '#f97316',
  'Romance': '#ec4899',
  'Animation': '#3ecf8e',
  'Documentary': '#64748b',
  'Fantasy': '#8b5cf6',
};

function Stars({ rating, onRate }) {
  return (
    <div className={styles.stars} role="group" aria-label="Movie rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          className={`${styles.star} ${n <= rating ? styles.starLit : ''}`}
          onClick={() => onRate(n === rating ? 0 : n)}
          aria-label={`Rate ${n} star${n > 1 ? 's' : ''}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default function MovieCard({ movie, onToggleWatched, onEdit, onDelete, onToggleFavorite, onRate }) {
  const genreColor = GENRE_COLORS[movie.genre] || '#7a7f9a';

  return (
    <article className={`${styles.card} ${movie.watched ? styles.watched : ''}`}>
      {/* Film strip accent */}
      <div className={`${styles.strip} ${movie.watched ? styles.stripWatched : ''}`} aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className={styles.hole} />
        ))}
      </div>

      <div className={styles.body}>
        {/* Poster or placeholder */}
        {movie.poster_url ? (
          <img className={styles.poster} src={movie.poster_url} alt={`${movie.title} poster`} />
        ) : (
          <div className={styles.posterPlaceholder} aria-hidden="true">
            <span>🎬</span>
          </div>
        )}

        <div className={styles.content}>
          <div className={styles.titleRow}>
            <h3 className={styles.title}>{movie.title}</h3>
            <button
              className={`${styles.favBtn} ${movie.favorite ? styles.favActive : ''}`}
              onClick={() => onToggleFavorite(movie)}
              aria-label={movie.favorite ? 'Remove from favourites' : 'Add to favourites'}
            >
              ♥
            </button>
          </div>

          <div className={styles.meta}>
            <span className={styles.genre} style={{ color: genreColor, borderColor: `${genreColor}40`, background: `${genreColor}18` }}>
              {movie.genre}
            </span>
            <span className={styles.year}>{movie.release_year}</span>
            <span className={`${styles.badge} ${movie.watched ? styles.badgeWatched : styles.badgeUnwatched}`}>
              {movie.watched ? 'Watched' : 'Unwatched'}
            </span>
          </div>

          <Stars rating={movie.rating} onRate={(val) => onRate(movie, val)} />

          <div className={styles.actions}>
            <button
              className={`${styles.btn} ${styles.btnWatch}`}
              onClick={() => onToggleWatched(movie)}
            >
              {movie.watched ? '✕ Unwatch' : '✓ Watch'}
            </button>
            <button className={`${styles.btn} ${styles.btnEdit}`} onClick={() => onEdit(movie)}>
              Edit
            </button>
            <button className={`${styles.btn} ${styles.btnDelete}`} onClick={() => onDelete(movie.id)}>
              Delete
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
