"use strict";

import { api_key, imageBaseURL, fetchDataFromServer } from "./api.js";
import { sidebar } from "./sidebar.js";
import { createMovieCard } from "./movie-card.js";
import { search } from "./search.js";

const movieId = window.localStorage.getItem("movieId");
const pageContent = document.querySelector("[page-content]");

sidebar();

const getGenres = function (genreList) {
  const newGenreList = [];

  for (const { name } of genreList) newGenreList.push(name);

  return newGenreList.join(", ");
};

const getCasts = function (castList) {
  const newCastList = [];

  for (let i = 0, len = castList.length; i < len && i < 10; i++) {
    const { name } = castList[i];
    newCastList.push(name);
  }

  return newCastList.join(", ");
};

const getDirectors = function (crewList) {
  const directors = crewList.filter(({ job }) => job === "Director");

  const directorList = [];
  for (const { name } of directors) directorList.push(name);

  return directorList.join(", ");
};

// returns only trailers and teasers as array
const filterVideos = function (videoList) {
  return videoList.filter(
    ({ type, site }) =>
      (type === "Trailer" || type === "Teaser") && site === "YouTube"
  );
};

fetchDataFromServer(
  `https://api.themoviedb.org/3/movie/${movieId}?api_key=${api_key}&append_to_response=casts,videos,images,releases`,
  function (movie) {
    const {
      backdrop_path,
      poster_path,
      title,
      release_date,
      runtime,
      vote_average,
      releases: {
        countries: [{ certification } = { certification: "N/A" }],
      },
      genres,
      overview,
      casts: { cast, crew },
      videos: { results: videos },
    } = movie;

    document.title = `${title} - StreamOn`;

    const movieDetail = document.createElement("div");
    movieDetail.classList.add("movie-detail");

    movieDetail.innerHTML = `
    <div class="backdrop-image" style="background-image: url('${imageBaseURL}${
      "w1280" || "original"
    }${backdrop_path || poster_path}')"></div>
    
<div class="poster_play">
  <figure class="poster-box movie-poster">
    <img src="${imageBaseURL}w342${poster_path}" alt="${title} poster" class="img-cover">
  </figure>
  <div class="buttons-container">
    <a href="#" class="movie_play btn" onclick="fetchData()">
      <img src="./img/play_circle.png" width="24" height="24" aria-hidden="true" alt="play circle">
      <span class="span">Watch Now</span>
    </a>
    <div class="option">
      <button class="movie_play btn" id="option1">Option 1</button>
      <button class="movie_play btn" id="option2">Option 2</button>
    </div>
  </div>
  <div class="direct-source-box">
    <label for="direct-video-url">Play an authorized direct video URL</label>
    <input id="direct-video-url" type="url" inputmode="url" placeholder="https://… (MP4 / supported stream)" autocomplete="url">
    <button type="button" class="movie_play btn" id="play-direct-url">Play in StreamOn</button>
  </div>
</div>
    
<div id="videoContainer"></div>
    
    <!-- Overlay and Popup elements -->
    <div id="overlay" class="popup-overlay"></div>
    <div id="popup" class="popup">
        <p>Will be added soon.</p>
        <button onclick="closePopup()">OK</button>
    </div>
    
    <div class="detail-box">
    
      <div class="detail-content">
        <h1 class="heading">${title}</h1>
    
        <div class="meta-list">
    
          <div class="meta-item">
            <img src="./img/star.png" width="20" height="20" alt="rating">
    
            <span class="span">${vote_average.toFixed(1)}</span>
          </div>
    
          <div class="separator"></div>
    
          <div class="meta-item">${runtime}m</div>
    
          <div class="separator"></div>
    
          <div class="meta-item">${
            release_date?.split("-")[0] ?? "Not Released"
          }</div>
    
          <div class="meta-item card-badge">${certification}</div>
    
        </div>
    
        <p class="genre">${getGenres(genres)}</p>
    
        <p class="overview">${overview}</p>
    
        <ul class="detail-list">
    
          <div class="list-item">
            <p class="list-name">Starring</p>
    
            <p>${getCasts(cast)}</p>
          </div>
    
          <div class="list-item">
            <p class="list-name">Directed By</p>
    
            <p>${getDirectors(crew)}</p>
          </div>
    
        </ul>
    
      </div>
     
      <div class="title-wrapper">
        <h3 class="title-large">Trailers and Clips</h3>
      </div>
    
      <div class="slider-list">
        <div class="slider-inner"></div>
      </div>
    
    </div>
  `;

    for (const { key, name } of filterVideos(videos)) {
      const videoCard = document.createElement("div");
      videoCard.classList.add("video-card");

      videoCard.innerHTML = `
      <iframe width="500" height="294" src="https://www.youtube.com/embed/${key}?&theme=dark&color=white&rel=0"
        frameborder="0" allowfullscreen="1" title="${name}" class="img-cover" loading="lazy"></iframe>
    `;

      movieDetail.querySelector(".slider-inner").appendChild(videoCard);
    }

    pageContent.appendChild(movieDetail);

    const directUrlInput = movieDetail.querySelector("#direct-video-url");
    const directPlayButton = movieDetail.querySelector("#play-direct-url");
    directPlayButton?.addEventListener("click", () => {
      const rawUrl = directUrlInput?.value?.trim();
      let directUrl;
      try { directUrl = new URL(rawUrl); } catch (_) {
        if (directUrlInput) directUrlInput.setCustomValidity("Enter a valid HTTPS video URL.");
        directUrlInput?.reportValidity();
        return;
      }
      if (directUrl.protocol !== "https:") {
        directUrlInput.setCustomValidity("Only HTTPS video URLs are supported.");
        directUrlInput.reportValidity();
        return;
      }
      directUrlInput.setCustomValidity("");
      const params = new URLSearchParams({ src: directUrl.href, title });
      window.location.href = `./play.html?${params.toString()}`;
    });
    directUrlInput?.addEventListener("input", () => directUrlInput.setCustomValidity(""));

    fetchDataFromServer(
      `https://api.themoviedb.org/3/movie/${movieId}/recommendations?api_key=${api_key}&page=1`,
      addSuggestedMovies
    );
  }
);

const addSuggestedMovies = function ({ results: movieList }, title) {
  const movieListElem = document.createElement("section");
  movieListElem.classList.add("movie-list");
  movieListElem.ariaLabel = "You May Also Like";

  movieListElem.innerHTML = `
      <div class="title-wrapper">
        <h3 class="title-large">You May Also Like</h3>
      </div>
      
      <div class="slider-list">
        <div class="slider-inner"></div>
      </div>
    `;

  for (const movie of movieList) {
    const movieCard = createMovieCard(movie); // called from movie_card.js

    movieListElem.querySelector(".slider-inner").appendChild(movieCard);
  }

  pageContent.appendChild(movieListElem);
};

search();
