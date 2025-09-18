import { useParams, Link } from "react-router-dom";
import movies from "../data/moviesData";

function MovieDescription() {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) {
    return (
      <div>
        <h2>Movie not found</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{movie.title}</h1>
      <p>{movie.description}</p>
      <iframe
        width="560"
        height="315"
        src={movie.trailer}
        title={movie.title}
        allowFullScreen
      ></iframe>
      <br />
      <Link to="/">⬅ Back to Home</Link>
    </div>
  );
}

export default MovieDescription;
