import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import MovieRow from "../components/MovieRow";
import { getMovie, searchMovies } from "../api";

const TRENDING_IDS = ["tt0111161", "tt0068646", "tt0468569", "tt0167260"];
const EXTRA_ROWS = [
  { title: "Dans l'univers de Batman", term: "batman" },
  { title: "Super-héros", term: "avengers" },
];

export default function Home() {
  const [trending, setTrending] = useState([]);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all(TRENDING_IDS.map(getMovie))
      .then(setTrending)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));

    // Les rangées en plus ne doivent pas casser la page si l'API refuse
    Promise.all(
      EXTRA_ROWS.map((r) =>
        searchMovies(r.term).then((movies) => ({ title: r.title, movies })).catch(() => null)
      )
    ).then((res) => setRows(res.filter(Boolean)));
  }, []);

  return (
    <>
      {loading && <div className="page"><p className="state">Chargement…</p></div>}
      {error && <div className="page"><p className="state error">{error}</p></div>}
      {trending.length > 0 && <Hero movie={trending[0]} />}
      <div className="rows">
        <MovieRow title="Films en tendance" movies={trending} />
        {rows.map((r) => (
          <MovieRow key={r.title} title={r.title} movies={r.movies} />
        ))}
      </div>
    </>
  );
}
