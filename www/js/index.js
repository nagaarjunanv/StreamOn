"use strict";

import { sidebar } from "./sidebar.js";
import { api_key, imageBaseURL, fetchDataFromServer } from "./api.js";
import { createMovieCard } from "./movie-card.js";
import { search } from "./search.js";

const pageContent = document.querySelector("[page-content]");

sidebar();

// Home page sections (Top rated, Upcoming, Trending movies)
const homePageSections = [
  {
    title: "Upcoming Movies",
    path: "/movie/upcoming",
  },
  {
    title: "Weekly Trending Movies",
    path: "/trending/movie/week",
  },
  {
    title: "Top Rated Movies",
    path: "/movie/top_rated",
  },
];

// fetch all genre then change genre format
// [ { "id": "123", "name": "Action" } ] --> { 123: "Action" }

const genreList = {
  // create genre string from genre_id eg: [23, 43] -> "Action, Romance".
  asString(genreIdList) {
    let newGenreList = [];

    for (const genreId of genreIdList) {
      this[genreId] && newGenreList.push(this[genreId]); // this == genreList;
    }

    return newGenreList.join(", ");
  },
};

fetchDataFromServer(
  `https://api.themoviedb.org/3/genre/movie/list?api_key=${api_key}`,
  function ({ genres }) {
    for (const { id, name } of genres) {
      genreList[id] = name;
    }

    fetchDataFromServer(
      `https://api.themoviedb.org/3/movie/popular?api_key=${api_key}&page=1`,
      heroBanner
    );
  }
);

// HERO BANNER
const heroBanner = function ({ results: movieList }) {
  const banner = document.createElement("section");
  banner.classList.add("banner");
  banner.ariaLabel = "Popular Movies";

  banner.innerHTML = `
      <div class="banner-slider"></div>
      
      <div class="slider-control">
        <div class="control-inner"></div>
      </div>
    `;

  let controlItemIndex = 0;

  for (const [index, movie] of movieList.entries()) {
    const {
      backdrop_path,
      title,
      release_date,
      genre_ids,
      overview,
      poster_path,
      vote_average,
      id,
    } = movie;

    const sliderItem = document.createElement("div");
    sliderItem.classList.add("slider-item");
    sliderItem.setAttribute("slider-item", "");

    sliderItem.innerHTML = `
        <img src="${imageBaseURL}w1280${backdrop_path}" alt="${title}" class="img-cover" loading=${
      index === 0 ? "eager" : "lazy"
    }>
        
        <div class="banner-content">
        
          <h2 class="heading">${title}</h2>
        
          <div class="meta-list">
            <div class="meta-item">${
              release_date?.split("-")[0] ?? "Not Released"
            }</div>
        
            <div class="meta-item card-badge">${vote_average.toFixed(1)}</div>
          </div>
        
          <p class="genre">${genreList.asString(genre_ids)}</p>
        
          <p class="banner-text">${overview}</p>
        
          <a href="./detail.html" class="btn" onclick="getMovieDetail(${id})">
            <img src="./img/play_circle.png" width="24" height="24" aria-hidden="true" alt="play circle">
        
            <span class="span">Watch Now</span>
          </a>
        
        </div>
      `;
    banner.querySelector(".banner-slider").appendChild(sliderItem);

    const controlItem = document.createElement("button");
    controlItem.classList.add("poster-box", "slider-item");
    controlItem.setAttribute("slider-control", `${controlItemIndex}`);

    controlItemIndex++;

    controlItem.innerHTML = `
        <img src="${imageBaseURL}w154${poster_path}" alt="Slide to ${title}" loading="lazy" draggable="false" class="img-cover">
      `;
    banner.querySelector(".control-inner").appendChild(controlItem);
  }

  pageContent.appendChild(banner);

  addHeroSlide();

  // fetch data for home page sections (top rated, upcoming, trending)
  for (const { title, path } of homePageSections) {
    fetchDataFromServer(
      `https://api.themoviedb.org/3${path}?api_key=${api_key}&page=1`,
      createMovieList,
      title
    );
  }
};

// HERO SLIDER
const addHeroSlide = function () {
  const sliderItems = document.querySelectorAll("[slider-item]");
  const sliderControls = document.querySelectorAll("[slider-control]");

  if (!sliderItems.length || !sliderControls.length) return;

  let activeIndex = 0;
  let autoAdvanceTimer = null;
  const slideDelay = 2000;
  const banner = sliderItems[0].closest(".banner");

  function showSlide(nextIndex) {
    const normalizedIndex = (nextIndex + sliderItems.length) % sliderItems.length;
    const previousIndex = activeIndex;
    if (normalizedIndex !== previousIndex) {
      const previousItem = sliderItems[previousIndex];
      previousItem.classList.remove("slide-exit-left");
      void previousItem.offsetWidth;
      previousItem.classList.add("slide-exit-left");
      window.setTimeout(() => previousItem.classList.remove("slide-exit-left"), 700);
    }
    sliderItems.forEach((item, index) => {
      item.classList.toggle("active", index === normalizedIndex);
      item.classList.remove("slide-from-right");
      item.setAttribute("aria-hidden", index === normalizedIndex ? "false" : "true");
    });
    sliderControls.forEach((control, index) => {
      const active = index === normalizedIndex;
      control.classList.toggle("active", active);
      control.setAttribute("aria-pressed", active ? "true" : "false");
      if (active) control.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
    });
    activeIndex = normalizedIndex;
  }

  function stopAutoAdvance() {
    if (autoAdvanceTimer !== null) {
      window.clearInterval(autoAdvanceTimer);
      autoAdvanceTimer = null;
    }
  }

  function startAutoAdvance() {
    stopAutoAdvance();
    if (sliderItems.length < 2 || document.hidden) return;
    autoAdvanceTimer = window.setInterval(() => showSlide(activeIndex + 1), slideDelay);
  }

  sliderControls.forEach((control, index) => {
    control.addEventListener("click", () => {
      showSlide(index);
      startAutoAdvance();
    });
  });

  if (banner) {
    banner.addEventListener("mouseenter", stopAutoAdvance);
    banner.addEventListener("mouseleave", startAutoAdvance);
    banner.addEventListener("focusin", stopAutoAdvance);
    banner.addEventListener("focusout", startAutoAdvance);
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAutoAdvance();
    else startAutoAdvance();
  });

  showSlide(0);
  startAutoAdvance();
};

const createMovieList = function ({ results: movieList }, title) {
  const movieListElem = document.createElement("section");
  movieListElem.classList.add("movie-list");
  movieListElem.ariaLabel = `${title}`;

  movieListElem.innerHTML = `
    <div class="title-wrapper">
      <h3 class="title-large">${title}</h3>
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
