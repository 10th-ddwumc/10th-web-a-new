import { useMemo, useState } from 'react';
import TextInput from './components/TextInput';
import { findPrimeNumbers } from './utils/math';

export default function UseMemoPage() {
    console.log('rerender');

    const [limit, setLimit] = useState<number>(10000);
    const [text, setText] = useState('');

    const handleChangeText = (text: string): void => {
        setText(text);
    };

    const primes = useMemo((): number[] => {
        // limit 값이 바뀔 때만 소수 계산을 다시 실행한다.
        // text 값이 바뀌어서 컴포넌트가 리렌더링되더라도,
        // limit이 그대로라면 이전에 계산한 primes 값을 재사용한다.
        return findPrimeNumbers(limit);
    }, [limit]);

    return (
        <div className='flex flex-col gap-4 h-dvh'>
            <h1>같이 배우는 리액트: useMemo편</h1>

            <label>
                숫자 입력 (소수 찾기):
                <input
                    value={limit}
                    className='border p-4 rounded-lg'
                    onChange={(e): void => setLimit(Number(e.target.value))}
                />
            </label>

            <h2>소수 리스트:</h2>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
                {primes.map((prime) => (
                    <span key={prime}>{prime}</span>
                ))}
            </div>

            <label>
                {text}
                다른 입력 테스트: <TextInput onChange={handleChangeText} />
            </label>
        </div>
    );
}


// Task

// 전체

// useMemo

// - 역할: 연산 결과를 캐싱함
// - 값 자체를 기억해두는 역할
// - 언제 사용?: 비싼 연산 작업을 최적화할 때 사용
// - 예시: 배열 정렬, 필터링, 복잡한 계산 등

// 요구사항 분석

// - 문제 상황 파악
// - 목표 파악
// - 어떤 연산이 오래 걸리는지 확인
// - 어떤 값이 바뀔 때만 다시 계산해야 하는지 확인