import { useState } from 'react';
import CountButton from './components/CountButton';
import TextInput from './components/TextInput';

function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  const handleClick = () => setCount(c => c + 1);
  const handleChange = (value: string) => setText(value);

  return (
    <div>
      <p>같이 배우는 리액트 useCallback편</p>
      <p>Count : {count}</p>
      <CountButton onClick={handleClick} />
      <p>Text</p>
      <p>{text}</p>
      <TextInput value={text} onChange={handleChange} />
    </div>
  );
}

export default App;