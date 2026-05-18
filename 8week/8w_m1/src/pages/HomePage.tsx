import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

import useGetInfiniteLpList from "../hooks/queries/useGetInfiniteLpList";
import useThrottle from "../hooks/useThrottle";
import { PAGINATION_ORDER } from "../enums/common";
import { THROTTLE_DELAY } from "../constants/delay";
import { LpCard } from "../components/LpCard/LpCard";
import { LpCardSkeletonList } from "../components/LpCard/LpCardSkeletonList";
import type { Lp } from "../types/lp";

const HomePage = () => {
    const [order, setOrder] = useState<
        (typeof PAGINATION_ORDER)[keyof typeof PAGINATION_ORDER]
    >(PAGINATION_ORDER.desc);

    const {
        data: lps,
        hasNextPage,
        isPending,
        isFetchingNextPage,
        fetchNextPage,
        isError,
        refetch,
    } = useGetInfiniteLpList(10, "", order);

    const { ref, inView } = useInView({
        threshold: 0,
        rootMargin: "200px",
    });

    const throttledFetchNextPage = useThrottle(() => {
        if (!hasNextPage || isPending || isFetchingNextPage) return;

        console.log(
            `무한스크롤 API 요청: ${new Date().toLocaleTimeString()}`,
        );

        fetchNextPage();
    }, THROTTLE_DELAY);

    useEffect(() => {
        if (inView) {
            throttledFetchNextPage();
        }
    }, [inView, throttledFetchNextPage, lps?.pages.length]);

    const lpList: Lp[] =
        lps?.pages
            ?.flatMap((page) => page.data.data)
            .filter((lp): lp is Lp => {
                return Boolean(lp && typeof lp.id === "number");
            }) ?? [];

    if (isError) {
        return (
            <div className="mt-20 text-center flex flex-col items-center gap-4">
                <p className="text-white">데이터를 불러오지 못했습니다.</p>

                <button
                    onClick={() => refetch()}
                    className="px-4 py-2 bg-pink-500 text-white rounded-md"
                >
                    재시도
                </button>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 pt-20">
            <div className="flex justify-end mb-6 gap-2">
                <div className="bg-white rounded-md p-1 flex">
                    <button
                        onClick={() => setOrder(PAGINATION_ORDER.asc)}
                        className={`px-4 py-1 rounded ${order === PAGINATION_ORDER.asc
                            ? "bg-black text-white"
                            : "text-black"
                            }`}
                    >
                        오래된순
                    </button>

                    <button
                        onClick={() => setOrder(PAGINATION_ORDER.desc)}
                        className={`px-4 py-1 rounded ${order === PAGINATION_ORDER.desc
                            ? "bg-black text-white"
                            : "text-black"
                            }`}
                    >
                        최신순
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {isPending && <LpCardSkeletonList count={10} />}

                {!isPending &&
                    lpList.map((lp) => (
                        <LpCard key={lp.id} lp={lp} />
                    ))}

                {isFetchingNextPage && <LpCardSkeletonList count={10} />}
            </div>

            <div ref={ref} className="h-20" />
        </div>
    );
};

export default HomePage;