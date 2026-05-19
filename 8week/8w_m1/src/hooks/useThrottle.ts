import { useCallback, useEffect, useRef } from "react";

/**
 * useThrottle Hook
 * @param callback - 실행할 콜백 함수
 * @param interval - 쓰로틀링 간격 (ms)
 */
function useThrottle<TArgs extends unknown[]>(
    callback: (...args: TArgs) => void,
    interval: number,
) {
    const lastExecutedTimeRef = useRef<number>(0);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const callbackRef = useRef(callback);
    const lastArgsRef = useRef<TArgs | null>(null);

    // 콜백 함수가 변경되어도 쓰로틀 함수는 유지되도록 최신 콜백을 ref에 저장
    useEffect(() => {
        callbackRef.current = callback;
    }, [callback]);

    // 언마운트 시 또는 interval 변경 시 타이머 정리 (메모리 누수 방지)
    useEffect(() => {
        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
                timerRef.current = null;
            }
        };
    }, [interval]);

    const throttledCallback = useCallback(
        (...args: TArgs) => {
            lastArgsRef.current = args; // 가장 최신의 인자를 추적
            const now = Date.now();
            const elapsedTime = now - lastExecutedTimeRef.current;
            const remainingTime = interval - elapsedTime;

            const execute = () => {
                lastExecutedTimeRef.current = Date.now();
                if (lastArgsRef.current) {
                    callbackRef.current(...lastArgsRef.current);
                    lastArgsRef.current = null;
                }
                timerRef.current = null;
            };

            // 1. 대기 시간이 이미 지났다면 즉시 실행 (Leading Edge)
            if (remainingTime <= 0) {
                if (timerRef.current) {
                    clearTimeout(timerRef.current);
                    timerRef.current = null;
                }
                execute();
                return;
            }

            // 2. 이미 타이머가 대기 중이라면 새로운 요청은 무시 (하지만 인자는 위에서 갱신됨)
            if (timerRef.current) return;

            // 3. 마지막 호출을 보장하기 위해 남은 시간 후 실행 (Trailing Edge)
            timerRef.current = setTimeout(() => {
                execute();
            }, remainingTime);
        },
        [interval],
    );

    return throttledCallback;
}

export default useThrottle;