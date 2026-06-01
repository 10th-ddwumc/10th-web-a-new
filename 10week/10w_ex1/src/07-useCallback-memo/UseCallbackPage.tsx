import { useCallback, useState } from 'react';
import CountButton from './components/CountButton';
import TextInput from './components/TextInput';

export default function UseCallbackPage() {
    const [count, setCount] = useState<number>(0);
    const [text, setText] = useState<string>('');

    const handleIncreaseCount = useCallback(
        (number: number): void => {
            setCount(count + number);

            // useCallback은 함수를 메모리에 저장해서,
            // 불필요하게 함수가 다시 생성되는 것을 막아준다.
            // 하지만 count 값을 함수 안에서 사용하고 있기 때문에
            // 의존성 배열에 count를 넣어 최신 count 값을 반영해줘야 한다.
            // count를 넣지 않으면 처음 기억한 count 값만 사용해서
            // 버튼을 여러 번 눌러도 값이 제대로 증가하지 않을 수 있다.
        },
        [count]
    );

    const handleText = useCallback((text: string): void => {
        setText(text);

        // setText는 React에서 제공하는 상태 변경 함수라서
        // 값이 바뀌어도 함수 자체는 안정적으로 유지된다.
        // 그래서 의존성 배열을 빈 배열로 두어도 된다.
    }, []);

    return (
        <div>
            <h1>같이 배우는 리액트 useCallback편</h1>

            <h2>Count : {count}</h2>
            <CountButton onClick={handleIncreaseCount} />

            <h2>Text</h2>
            <div className='flex flex-col'>
                <span>{text}</span>
                <TextInput onChange={handleText} />
            </div>
        </div>
    );
}


// TODO: (4)

// 1. 디펜던시 배열(의존성 배열)을 신중하게 설정

// - 만약 count를 넣지 않으면 최신 값이 반영되지 않을 수 있다.
// - 너무 많은 변수를 넣은 경우에는 최적화 효과가 사라질 수 있다.

// 2. useCallback TradeOff

// - useCallback 함수가 메모리에 저장되기 때문에 메모리를 많이 사용할 수 있다.
// - 정말 필요할 때 사용하기.