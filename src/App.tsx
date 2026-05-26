import { useState, useCallback, useMemo, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import SearchBar from './components/SearchBar';
import MovieList from './components/MovieList';
import MovieModal from './components/MovieModal';
import MovieDetail from './pages/MovieDetail';
import type { Movie } from './types/movie';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

function App() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [includeAdult, setIncludeAdult] = useState(false);
  const [language, setLanguage] = useState('ko-KR');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  useEffect(() => {
    const fetchPopular = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=${language}`
        );
        const data = await res.json();
        setMovies(data.results);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPopular();
  }, [language]);

  const handleChange = useCallback((value: string) => setQuery(value), []);
  const handleAdultChange = useCallback((value: boolean) => setIncludeAdult(value), []);
  const handleLanguageChange = useCallback((value: string) => setLanguage(value), []);
  const handleMovieClick = useCallback((movie: Movie) => setSelectedMovie(movie), []);
  const handleCloseModal = useCallback(() => setSelectedMovie(null), []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=${language}`
      );
      const data = await res.json();
      setMovies(data.results);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}&language=${language}&include_adult=${includeAdult}`
      );
      const data = await res.json();
      setMovies(data.results);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [query, language, includeAdult]);

  const filteredMovies = useMemo(() => {
    return movies.filter(movie => movie.vote_average >= 4.0);
  }, [movies]);

  return (
    <Routes>
      <Route path="/movies/:movieId" element={<MovieDetail />} />
      <Route path="/" element={
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
          <h1 style={{ textAlign: 'center' }}>영화 검색</h1>
          <SearchBar
            value={query}
            onChange={handleChange}
            onSubmit={handleSubmit}
            includeAdult={includeAdult}
            onAdultChange={handleAdultChange}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
          {loading && <p style={{ textAlign: 'center' }}>검색 중...</p>}
          <MovieList movies={filteredMovies} onMovieClick={handleMovieClick} />
          {selectedMovie && <MovieModal movie={selectedMovie} onClose={handleCloseModal} />}
        </div>
      } />
    </Routes>
  );
}

export default App;