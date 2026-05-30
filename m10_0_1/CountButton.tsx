import React from 'react';

interface CountButtonProps {
  onClick: () => void;
}

const CountButton = React.memo(({ onClick }: CountButtonProps) => {
  console.log('--- 카운트 버튼 컴포넌트 렌더링 ---');
  return (
    <button 
      onClick={onClick}
      style={{ padding: '8px 16px', border: '1px solid #ccc', borderRadius: '8px', cursor: 'pointer' }}
    >
      카운트 증가 (+10)
    </button>
  );
});

export default CountButton;