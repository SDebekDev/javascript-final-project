const movieListEl = document.querySelector(".movies-grid");

async function main() {
  const movies = await fetch(
    "https://www.omdbapi.com/?apikey=872e9921&s=movie&y=2026",
  );
  const moviesData = await movies.json();
// movieListEl.innerHTML = moviesData.map((movie) => )

  console.log(moviesData);
}

main();

function movieHTML(movie) {
  return `<div class="movie-card">
  <img
    class="movie-card__img"
    src="https://m.media-amazon.com/images/M/MV5BNGE0YTVjNzUtNzJjOS00NGNlLTgxMzctZTY4YTE1Y2Y1ZTU4XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
    alt=""
  />
  <h2 class="movie-card__title">The Avengers</h2>
  <p class="movie-card__year">2012</p>
</div>`
}


`<div class="movie-card">
  <img
    class="movie-card__img"
    src="https://m.media-amazon.com/images/M/MV5BNGE0YTVjNzUtNzJjOS00NGNlLTgxMzctZTY4YTE1Y2Y1ZTU4XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
    alt=""
  />
  <h2 class="movie-card__title">The Avengers</h2>
  <p class="movie-card__year">2012</p>
</div>`
