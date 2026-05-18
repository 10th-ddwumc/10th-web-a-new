import { useInfiniteQuery } from "@tanstack/react-query";
import { getLpList } from "../../apis/ip";
import { QUERY_KEY } from "../../constants/key";
import { PAGINATION_ORDER } from "../../enums/common";

type OrderType = (typeof PAGINATION_ORDER)[keyof typeof PAGINATION_ORDER];
type QueryKeyType = (typeof QUERY_KEY)[keyof typeof QUERY_KEY];

function useGetInfiniteLpList(
    limit: number,
    search = "",
    order: OrderType = PAGINATION_ORDER.desc,
    enabled = true,
    queryKeyPrefix: QueryKeyType = QUERY_KEY.lps,
) {
    const trimmedSearch = search.trim();

    return useInfiniteQuery({
        queryKey: [queryKeyPrefix, trimmedSearch, order],

        queryFn: ({ pageParam }) =>
            getLpList({
                cursor: pageParam as number,
                limit,
                search: trimmedSearch || undefined,
                order,
            }),

        initialPageParam: 0,

        getNextPageParam: (lastPage) => {
            const pageInfo = lastPage?.data?.data;

            return pageInfo?.hasNext ? pageInfo.nextCursor : undefined;
        },

        enabled,

        staleTime: 1000 * 60,
        gcTime: 1000 * 60 * 5,
    });
}

export default useGetInfiniteLpList;