import { fetchGenres } from "./genres.js";
import { fetchMovies, prepareMovies } from "./movies.js";
console.log("App.js is running!");
const moviesGrid = document.querySelector("#movies-grid");
const movieTemplate = document.querySelector("#movie-card-template");

function renderMovies(movies) {
  movies.forEach((movie) => {
    const movieCard = movieTemplate.content.cloneNode(true);

    movieCard.querySelector(".movie-card__poster").src = movie.poster;
    movieCard.querySelector(".movie-card__poster").alt = movie.title;

    movieCard.querySelector(".movie-card__title").textContent = movie.title;

    movieCard.querySelector(".movie-card__genres").textContent =
      movie.genres.join(" / ");

    movieCard.querySelector(".movie-card__score").textContent =
      movie.rating.toFixed(1);

    moviesGrid.append(movieCard);
  });
}

async function init() {
  try {
    const [movies, genres] = await Promise.all([fetchMovies(), fetchGenres()]);

    const preparedMovies = prepareMovies(movies, genres);

    renderMovies(preparedMovies);
  } catch (error) {
    console.error("Failed to load movies:", error);
  }
}

init();
