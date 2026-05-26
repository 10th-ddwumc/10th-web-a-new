import { memo } from 'react';
import type { Movie } from '../types/movie';

interface Props {
  movies: Movie[];
  onMovieClick: (movie: Movie) => void;
}

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w300';

const MovieList = memo(({ movies, onMovieClick }: Props) => {
  console.log('MovieList 렌더링됨');

  if (movies.length === 0) return null;

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
      gap: '16px',
      padding: '16px'
    }}>
      {movies.map(movie => (
        <div
          key={movie.id}
          onClick={() => onMovieClick(movie)}
          style={{
            borderRadius: '8px',
            overflow: 'hidden',
            background: '#1a1a2e',
            color: 'white',
            cursor: 'pointer',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.03)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          {movie.poster_path ? (
            <img
              src={`${IMAGE_BASE_URL}${movie.poster_path}`}
              alt={movie.title}
              style={{ width: '100%', display: 'block' }}
            />
          ) : (
            <div style={{
              width: '100%', height: '240px',
              background: '#333',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              No Image
            </div>
          )}
          <div style={{ padding: '8px' }}>
            <p style={{ margin: '0 0 4px', fontWeight: 'bold', fontSize: '13px' }}>
              {movie.title}
            </p>
            <p style={{ margin: '0 0 4px', fontSize: '12px', color: '#aaa' }}>
              {movie.release_date}
            </p>
            <p style={{
              margin: 0, fontSize: '12px', color: '#aaa',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>
              {movie.overview}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
});

export default MovieList;