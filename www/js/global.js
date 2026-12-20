"use strict";

// Add event on multiple elements
const addEventOnElements = function (elements, eventType, callback) {
  for (const elem of elements) elem.addEventListener(eventType, callback);
};

// Toggle search box in mobile device || small screen
const searchBox = document.querySelector("[search-box]");
const searchTogglers = document.querySelectorAll("[search-toggler]");

addEventOnElements(searchTogglers, "click", function () {
  searchBox.classList.toggle("active");
});

// store movieID in `LocalStorage` when you click any card
const getMovieDetail = function (movieId) {
  window.localStorage.setItem("movieId", String(movieId));
};

const getMovieList = function (urlParam, genreName) {
  window.localStorage.setItem("urlParam", urlParam);
  window.localStorage.setItem("genreName", genreName);
};







// Keep the StreamOn header visible while the Android keyboard is open.
(function keepHeaderVisibleForSearch() {
  const field = document.querySelector("[search-field]");
  const header = document.querySelector(".header");
  if (!field || !header) return;

  field.setAttribute("inputmode", "search");
  field.setAttribute("enterkeyhint", "search");
  field.addEventListener("focus", function () {
    document.body.classList.add("search-keyboard-open");
    header.classList.add("search-focused");
    requestAnimationFrame(function () {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    });
  });
  field.addEventListener("blur", function () {
    document.body.classList.remove("search-keyboard-open");
    header.classList.remove("search-focused");
  });
})();
