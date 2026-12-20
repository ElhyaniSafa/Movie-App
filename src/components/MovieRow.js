import { useRef } from "react";
import MovieCard from "./MovieCard";

export default function MovieRow({ title, movies }) {
  const scroller = useRef(null);
  if (!movies || movies.length === 0) return null;

  const scroll = (dir) => {
    const el = scroller.current;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="row">
      <h2>{title}</h2>
      <div className="row-wrap">
        <button className="arrow left" onClick={() => scroll(-1)} aria-label="Défiler à gauche">‹</button>
        <div className="row-scroller" ref={scroller}>
          {movies.map((m) => (
            <MovieCard key={m.imdbID} movie={m} />
          ))}
        </div>
        <button className="arrow right" onClick={() => scroll(1)} aria-label="Défiler à droite">›</button>
      </div>
    </section>
  );
}
