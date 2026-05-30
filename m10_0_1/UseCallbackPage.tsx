import { useState, useCallback } from 'react';
import CountButton from './CountButton';
import TextInput from './TextInput';

export default function UseCallbackPage() {
  const [count, setCount] = useState<number>(0);
  const [text, setText] = useState<string>('');

  const handleIncreaseCount = useCallback(() => {
    setCount((prev) => prev + 10);
  }, []);

  const handleTextChange = useCallback((value: string) => {
    setText(value);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center', marginTop: '50px' }}>
      <h1>useCallback & memo 최적화 실습</h1>
      
      <div>
        <h2>카운트: {count}</h2>
        <CountButton onClick={handleIncreaseCount} />
      </div>

      <div>
        <h2>입력된 텍스트: {text}</h2>
        <TextInput onChange={handleTextChange} />
      </div>
    </div>
  );
}