const API_KEY = "84abd401";
const BASE_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`;

export async function searchMovies(term) {
  const res = await fetch(`${BASE_URL}&s=${encodeURIComponent(term)}`);
  const data = await res.json();
  if (data.Response === "False") throw new Error(data.Error || "Aucun résultat");
  return data.Search;
}

export async function getMovie(id) {
  const res = await fetch(`${BASE_URL}&i=${id}&plot=full`);
  const data = await res.json();
  if (data.Response === "False") throw new Error(data.Error || "Film introuvable");
  return data;
}

export function bigPoster(url) {
  return url && url !== "N/A" ? url.replace(/SX\d+/, "SX900") : null;
}
