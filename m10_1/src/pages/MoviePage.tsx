import { useEffect, useState, FormEvent } from "react";
import axios from 'axios';
import type { Movie, MovieResponse } from "../types/movie";
import MovieCard from "../components/MovieCard";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { useParams } from "react-router-dom";
import MovieDetailModal from "../components/MovieDetailModal";

export default function MoviePage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isPending, setIsPending] = useState(false);
  const [isError, setIsError] = useState(false);
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [includeAdult, setIncludeAdult] = useState<boolean>(false);
  const [language, setLanguage] = useState<string>('ko-KR');
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);

  const { category } = useParams<{ category: string }>();

  useEffect((): void => {
    setPage(1);
    setKeyword('');
    setSearchQuery('');
    setSelectedMovieId(null);
  }, [category]);

  useEffect((): void => {
    const fetchMovies = async (): Promise<void> => {
      setIsPending(true);
      try {
        const url = searchQuery.trim()
          ? `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(searchQuery)}&language=${language}&page=${page}&include_adult=${includeAdult}`
          : `https://api.themoviedb.org/3/movie/${category}?language=${language}&page=${page}&include_adult=${includeAdult}`;

        const { data } = await axios.get<MovieResponse>(url, {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_KEY}`,
          },
        });
        setMovies(data.results || []);
      } catch {
        setIsError(true);
      } finally {
        setIsPending(false);
      }
    };
    fetchMovies();
  }, [page, category, searchQuery, includeAdult, language]);

  const handleSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!keyword.trim()) return;
    setPage(1);
    setSearchQuery(keyword.trim());
  };

  if (isError) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#fdfdf5]">
        <span className="text-red-500 text-2xl font-bold">Error</span>
      </div>
    );
  }

  return (
    <div className="bg-[#fdfdf5] min-h-screen">
      <div className="flex justify-center p-6 bg-[#fdfdf5]">
        <form onSubmit={handleSearchSubmit} className="w-full max-w-[800px] bg-white p-6 rounded-2xl shadow-sm border border-[#e7e3da] flex flex-col gap-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-gray-600 flex items-center gap-1">🎬 영화 제목</span>
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="영화 제목을 입력하세요"
                className="w-full px-4 py-2.5 border border-[#e7e3da] bg-white text-gray-800 text-base rounded-lg outline-none focus:border-[#8d3c3e] transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-gray-600 flex items-center gap-1">⚙️ 옵션</span>
              <label className="flex items-center h-full gap-2 px-4 border border-[#e7e3da] rounded-lg cursor-pointer select-none text-gray-700 bg-white">
                <input
                  type="checkbox"
                  checked={includeAdult}
                  onChange={(e) => {
                    setPage(1);
                    setIncludeAdult(e.target.checked);
                  }}
                  className="w-4 h-4 accent-[#8d3c3e] cursor-pointer"
                />
                <span>성인 콘텐츠 표시</span>
              </label>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-gray-600 flex items-center gap-1">🌐 언어</span>
            <select
              value={language}
              onChange={(e) => {
                setPage(1);
                setLanguage(e.target.value);
              }}
              className="w-full px-4 py-2.5 border border-[#e7e3da] bg-white text-gray-800 text-base rounded-lg outline-none focus:border-[#8d3c3e] cursor-pointer transition-colors"
            >
              <option value="ko-KR">한국어</option>
              <option value="en-US">영어</option>
              <option value="ja-JP">일본어</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#ff3558] text-white text-base font-bold rounded-xl shadow-md hover:opacity-90 transition-opacity cursor-pointer"
          >
            검색하기
          </button>
        </form>
      </div>

      <div className="flex items-center justify-center gap-6 mt-2">
        <button
          className="bg-[#F4Dadb] text-[#8d3c3e] px-3 py-2 rounded-lg shadow-md hover:bg-[#e7e3da] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={page === 1}
          onClick={(): void => setPage((prev): number => prev - 1)}
        >
          {`◀`}
        </button>
        <span className="text-gray-700 font-medium">{page} 페이지</span>
        <button
          className="bg-[#F4Dadb] text-[#8d3c3e] px-3 py-2 rounded-lg shadow-md hover:bg-[#e7e3da] transition-all duration-200 cursor-pointer"
          onClick={(): void => setPage((prev): number => prev + 1)}
        >
          {`▶`}
        </button>
      </div>

      {isPending ? (
        <div className="flex items-center justify-center h-[50vh]">
          <LoadingSpinner />
        </div>
      ) : (
        <div className="grid p-10 gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {movies.length > 0 ? (
            movies.map((movie) => (
              <div 
                key={movie.id} 
                onClick={() => setSelectedMovieId(movie.id)}
                className="transition-transform duration-200 hover:-translate-y-1 cursor-pointer"
              >
                <MovieCard movie={movie} />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-gray-500 text-lg">
              검색 결과가 없습니다.
            </div>
          )}
        </div>
      )}

      {selectedMovieId !== null && (
        <MovieDetailModal
          movieId={selectedMovieId}
          language={language}
          onClose={() => setSelectedMovieId(null)}
        />
      )}
    </div>
  );
}