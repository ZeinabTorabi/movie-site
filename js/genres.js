import { getGenres } from "./api.js";

export async function fetchGenres() {
  const data = await getGenres();

  return data.genres;
}
