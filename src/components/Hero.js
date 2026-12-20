import { Link } from "react-router-dom";
import { bigPoster } from "../api";

export default function Hero({ movie }) {
  const poster = bigPoster(movie.Poster);
  return (
    <section className="hero">
      {poster && <div className="hero-bg" style={{ backgroundImage: `url(${movie.Poster})` }} />}
      {poster && (
        <img
          className="hero-poster"
          src={poster}
          alt={`Affiche de ${movie.Title}`}
          onError={(e) => { e.currentTarget.src = movie.Poster; }}
        />
      )}
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="hero-tag">FILM</p>
        <h1 className="hero-title">{movie.Title}</h1>
        <p className="hero-meta">
          <span className="score">IMDB {movie.imdbRating}</span>
          <span>{movie.Year}</span>
          <span className="badge">{movie.Rated}</span>
          <span>{movie.Runtime}</span>
        </p>
        <p className="hero-plot">{movie.Plot}</p>
        <div className="hero-actions">
          <Link to={`/movie/${movie.imdbID}`} className="btn btn-light">Voir la fiche</Link>
          <Link to="/movies" className="btn btn-dark">Chercher des films</Link>
        </div>
      </div>
    </section>
  );
}
