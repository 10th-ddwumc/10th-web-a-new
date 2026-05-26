import { memo } from 'react';

interface Props {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  includeAdult: boolean;
  onAdultChange: (value: boolean) => void;
  language: string;
  onLanguageChange: (value: string) => void;
}

const SearchBar = memo(({ value, onChange, onSubmit, includeAdult, onAdultChange, language, onLanguageChange }: Props) => {
  console.log('SearchBar 렌더링됨');
  return (
    <form onSubmit={onSubmit} style={{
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
            value={value}
            onChange={e => onChange(e.target.value)}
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
              checked={includeAdult}
              onChange={e => onAdultChange(e.target.checked)}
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
          value={language}
          onChange={e => onLanguageChange(e.target.value)}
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