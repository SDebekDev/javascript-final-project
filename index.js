const movieListEl = document.querySelector(".movies-grid");
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const resultsInfoEl = document.querySelector("#resultsInfo");
const sortSelect = document.querySelector("#sortSelect");
let currentMovies = [];

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function searchMovies(searchTerm) {
  movieListEl.innerHTML = loadingHTML();
  const [movies] = await Promise.all([
    fetch(`https://www.omdbapi.com/?apikey=872e9921&s=${searchTerm}`),
    delay(600),
  ]);
  const moviesData = await movies.json();
  if (moviesData.Response === "True") {
    resultsInfoEl.textContent = `Showing: ${searchTerm}`;
    currentMovies = moviesData.Search;
    sortMovies();
  } else {
    resultsInfoEl.textContent = "";
    currentMovies = [];
    movieListEl.innerHTML = noResultsHTML(searchTerm);
  }
}

function posterHTML(movie) {
  if (movie.Poster === "N/A") {
    return `<div class="movie-card__poster-placeholder">
      Movie Poster <br>Not Available
    </div>`;
  }
  return `<img class="movie-card__img"
    src="${movie.Poster}"
    alt="${movie.Title} poster"/>`;
}

function movieHTML(movie) {
  return `<div class="movie-card">
    ${posterHTML(movie)}
    <h2 class="movie-card__title">${movie.Title}</h2>
    <p class="movie-card__year">${movie.Year}</p>
  </div>`;
}

function loadingHTML() {
  return Array(10)
    .fill(0)
    .map(
      () =>
        `<div class="movie-card movie-card--skeleton">
  <div class="movie-card__img--skeleton"></div>
  <div class="movie-card__title--skeleton"></div>
  <div class="movie-card__year--skeleton"></div>
  </div>
  `,
    )
    .join("");
}

function noResultsHTML(searchTerm) {
  return `
    <div class="no-results">
      <h2>No movies found</h2>
      <p>We couldn't find any movies matching "${searchTerm}".</p>
      <p>Try another title or check your spelling.</p>
    </div>
  `;
}

function sortMovies() {
  const sortValue = sortSelect.value;
  const sortedMovies = [...currentMovies];

  if (sortValue === "a-z") {
    sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
  } else if (sortValue === "z-a") {
    sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
  } else if (sortValue === "newest") {
    sortedMovies.sort((a, b) => b.Year - a.Year);
  } else if (sortValue === "oldest") {
    sortedMovies.sort((a, b) => a.Year - b.Year);
  }
  movieListEl.innerHTML = sortedMovies.map(movieHTML).join("");
}

sortSelect.addEventListener("change", sortMovies);

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchMovies(searchInput.value);
});

movieListEl.addEventListener(
  "error",
  (event) => {
    if (event.target.classList.contains("movie-card__img")) {
      event.target.outerHTML = `<div class="movie-card__poster-placeholder">Movie Poster <br>Not Available</div>`;
    }
  },
  true,
);

searchMovies("Hacker");
