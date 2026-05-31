import { useEffect, useState } from 'react';
import axios from 'axios';
import type { MovieDetail, Credits } from '../types/movie';
import { LoadingSpinner } from './LoadingSpinner';

const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

interface MovieDetailModalProps {
  movieId: number;
  language: string;
  onClose: () => void;
}

export default function MovieDetailModal({ movieId, language, onClose }: MovieDetailModalProps) {
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [credits, setCredits] = useState<Credits | null>(null);
  const [isPending, setIsPending] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsPending(true);
        setIsError(false);

        const [movieRes, creditsRes] = await Promise.all([
          axios.get<MovieDetail>(`${BASE_URL}/movie/${movieId}?language=${language}`, {
            headers: { Authorization: `Bearer ${import.meta.env.VITE_TMDB_KEY}` },
          }),
          axios.get<Credits>(`${BASE_URL}/movie/${movieId}/credits?language=${language}`, {
            headers: { Authorization: `Bearer ${import.meta.env.VITE_TMDB_KEY}` },
          }),
        ]);
        setMovie(movieRes.data);
        setCredits(creditsRes.data);
      } catch {
        setIsError(true);
      } finally {
        setIsPending(false);
      }
    };
    fetchData();
  }, [movieId, language]);

  if (isPending) {
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-md">
        <LoadingSpinner />
      </div>
    );
  }

  if (isError || !movie) {
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-md" onClick={onClose}>
        <div className="bg-neutral-900 p-6 rounded-xl max-w-sm text-center shadow-xl border border-neutral-800 text-white" onClick={(e) => e.stopPropagation()}>
          <p className="text-red-400 font-bold mb-4">정보를 불러오지 못했습니다.</p>
          <button onClick={onClose} className="px-4 py-2 bg-neutral-700 hover:bg-neutral-600 text-white rounded-md transition-colors cursor-pointer">
            닫기
          </button>
        </div>
      </div>
    );
  }

  const director = credits?.crew?.find((c) => c.job === 'Director');

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-4 overflow-y-auto" onClick={onClose}>
      <div 
        className="relative w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden my-auto text-white border border-neutral-800 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div 
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{ backgroundImage: `url(${IMG_URL}${movie.backdrop_path || movie.poster_path})` }}
        />
        <div className="absolute inset-0 bg-black/75 backdrop-blur-md" />

        <button 
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-white transition-colors cursor-pointer z-20 bg-black/30 p-1.5 rounded-full"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="relative z-10 p-8 overflow-y-auto w-full">
          <div className="flex flex-col sm:flex-row gap-8">
            <img
              src={`${IMG_URL}${movie.poster_path}`}
              alt={movie.title}
              className="w-48 rounded-xl shadow-lg self-center sm:self-start border border-neutral-700/50 shrink-0"
            />
            <div className="flex flex-col justify-center gap-2">
              <h1 className="text-3xl font-bold tracking-tight">{movie.title}</h1>
              <p className="text-gray-300 text-sm">
                {movie.release_date} · {movie.runtime ? `${movie.runtime}분` : '-'}
              </p>
              <p className="text-yellow-400 font-semibold flex items-center gap-1">
                ★ {movie.vote_average?.toFixed(1)}
              </p>
              <p className="text-gray-200 text-sm leading-relaxed mt-1 max-w-2xl whitespace-pre-wrap font-normal">
                {movie.overview || "등록된 줄거리 정보가 없습니다."}
              </p>
              <div className="text-gray-400 text-sm mt-2 flex flex-col gap-0.5">
                <p>장르: {movie.genres?.map((g) => g.name).join(', ') || '-'}</p>
                {director && <p>감독: {director.name}</p>}
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6">
            <h2 className="text-xl font-bold mb-5 tracking-wide">출연진</h2>
            {credits?.cast && credits.cast.length > 0 ? (
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-6 pb-2">
                {credits.cast.slice(0, 10).map((actor) => (
                  <div key={actor.id} className="flex flex-col items-center min-w-20 text-center group">
                    <div className="w-20 h-20 rounded-full overflow-hidden shadow-md border border-neutral-700/50 bg-neutral-800">
                      <img
                        src={actor.profile_path ? `${IMG_URL}${actor.profile_path}` : '/profile.jpg'}
                        onError={(e) => { e.currentTarget.src = '/profile.jpg'; }}
                        alt={actor.name}
                        className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>
                    <p className="text-xs font-semibold mt-2.5 text-gray-100 truncate w-full">{actor.name}</p>
                    <p className="text-[11px] text-gray-400 mt-0.5 truncate w-full leading-tight">{actor.character}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 text-sm">등록된 출연진 정보가 없습니다.</p>
            )}
          </div>

          <div className="flex justify-end gap-3 mt-8 border-t border-white/10 pt-5">
            <a
              href={`https://www.imdb.com/find?q=${encodeURIComponent(movie.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#3b82f6] hover:bg-blue-600 text-white font-medium text-xs rounded-lg transition-colors shadow-md cursor-pointer"
            >
              IMDb에서 검색
            </a>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-gray-300 font-medium text-xs rounded-lg border border-neutral-700 transition-colors cursor-pointer"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}