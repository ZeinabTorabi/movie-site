import { getPopularMovies } from "./api.js";

export async function fetchMovies() {
  const data = await getPopularMovies();

  return data.results.slice(0, 20);
}
export const prepareMovies = (movies, genres) => {
  return movies.map((movie) => {
    const movieGenres = movie.genre_ids.map((genreId) => {
      const genre = genres.find((item) => item.id === genreId);

      return genre ? genre.name : "Unknown";
    });

    return {
      id: movie.id,
      title: movie.title,
      genres: movieGenres,
      rating: movie.vote_average,
      poster: movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "./assets/images/Poster.svg",
    };
  });
};
