import { useState, FormEvent } from 'react';

interface SearchFormProps {
  onSearch: (keyword: string) => void;
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [keyword, setKeyword] = useState<string>('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!keyword.trim()) return;
    onSearch(keyword);
  };

  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '20px 0', background: '#141414' }}>
      <form 
        onSubmit={handleSubmit} 
        style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '600px', padding: '0 20px' }}
      >
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="영화 제목을 입력하세요"
          style={{
            flex: 1,
            padding: '12px 16px',
            borderRadius: '8px',
            border: '1px solid #333',
            backgroundColor: '#222',
            color: '#fff',
            fontSize: '16px',
            outline: 'none'
          }}
        />
        <button
          type="submit"
          style={{
            padding: '12px 24px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#ff3558',
            color: '#fff',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          검색
        </button>
      </form>
    </div>
  );
}