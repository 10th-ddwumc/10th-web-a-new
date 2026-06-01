import { memo, useState } from 'react';

// 이제 부모(App)에게서는 초기값들과, 최종 '검색' 버튼을 눌렀을 때 
// 모든 상태를 한 번에 넘겨줄 온전한 onSubmit 핸들러만 받으면 됩니다.
interface SearchBarProps {
  initialValue: string;
  initialIncludeAdult: boolean;
  initialLanguage: string;
  onSearch: (searchParams: { query: string; includeAdult: boolean; language: string }) => void;
}

const SearchBar = memo(({ initialValue, initialIncludeAdult, initialLanguage, onSearch }: SearchBarProps) => {
  console.log('SearchBar 렌더링됨 (이제 검색 버튼을 누를 때만 부모가 반응합니다!)');

  // 1. SearchBar 내부에서만 사용할 로컬 상태(Local State)들 생성
  const [inputValue, setInputValue] = useState(initialValue);
  const [localIncludeAdult, setLocalIncludeAdult] = useState(initialIncludeAdult);
  const [localLanguage, setLocalLanguage] = useState(initialLanguage);

  // 2. 폼이 제출될 때 로컬 상태들을 한 번에 부모에게 전달
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      query: inputValue,
      includeAdult: localIncludeAdult,
      language: localLanguage,
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{
      border: '1px solid #ddd',
      borderRadius: '12px',
      padding: '20px',
      marginBottom: '24px',
      background: 'white',
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
        <div>
          <p style={{ margin: '0 0 8px', fontWeight: '500', fontSize: '14px' }}>
            🎬 영화 제목
          </p>
          <input
            type="text"
            value={inputValue} // 로컬 state 연결
            onChange={e => setInputValue(e.target.value)} // 부모를 리렌더링하지 않고 나만 변경!
            placeholder="영화 제목을 입력하세요"
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }}
          />
        </div>
        <div>
          <p style={{ margin: '0 0 8px', fontWeight: '500', fontSize: '14px' }}>
            ⚙️ 옵션
          </p>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={localIncludeAdult} // 로컬 state 연결
              onChange={e => setLocalIncludeAdult(e.target.checked)}
            />
            성인 콘텐츠 표시
          </label>
        </div>
      </div>
      <div style={{ marginBottom: '16px' }}>
        <p style={{ margin: '0 0 8px', fontWeight: '500', fontSize: '14px', textAlign: 'center' }}>
          🌐 언어
        </p>
        <select
          value={localLanguage} // 로컬 state 연결
          onChange={e => setLocalLanguage(e.target.value)}
          style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
        >
          <option value="ko-KR">한국어</option>
          <option value="en-US">영어</option>
          <option value="ja-JP">일본어</option>
        </select>
      </div>
      <button
        type="submit"
        style={{
          width: '100%',
          padding: '12px',
          background: '#2563eb',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          cursor: 'pointer',
        }}
      >
        🔍 검색하기
      </button>
    </form>
  );
});

export default SearchBar;