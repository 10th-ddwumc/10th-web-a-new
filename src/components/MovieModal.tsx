import { memo } from 'react';
import type { Movie } from '../types/movie';

interface Props {
  movie: Movie;
  onClose: () => void;
}

const POSTER_URL = 'https://image.tmdb.org/t/p/w300';
const BACKDROP_URL = 'https://image.tmdb.org/t/p/w780';

const MovieModal = memo(({ movie, onClose }: Props) => {
  const imdbUrl = `https://www.imdb.com/find?q=${encodeURIComponent(movie.title)}`;

  return (
    <div onClick={onClose} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
      <div onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: '16px', width: '100%', maxWidth: '640px', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ position: 'relative' }}>
          {movie.backdrop_path
            ? <img src={`${BACKDROP_URL}${movie.backdrop_path}`} alt="" style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '16px 16px 0 0', display: 'block' }} />
            : <div style={{ width: '100%', height: '220px', background: '#1a1a2e', borderRadius: '16px 16px 0 0' }} />
          }
          <button onClick={onClose} style={{ position: 'absolute', top: '12px', right: '12px', width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(0,0,0,0.6)', border: 'none', color: 'white', fontSize: '16px', cursor: 'pointer' }}>✕</button>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '40px 20px 16px', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))' }}>
            <h2 style={{ margin: '0 0 4px', color: 'white', fontSize: '20px' }}>{movie.title}</h2>
            {movie.original_title !== movie.title && <p style={{ margin: 0, color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>{movie.original_title}</p>}
          </div>
        </div>
        <div style={{ padding: '20px' }}>
          <div style={{ display: 'flex', gap: '20px' }}>
            {movie.poster_path && <img src={`${POSTER_URL}${movie.poster_path}`} alt={movie.title} style={{ width: '120px', borderRadius: '8px', flexShrink: 0, alignSelf: 'flex-start' }} />}
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <span style={{ color: '#2563eb', fontWeight: 'bold', fontSize: '20px' }}>{movie.vote_average.toFixed(1)}</span>
                <span style={{ color: '#666', fontSize: '14px' }}>({movie.vote_count.toLocaleString()} 평가)</span>
              </div>
              <div style={{ marginBottom: '12px', textAlign: 'center' }}>
                <p style={{ margin: '0 0 4px', fontWeight: 'bold', fontSize: '14px' }}>개봉일</p>
                <p style={{ margin: 0, color: '#444', fontSize: '14px' }}>{new Date(movie.release_date).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
              <div style={{ marginBottom: '12px', textAlign: 'center' }}>
                <p style={{ margin: '0 0 6px', fontWeight: 'bold', fontSize: '14px' }}>인기도</p>
                <div style={{ background: '#eee', borderRadius: '4px', height: '6px' }}>
                  <div style={{ background: '#2563eb', height: '6px', borderRadius: '4px', width: `${Math.min(movie.popularity / 5, 100)}%` }} />
                </div>
              </div>
            </div>
          </div>
          <div style={{ marginTop: '16px' }}>
            <p style={{ fontWeight: 'bold', fontSize: '14px', marginBottom: '8px', textAlign: 'center' }}>줄거리</p>
            <p style={{ fontSize: '14px', lineHeight: '1.7', color: '#444', margin: 0 }}>{movie.overview || '줄거리 정보가 없습니다.'}</p>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '20px' }}>
            <a href={imdbUrl} target="_blank" rel="noopener noreferrer" style={{ flex: 1, padding: '12px', background: '#2563eb', color: 'white', borderRadius: '8px', textAlign: 'center' as const, textDecoration: 'none', fontWeight: 'bold', fontSize: '14px', display: 'block' }}>IMDb에서 검색</a>
            <button onClick={onClose} style={{ flex: 1, padding: '12px', background: 'white', border: '1px solid #ddd', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}>닫기</button>
          </div>
        </div>
      </div>
    </div>
  );
});

export default MovieModal;