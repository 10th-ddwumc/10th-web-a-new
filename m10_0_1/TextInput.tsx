import React from 'react';

interface TextInputProps {
  onChange: (value: string) => void;
}

const TextInput = React.memo(({ onChange }: TextInputProps) => {
  console.log('--- 텍스트 인풋 컴포넌트 렌더링 ---');
  return (
    <input
      type="text"
      onChange={(e) => onChange(e.target.value)}
      placeholder="텍스트를 입력하세요"
      style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', width: '200px' }}
    />
  );
});

export default TextInput;