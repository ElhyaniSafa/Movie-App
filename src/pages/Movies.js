import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SearchForm from "../components/SearchForm";
import MovieCard from "../components/MovieCard";
import { searchMovies } from "../api";

export default function Movies() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query) {
      setMovies([]);
      setError("");
      return;
    }
    setLoading(true);
    setError("");
    searchMovies(query)
      .then(setMovies)
      .catch((err) => {
        setMovies([]);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [query]);

  return (
    <div className="page">
      <h1 className="page-title">Rechercher un film</h1>
      <SearchForm initialValue={query} onSearch={(q) => setParams({ q })} />

      {!query && <p className="state">Saisis un titre pour lancer la recherche.</p>}
      {loading && <p className="state">Chargement…</p>}
      {error && <p className="state error">{error}</p>}
      {query && !loading && !error && <p className="state">Résultats pour « {query} »</p>}

      <div className="grid">
        {movies.map((m) => (
          <MovieCard key={m.imdbID} movie={m} />
        ))}
      </div>
    </div>
  );
}
