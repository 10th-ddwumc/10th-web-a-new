import { useState, useMemo } from 'react';

function getPrimes(limit: number): number[] {
  if (limit < 2) return [];

  // 에라토스테네스의 체
  const sieve = new Array(limit + 1).fill(true);
  sieve[0] = false;
  sieve[1] = false;

  for (let i = 2; i * i <= limit; i++) {
    if (sieve[i]) {
      for (let j = i * i; j <= limit; j += i) {
        sieve[j] = false;
      }
    }
  }

  return sieve.reduce<number[]>((acc, isPrime, num) => {
    if (isPrime) acc.push(num);
    return acc;
  }, []);
}

function App() {
  const [input, setInput] = useState('');

  const limit = Number(input) || 0;

  // useMemo — limit이 바뀔 때만 소수 계산 재실행
  const primes = useMemo(() => {
    console.log('소수 계산 실행됨');
    return getPrimes(limit);
  }, [limit]);

  return (
    <div>
      <p>같이 배우는 리액트: useMemo편</p>
      <p>
        숫자 입력 (소수 찾기):
        <input
          type="number"
          value={input}
          onChange={e => setInput(e.target.value)}
        />
      </p>
      <p>소수 리스트:</p>
      <p>{primes.join(' ')}</p>
    </div>
  );
}

export default App;