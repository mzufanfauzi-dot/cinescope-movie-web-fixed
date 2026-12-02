/* ==========================================================================
   CineScope - Application State & Event Handlers
   ========================================================================== */

const WATCHLIST_STORAGE_KEY = "cinescope_watchlist_ids";

const appState = {
  searchQuery: "",
  selectedGenre: "All",
  activeNav: "home", // "home" | "movies" | "watchlist"
  watchlistIds: loadWatchlist()
};

function loadWatchlist() {
  try {
    const saved = localStorage.getItem(WATCHLIST_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveWatchlist(ids) {
  try {
    localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Abaikan jika localStorage tidak tersedia
  }
}

function getFilteredMovies() {
  const query = appState.searchQuery.trim().toLowerCase();

  return MOVIES_DATA.filter((movie) => {
    const matchesWatchlist =
      appState.activeNav !== "watchlist" || appState.watchlistIds.includes(movie.id);
    const matchesGenre =
      appState.selectedGenre === "All" || movie.genre === appState.selectedGenre;
    const matchesSearch =
      query === "" || movie.title.toLowerCase().includes(query);

    return matchesWatchlist && matchesGenre && matchesSearch;
  });
}

function getEmptyStateMessage() {
  const hasSearch = appState.searchQuery.trim() !== "";
  const hasGenreFilter = appState.selectedGenre !== "All";

  if (appState.activeNav === "watchlist" && !hasSearch && !hasGenreFilter) {
    return "Watchlist Anda masih kosong. Tambahkan film dari katalog untuk menyimpannya di sini.";
  }

  return "Film tidak ditemukan. Coba ubah kata kunci pencarian atau pilih genre lain.";
}

function syncUI() {
  const filteredMovies = getFilteredMovies();
  const isWatchlistView = appState.activeNav === "watchlist";

  CineScopeUI.renderMovieGrid(filteredMovies, appState.watchlistIds, getEmptyStateMessage());
  CineScopeUI.updateResultsSummary(filteredMovies.length, MOVIES_DATA.length, isWatchlistView);
  CineScopeUI.updateWatchlistCount(appState.watchlistIds.length);
  updateNavActiveState();
  updateGenreActiveState();
}

function updateNavActiveState() {
  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.nav === appState.activeNav);
  });
}

function updateGenreActiveState() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const isActive = btn.dataset.genre === appState.selectedGenre;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function toggleWatchlist(movieId) {
  const exists = appState.watchlistIds.includes(movieId);
  appState.watchlistIds = exists
    ? appState.watchlistIds.filter((id) => id !== movieId)
    : [...appState.watchlistIds, movieId];

  saveWatchlist(appState.watchlistIds);
  syncUI();
}

function resetFilters() {
  appState.searchQuery = "";
  appState.selectedGenre = "All";
  appState.activeNav = "home";
  document.getElementById("search-input").value = "";
  syncUI();
}

function initCineScope() {
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const genreFilters = document.getElementById("genre-filters");
  const resetBtn = document.getElementById("reset-btn");
  const emptyResetBtn = document.getElementById("empty-reset-btn");
  const movieGrid = document.getElementById("movie-grid");
  const modalEl = document.getElementById("movie-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");

  // Navigasi Header (Home, Movies, Watchlist)
  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.activeNav = btn.dataset.nav;
      syncUI();

      if (btn.dataset.nav === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.getElementById("catalog-section").scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Pencarian judul film (real-time & submit form)
  searchInput.addEventListener("input", (event) => {
    appState.searchQuery = event.target.value;
    syncUI();
  });

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    appState.searchQuery = searchInput.value;
    syncUI();
    document.getElementById("catalog-section").scrollIntoView({ behavior: "smooth" });
  });

  // Filter genre
  genreFilters.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;
    appState.selectedGenre = btn.dataset.genre;
    syncUI();
  });

  // Tombol Reset
  resetBtn.addEventListener("click", resetFilters);
  emptyResetBtn.addEventListener("click", resetFilters);

  // Aksi pada kartu film (Klik kartu / tombol "Lihat Detail" & Watchlist)
  movieGrid.addEventListener("click", (event) => {
    const watchlistBtn = event.target.closest('[data-action="toggle-watchlist"]');
    if (watchlistBtn) {
      const movieId = Number(watchlistBtn.dataset.id);
      toggleWatchlist(movieId);
      return;
    }

    const card = event.target.closest(".movie-card");
    if (!card) return;

    const movieId = Number(card.dataset.id);
    const movie = MOVIES_DATA.find((item) => item.id === movieId);
    if (movie) {
      CineScopeUI.openMovieModal(movie, appState.watchlistIds.includes(movieId));
    }
  });

  // Aksi tombol Watchlist di dalam modal
  modalEl.addEventListener("click", (event) => {
    if (event.target === modalEl) {
      CineScopeUI.closeMovieModal();
      return;
    }

    const modalWatchlistBtn = event.target.closest('[data-action="modal-watchlist"]');
    if (!modalWatchlistBtn) return;

    const movieId = Number(modalWatchlistBtn.dataset.id);
    toggleWatchlist(movieId);

    const movie = MOVIES_DATA.find((item) => item.id === movieId);
    if (movie) {
      CineScopeUI.openMovieModal(movie, appState.watchlistIds.includes(movieId));
    }
  });

  modalCloseBtn.addEventListener("click", CineScopeUI.closeMovieModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modalEl.hidden) {
      CineScopeUI.closeMovieModal();
    }
  });

  syncUI();
}

document.addEventListener("DOMContentLoaded", initCineScope);
