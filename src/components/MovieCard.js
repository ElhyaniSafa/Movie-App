import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  const hasPoster = movie.Poster && movie.Poster !== "N/A";
  return (
    <Link to={`/movie/${movie.imdbID}`} className="card">
      {hasPoster ? (
        <img src={movie.Poster} alt={`Affiche de ${movie.Title}`} loading="lazy" />
      ) : (
        <div className="no-poster" />
      )}
      <div className="card-info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </div>
    </Link>
  );
}
