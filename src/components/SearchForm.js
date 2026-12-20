import { useState } from "react";

export default function SearchForm({ initialValue = "", onSearch }) {
  const [term, setTerm] = useState(initialValue);

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = term.trim();
    if (value) onSearch(value);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="search"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Titre, saga, mot-clé… (ex. batman)"
        aria-label="Rechercher un film"
      />
      <button type="submit">Rechercher</button>
    </form>
  );
}
