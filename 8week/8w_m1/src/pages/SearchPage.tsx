import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import { useInView } from "react-intersection-observer";

import { PAGINATION_ORDER } from "../enums/common";
import { QUERY_KEY } from "../constants/key";
import { SEARCH_DEBOUNCE_DELAY } from "../constants/delay";
import useDebounce from "../hooks/useDebounce";
import useGetInfiniteLpList from "../hooks/queries/useGetInfiniteLpList";
import { LpCard } from "../components/LpCard/LpCard";
import { LpCardSkeletonList } from "../components/LpCard/LpCardSkeletonList";
import type { Lp } from "../types/lp";

const SearchPage = () => {
    const [search, setSearch] = useState("");
    const [searchType, setSearchType] = useState("제목");
    const [recentSearches, setRecentSearches] = useState<string[]>([]);

    const [order, setOrder] = useState<
        (typeof PAGINATION_ORDER)[keyof typeof PAGINATION_ORDER]
    >(PAGINATION_ORDER.desc);

    const debouncedQuery = useDebounce(search, SEARCH_DEBOUNCE_DELAY);
    const trimmedDebouncedQuery = debouncedQuery.trim();

    const hasSearch = search.trim().length > 0;
    const isSearchEnabled = trimmedDebouncedQuery.length > 0;

    const {
        data: lps,
        isPending,
        isFetchingNextPage,
        isError,
        refetch,
        hasNextPage,
        fetchNextPage,
    } = useGetInfiniteLpList(
        10,
        trimmedDebouncedQuery,
        order,
        isSearchEnabled,
        QUERY_KEY.search,
    );

    const { ref, inView } = useInView({
        threshold: 0,
    });

    useEffect(() => {
        if (
            inView &&
            isSearchEnabled &&
            hasNextPage &&
            !isFetchingNextPage
        ) {
            fetchNextPage();
        }
    }, [
        inView,
        isSearchEnabled,
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
    ]);

    useEffect(() => {
        if (!isSearchEnabled) return;

        setRecentSearches((prev) => {
            const filtered = prev.filter(
                (term) => term !== trimmedDebouncedQuery,
            );

            return [trimmedDebouncedQuery, ...filtered].slice(0, 5);
        });
    }, [isSearchEnabled, trimmedDebouncedQuery]);

    const searchedLpList: Lp[] =
        lps?.pages
            ?.flatMap((page) => {
                const pageData = page?.data?.data;

                if (Array.isArray(pageData)) {
                    return pageData;
                }

                if (Array.isArray(pageData?.data)) {
                    return pageData.data;
                }

                return [];
            })
            .filter((lp): lp is Lp => {
                return Boolean(lp && typeof lp.id === "number");
            }) ?? [];

    const handleRemoveRecent = (termToRemove: string) => {
        setRecentSearches((prev) =>
            prev.filter((term) => term !== termToRemove),
        );
    };

    const handleClearAll = () => {
        setRecentSearches([]);
    };

    const handleClickRecentSearch = (term: string) => {
        setSearch(term);
    };

    return (
        <div className="container mx-auto px-4 py-8 pt-10 text-white flex flex-col items-center min-h-screen">
            <div className="w-full max-w-[600px] mt-10">
                <div className="relative flex items-center border-b border-white pb-2 mb-6">
                    <Search className="text-white mr-3" size={24} />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder=""
                        className="flex-1 bg-transparent outline-none text-xl text-white placeholder-gray-500"
                    />

                    <select
                        value={searchType}
                        onChange={(e) => setSearchType(e.target.value)}
                        className="ml-4 bg-transparent border border-gray-400 hover:border-pink-500 rounded-md px-3 py-1 text-white outline-none cursor-pointer [&>option]:text-black transition-colors"
                    >
                        <option value="제목">제목</option>
                        <option value="태그">태그</option>
                    </select>
                </div>

                {!hasSearch && (
                    <div className="w-full">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="font-bold text-base text-white">
                                최근 검색어
                            </span>

                            <button
                                onClick={handleClearAll}
                                className="text-sm text-gray-400 hover:text-pink-500 transition-colors"
                            >
                                모두 지우기
                            </button>
                        </div>

                        <div className="flex flex-col gap-3">
                            {recentSearches.map((term) => (
                                <div
                                    key={term}
                                    className="flex items-center gap-3 text-gray-300 cursor-pointer group"
                                >
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleRemoveRecent(term);
                                        }}
                                        className="p-1 rounded-full hover:bg-gray-800 transition-colors"
                                    >
                                        <X
                                            size={16}
                                            className="text-gray-400 group-hover:text-pink-500 transition-colors"
                                        />
                                    </button>

                                    <span
                                        onClick={() =>
                                            handleClickRecentSearch(term)
                                        }
                                        className="flex-1 group-hover:text-white transition-colors"
                                    >
                                        {term}
                                    </span>
                                </div>
                            ))}

                            {recentSearches.length === 0 && (
                                <p className="text-gray-500 text-sm mt-2">
                                    최근 검색어가 없습니다.
                                </p>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {hasSearch && (
                <div className="w-full max-w-[1100px] mt-10">
                    <div className="flex justify-end mb-6 gap-2">
                        <div className="bg-white rounded-md p-1 flex">
                            <button
                                onClick={() => setOrder(PAGINATION_ORDER.asc)}
                                className={`px-4 py-1 rounded transition-colors ${order === PAGINATION_ORDER.asc
                                    ? "bg-black text-white"
                                    : "text-black hover:bg-gray-200"
                                    }`}
                            >
                                오래된순
                            </button>

                            <button
                                onClick={() => setOrder(PAGINATION_ORDER.desc)}
                                className={`px-4 py-1 rounded transition-colors ${order === PAGINATION_ORDER.desc
                                    ? "bg-black text-white"
                                    : "text-black hover:bg-gray-200"
                                    }`}
                            >
                                최신순
                            </button>
                        </div>
                    </div>

                    {isSearchEnabled && isError && (
                        <div className="mt-20 text-center flex flex-col items-center gap-4">
                            <p className="text-white">
                                검색 결과를 불러오지 못했습니다.
                            </p>

                            <button
                                onClick={() => refetch()}
                                className="px-4 py-2 bg-pink-500 text-white rounded-md"
                            >
                                재시도
                            </button>
                        </div>
                    )}

                    {!isError && (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                {isSearchEnabled && isPending && (
                                    <LpCardSkeletonList count={10} />
                                )}

                                {isSearchEnabled &&
                                    !isPending &&
                                    searchedLpList.map((lp) => (
                                        <LpCard key={lp.id} lp={lp} />
                                    ))}

                                {isFetchingNextPage && (
                                    <LpCardSkeletonList count={10} />
                                )}
                            </div>

                            {isSearchEnabled &&
                                !isPending &&
                                searchedLpList.length === 0 && (
                                    <p className="text-center text-gray-400 mt-20">
                                        검색 결과가 없습니다.
                                    </p>
                                )}

                            {isSearchEnabled && (
                                <div ref={ref} className="h-10 mt-4" />
                            )}
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchPage;