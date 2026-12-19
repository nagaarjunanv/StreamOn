"use strict";

import { api_key, fetchDataFromServer } from "./api.js";
import { createMovieCard } from "./movie-card.js";

export function sidebar() {
  const genreList = {};

  fetchDataFromServer(
    `https://api.themoviedb.org/3/genre/movie/list?api_key=${api_key}`,
    function ({ genres }) {
      if (!genres) {
        console.error("No genres found in the API response.");
        return;
      }
      for (const { id, name } of genres) {
        genreList[id] = name;
      }
      genreLink();
    }
  );

  const sidebarInner = document.createElement("div");
  sidebarInner.classList.add("sidebar-inner");

  sidebarInner.innerHTML = `
    <div class="sidebar-list">
      <p class="title">Genre</p>
    </div>
    <div class="sidebar-list">
      <p class="title">Language</p>
      <a href="./movie-list.html" menu-close class="sidebar-link" data-filter="with_original_language=en" data-title="English">English</a>
      <a href="./movie-list.html" menu-close class="sidebar-link" data-filter="with_original_language=ta" data-title="Tamil">Tamil</a>
      <a href="./movie-list.html" menu-close class="sidebar-link" data-filter="with_original_language=ml" data-title="Malayalam">Malayalam</a>
      <a href="./movie-list.html" menu-close class="sidebar-link" data-filter="with_original_language=kn" data-title="Kannada">Kannada</a>
      <a href="./movie-list.html" menu-close class="sidebar-link" data-filter="with_original_language=te" data-title="Telugu">Telugu</a>
      <a href="./movie-list.html" menu-close class="sidebar-link" data-filter="with_original_language=hi" data-title="Hindi">Hindi</a>
    </div>
    <div class="sidebar-footer">
      <p class="copyright">Copyright 2023</p>
      <img src="./img/tmdb-logo.png" width="130" height="17" alt="the movie database logo" />
    </div>
  `;

  const genreLink = function () {
    console.log("Generating genre links...");
    const genreListContainer = sidebarInner.querySelector(".sidebar-list");
    if (!genreListContainer) {
      console.error("Genre list container not found.");
      return;
    }

    for (const [genreId, genreName] of Object.entries(genreList)) {
      const link = document.createElement("a");
      link.classList.add("sidebar-link");
      link.setAttribute("href", "./movie-list.html");
      link.setAttribute("menu-close", "");
      link.setAttribute("data-filter", `with_genres=${genreId}`);
      link.setAttribute("data-title", genreName);
      link.textContent = genreName;

      // Add event listener for genre links
      link.addEventListener("click", function (event) {
        event.preventDefault();
        const filter = link.getAttribute("data-filter");
        const title = link.getAttribute("data-title");
        getMovieList(filter, title);
      });

      genreListContainer.appendChild(link);
    }

    const sidebar = document.querySelector("[sidebar]");
    if (!sidebar) {
      console.error("Sidebar element not found.");
      return;
    }
    sidebar.appendChild(sidebarInner);
    toggleSidebar(sidebar);
  };

  // Add event listeners for language links
  const languageLinks = sidebarInner.querySelectorAll(".sidebar-link[data-filter]");
  languageLinks.forEach((link) => {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const filter = link.getAttribute("data-filter");
      const title = link.getAttribute("data-title");
      getMovieList(filter, title);
    });
  });

  const toggleSidebar = function (sidebar) {
    console.log("Setting up sidebar togglers...");
    const sidebarBtn = document.querySelector("[menu-btn]");
    const sidebarTogglers = document.querySelectorAll("[menu-toggler]");
    const sidebarClose = document.querySelectorAll("[menu-close]");
    const overlay = document.querySelector("[overlay]");

    if (!sidebarBtn || !sidebarTogglers || !sidebarClose || !overlay) {
      console.error("One or more sidebar toggler elements are missing.");
      return;
    }

    addEventOnElements(sidebarTogglers, "click", function () {
      sidebar.classList.toggle("active");
      sidebarBtn.classList.toggle("active");
      overlay.classList.toggle("active");
    });

    addEventOnElements(sidebarClose, "click", function () {
      sidebar.classList.remove("active");
      sidebarBtn.classList.remove("active");
      overlay.classList.remove("active");
    });
  };

  function addEventOnElements(elements, eventType, callback) {
    if (!elements || elements.length === 0) {
      console.error("No elements provided to addEventOnElements.");
      return;
    }
    for (const element of elements) {
      element.addEventListener(eventType, callback);
    }
  }
}

// Define getMovieList in the global scope
window.getMovieList = function (filter, title) {
  console.log(`Filter: ${filter}, Title: ${title}`);

  // Fetch movies based on the filter
  fetchDataFromServer(
    `https://api.themoviedb.org/3/discover/movie?api_key=${api_key}&${filter}`,
    function (data) {
      console.log("Filtered movies:", data.results);
      // Update the movie list in the DOM
      updateMovieList(data.results, title);
    }
  );
};

function updateMovieList(movies, title) {
  const movieListContainer = document.querySelector(".movie-list .slider-inner");
  if (!movieListContainer) {
    console.error("Movie list container not found.");
    return;
  }

  // Clear existing movies
  movieListContainer.innerHTML = "";

  // Add new movies
  for (const movie of movies) {
    const movieCard = createMovieCard(movie); // Assuming createMovieCard is defined
    movieListContainer.appendChild(movieCard);
  }

  // Update the title
  const titleElement = document.querySelector(".movie-list .title-large");
  if (titleElement) {
    titleElement.textContent = title;
  }
}