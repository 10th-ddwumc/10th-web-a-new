export const isPrime = (num: number): boolean => {
    if (num < 2) return false;

    // 2부터 num - 1까지 나누어 떨어지는 수가 있으면 소수가 아님
    for (let i = 2; i < num; i++) {
        if (num % i === 0) return false;
    }

    return true;
};

export const findPrimeNumbers = (max: number): number[] => {
    const primeNumbers: number[] = [];

    // 2부터 max까지 반복하면서 소수인 숫자만 배열에 추가
    for (let i = 2; i <= max; i++) {
        if (isPrime(i)) primeNumbers.push(i);
    }

    return primeNumbers;
};