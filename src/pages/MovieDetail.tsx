import { useParams } from 'react-router-dom';

function MovieDetail() {
  const { movieId } = useParams();
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>영화 상세 페이지</h1>
      <p>Movie ID: {movieId}</p>
    </div>
  );
}

export default MovieDetail;