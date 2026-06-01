import type { Movie } from "../types/movie";

interface MovieModalProps {
    movie: Movie;
    onClose: () => void;
}

const MovieModal = ({ movie, onClose }: MovieModalProps) => {
    const imageBaseUrl = "https://image.tmdb.org/t/p/w500";
    const backdropBaseUrl = "https://image.tmdb.org/t/p/original";
    const fallbackImage = "https://via.placeholder.com/640x480";

    const posterImage = movie.poster_path
        ? `${imageBaseUrl}${movie.poster_path}`
        : fallbackImage;

    const backdropImage = movie.backdrop_path
        ? `${backdropBaseUrl}${movie.backdrop_path}`
        : posterImage;

    const popularityPercent = Math.min(movie.popularity / 10, 100);

    const handleIMDbSearch = () => {
        const searchUrl = `https://www.imdb.com/find?q=${encodeURIComponent(movie.title)}`;
        window.open(searchUrl, "_blank", "noopener,noreferrer");
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl bg-white shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-2xl text-white hover:bg-black"
                >
                    ×
                </button>

                <div className="relative h-60 overflow-hidden">
                    <img
                        src={backdropImage}
                        alt={`${movie.title} 배경 이미지`}
                        className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10" />

                    <div className="absolute bottom-6 left-6 text-white">
                        <h2 className="text-3xl font-bold">{movie.title}</h2>
                        <p className="mt-1 text-base text-gray-200">
                            {movie.original_title}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-[240px_1fr]">
                    <div>
                        <img
                            src={posterImage}
                            alt={`${movie.title} 포스터`}
                            className="h-[360px] w-full rounded-md object-cover shadow-lg"
                        />
                    </div>

                    <div className="flex flex-col justify-between">
                        <div>
                            <div className="mb-4 flex items-center gap-4">
                                <span className="text-2xl font-bold text-blue-500">
                                    {movie.vote_average.toFixed(1)}
                                </span>
                                <span className="text-base text-gray-600">
                                    ({movie.vote_count} 평가)
                                </span>
                            </div>

                            <div className="mb-4">
                                <h3 className="mb-1 text-lg font-bold text-gray-900">
                                    개봉일
                                </h3>
                                <p className="text-base text-gray-800">
                                    {movie.release_date || "정보 없음"}
                                </p>
                            </div>

                            <div className="mb-4">
                                <h3 className="mb-1 text-lg font-bold text-gray-900">
                                    인기도
                                </h3>
                                <div className="h-2 w-full max-w-xs rounded-full bg-gray-200">
                                    <div
                                        className="h-2 rounded-full bg-blue-500"
                                        style={{ width: `${popularityPercent}%` }}
                                    />
                                </div>
                            </div>

                            <div>
                                <h3 className="mb-2 text-lg font-bold text-gray-900">
                                    줄거리
                                </h3>
                                <p className="text-base leading-relaxed text-gray-700">
                                    {movie.overview || "등록된 줄거리가 없습니다."}
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={handleIMDbSearch}
                                className="rounded-md bg-blue-500 px-4 py-2 text-base font-medium text-white hover:bg-blue-600"
                            >
                                IMDb
                            </button>

                            <button
                                type="button"
                                onClick={onClose}
                                className="rounded-md border border-blue-500 px-4 py-2 text-base font-medium text-blue-500 hover:bg-blue-50"
                            >
                                닫기
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieModal;