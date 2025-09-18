import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div className="card">
      <img src={movie.posterURL} alt={movie.title} width="200" />
      <h3>{movie.title}</h3>
      <Link to={`/movie/${movie.id}`}>See More</Link>
    </div>
  );
}

export default MovieCard;
