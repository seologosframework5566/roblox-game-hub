(function () {
  "use strict";

  function initMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open", !expanded);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  function initDirectoryFilters() {
    var searchInput = document.getElementById("directory-search");
    var genreSelect = document.getElementById("directory-genre");
    var difficultySelect = document.getElementById("directory-difficulty");
    var resetButton = document.getElementById("directory-reset");
    var countLabel = document.getElementById("directory-count");
    var emptyState = document.getElementById("directory-empty");
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-game-card]"));

    if (!cards.length) return;

    function applyFilters() {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var selectedGenre = genreSelect ? genreSelect.value : "all";
      var selectedDifficulty = difficultySelect ? difficultySelect.value : "all";
      var visibleCount = 0;

      cards.forEach(function (card) {
        var title = (card.getAttribute("data-title") || "").toLowerCase();
        var genre = card.getAttribute("data-genre") || "";
        var difficulty = card.getAttribute("data-difficulty") || "";
        var searchBlob = (card.getAttribute("data-search") || "").toLowerCase();

        var matchesQuery =
          !query ||
          title.indexOf(query) !== -1 ||
          genre.toLowerCase().indexOf(query) !== -1 ||
          difficulty.toLowerCase().indexOf(query) !== -1 ||
          searchBlob.indexOf(query) !== -1;

        var matchesGenre = selectedGenre === "all" || genre === selectedGenre;
        var matchesDifficulty =
          selectedDifficulty === "all" || difficulty === selectedDifficulty;

        var show = matchesQuery && matchesGenre && matchesDifficulty;
        card.hidden = !show;
        if (show) {
          visibleCount += 1;
        }
      });

      if (countLabel) {
        countLabel.textContent =
          "Showing " + visibleCount + " of " + cards.length + " games";
      }

      if (emptyState) {
        emptyState.hidden = visibleCount !== 0;
      }
    }

    var params = new URLSearchParams(window.location.search);
    var urlQuery = params.get("q");
    var urlGenre = params.get("genre");
    var urlDifficulty = params.get("difficulty");

    if (urlQuery && searchInput) {
      searchInput.value = urlQuery;
    }

    if (urlGenre && genreSelect) {
      var matchingGenreOption = Array.prototype.slice
        .call(genreSelect.options)
        .find(function (opt) {
          return opt.value.toLowerCase() === urlGenre.toLowerCase();
        });
      if (matchingGenreOption) {
        genreSelect.value = matchingGenreOption.value;
      }
    }

    if (urlDifficulty && difficultySelect) {
      var matchingDiffOption = Array.prototype.slice
        .call(difficultySelect.options)
        .find(function (opt) {
          return opt.value.toLowerCase() === urlDifficulty.toLowerCase();
        });
      if (matchingDiffOption) {
        difficultySelect.value = matchingDiffOption.value;
      }
    }

    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
    }
    if (genreSelect) {
      genreSelect.addEventListener("change", applyFilters);
    }
    if (difficultySelect) {
      difficultySelect.addEventListener("change", applyFilters);
    }
    if (resetButton) {
      resetButton.addEventListener("click", function () {
        if (searchInput) searchInput.value = "";
        if (genreSelect) genreSelect.value = "all";
        if (difficultySelect) difficultySelect.value = "all";
        applyFilters();
      });
    }

    applyFilters();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initDirectoryFilters();
  });
})();
