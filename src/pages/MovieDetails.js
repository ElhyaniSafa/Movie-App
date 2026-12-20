import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMovie, bigPoster } from "../api";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    getMovie(id)
      .then(setMovie)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="page"><p className="state">Chargement…</p></div>;
  if (error) return <div className="page"><p className="state error">{error}</p></div>;
  if (!movie) return null;

  const poster = bigPoster(movie.Poster);

  return (
    <div className="details">
      {poster && <div className="details-bg" style={{ backgroundImage: `url(${movie.Poster})` }} />}
      <div className="page details-inner">
        <button className="btn btn-dark back" onClick={() => navigate(-1)}>‹ Retour</button>
        <div className="details-layout">
          {poster ? (
            <img
              src={poster}
              alt={`Affiche de ${movie.Title}`}
              onError={(e) => { e.currentTarget.src = movie.Poster; }}
            />
          ) : (
            <div className="no-poster big" />
          )}
          <div>
            <h1 className="details-title">{movie.Title}</h1>
            <p className="hero-meta">
              <span className="score">IMDB {movie.imdbRating}</span>
              <span>{movie.Year}</span>
              <span className="badge">{movie.Rated}</span>
              <span>{movie.Runtime}</span>
            </p>
            <h2>Synopsis</h2>
            <p className="plot">{movie.Plot}</p>
            <dl>
              <dt>Genre</dt><dd>{movie.Genre}</dd>
              <dt>Acteurs</dt><dd>{movie.Actors}</dd>
              <dt>Réalisateur</dt><dd>{movie.Director}</dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
