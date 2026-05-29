import type { AxiosRequestConfig } from "axios";
import { useCallback, useMemo, useState } from "react";

import MovieFilter from "../components/MovieFilter";
import MovieList from "../components/MovieList";
import useFetch from "../hooks/useFetch";
import type { MovieFilters, MovieResponse } from "../types/movie";

export default function HomePage() {
    const [filters, setFilters] = useState<MovieFilters>({
        query: "어벤져스",
        include_adult: false,
        language: "ko-KR",
    });

    const axiosRequestConfig = useMemo<AxiosRequestConfig>(
        () => ({
            params: filters,
        }),
        [filters],
    );

    const { data, error, isLoading } = useFetch<MovieResponse>(
        "/search/movie",
        axiosRequestConfig,
    );

    const handleMovieFilters = useCallback(
        (filters: MovieFilters): void => {
            setFilters(filters);
        },
        [setFilters],
    );

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <MovieFilter onChange={handleMovieFilters} />

            <div className="mt-8">
                {isLoading ? (
                    <div className="flex h-60 items-center justify-center">
                        <div className="text-xl font-medium text-gray-600">
                            로딩 중 입니다...
                        </div>
                    </div>
                ) : (
                    <MovieList movies={data?.results || []} />
                )}
            </div>
        </div>
    );
}