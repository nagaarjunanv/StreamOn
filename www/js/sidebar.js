"use strict";

import { api_key, fetchDataFromServer } from "./api.js";

export function sidebar() {
  const sidebarElement = document.querySelector("[sidebar]");
  if (!sidebarElement || sidebarElement.dataset.initialized === "1") return;
  sidebarElement.dataset.initialized = "1";

  sidebarElement.innerHTML = `
    <div class="sidebar-inner">
      <div class="sidebar-list">
        <p class="title">Genre</p>
        <div class="sidebar-genres"><p class="sidebar-link">Loading genres…</p></div>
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
        <img src="./img/tmdb-logo.png" width="130" height="17" alt="The Movie Database logo" />
      </div>
    </div>`;

  const menuButton = document.querySelector("[menu-btn]");
  const overlay = document.querySelector("[overlay]");
  const closeMenu = () => {
    sidebarElement.classList.remove("active");
    menuButton?.classList.remove("active");
    overlay?.classList.remove("active");
    document.body.classList.remove("sidebar-open");
  };
  const toggleMenu = () => {
    const open = !sidebarElement.classList.contains("active");
    sidebarElement.classList.toggle("active", open);
    menuButton?.classList.toggle("active", open);
    overlay?.classList.toggle("active", open);
    document.body.classList.toggle("sidebar-open", open);
  };

  menuButton?.addEventListener("click", toggleMenu);
  overlay?.addEventListener("click", closeMenu);
  document.querySelectorAll("[menu-toggler]").forEach((el) => {
    if (el !== menuButton && el !== overlay) el.addEventListener("click", toggleMenu);
  });

  sidebarElement.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-filter]");
    if (!link) return;
    event.preventDefault();
    const filter = link.dataset.filter || "";
    const title = link.dataset.title || "Movies";
    try {
      localStorage.setItem("urlParam", filter);
      localStorage.setItem("genreName", title);
    } catch (error) {
      console.error("Unable to save movie filter:", error);
    }
    closeMenu();
    window.location.href = link.getAttribute("href") || "./movie-list.html";
  });

  // The menu is usable immediately; genre loading is optional.
  fetchDataFromServer(
    `https://api.themoviedb.org/3/genre/movie/list?api_key=${api_key}`,
    ({ genres } = {}) => {
      const container = sidebarElement.querySelector(".sidebar-genres");
      if (!container) return;
      if (!Array.isArray(genres) || genres.length === 0) {
        container.innerHTML = '<p class="sidebar-link">Genres unavailable. Try again later.</p>';
        return;
      }
      container.replaceChildren();
      genres.forEach(({ id, name }) => {
        const link = document.createElement("a");
        link.href = "./movie-list.html";
        link.className = "sidebar-link";
        link.setAttribute("menu-close", "");
        link.dataset.filter = `with_genres=${encodeURIComponent(id)}`;
        link.dataset.title = name;
        link.textContent = name;
        container.appendChild(link);
      });
    }
  );
}
