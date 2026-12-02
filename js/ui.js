/* ==========================================================================
   CineScope - UI Rendering Helpers
   ========================================================================== */

const CineScopeUI = {
  /**
   * Fallback saat URL poster gagal dimuat agar tidak ada gambar rusak.
   */
  handlePosterError(imgElement) {
    if (imgElement.dataset.fallbackApplied === "true") return;
    imgElement.dataset.fallbackApplied = "true";

    const title = imgElement.dataset.title || "Judul Film";
    const genre = imgElement.dataset.genre || "Film";
    imgElement.src = createCinematicPoster(title, genre, "#1e293b");
  },

  /**
   * Merender daftar kartu film ke dalam grid katalog.
   */
  renderMovieGrid(movies, watchlistIds, emptyMessage) {
    const gridEl = document.getElementById("movie-grid");
    const emptyStateEl = document.getElementById("empty-state");
    const emptyDescEl = document.getElementById("empty-state-desc");

    gridEl.innerHTML = "";

    if (movies.length === 0) {
      if (emptyDescEl && emptyMessage) {
        emptyDescEl.textContent = emptyMessage;
      }
      emptyStateEl.hidden = false;
      return;
    }

    emptyStateEl.hidden = true;
    const fragment = document.createDocumentFragment();

    movies.forEach((movie) => {
      const isInWatchlist = watchlistIds.includes(movie.id);
      const card = document.createElement("article");
      card.className = "movie-card";
      card.dataset.id = String(movie.id);

      card.innerHTML = `
        <div class="movie-poster-wrap">
          <img
            src="${movie.poster}"
            alt="Poster ${movie.title}"
            class="movie-poster"
            loading="lazy"
            data-title="${movie.title}"
            data-genre="${movie.genre}"
            onerror="CineScopeUI.handlePosterError(this)"
          />
          <span
            class="movie-rating-badge"
            title="Angka ini adalah rating contoh, bukan data resmi"
            aria-label="Rating contoh ${movie.rating}"
          >
            ★ ${movie.rating.toFixed(1)} <small class="rating-sample-tag">Rating Contoh</small>
          </span>
        </div>
        <div class="movie-card-body">
          <div class="movie-meta-row">
            <span class="movie-genre-tag">${movie.genre}</span>
            <span class="movie-year">${movie.year}</span>
          </div>
          <h2 class="movie-title">${movie.title}</h2>
          <p class="movie-synopsis-preview">${movie.synopsis}</p>
          <div class="movie-card-actions">
            <button type="button" class="btn btn-secondary" data-action="detail" data-id="${movie.id}">
              Lihat Detail
            </button>
            <button
              type="button"
              class="btn btn-secondary btn-watchlist ${isInWatchlist ? "in-watchlist" : ""}"
              data-action="toggle-watchlist"
              data-id="${movie.id}"
              aria-pressed="${isInWatchlist}"
            >
              ${isInWatchlist ? "Hapus dari Watchlist" : "+ Tambah ke Watchlist"}
            </button>
          </div>
        </div>
      `;

      fragment.appendChild(card);
    });

    gridEl.appendChild(fragment);
  },

  /**
   * Memperbarui teks ringkasan jumlah film yang tampil.
   */
  updateResultsSummary(visibleCount, totalCount, isWatchlistView) {
    const summaryEl = document.getElementById("results-summary");
    if (isWatchlistView) {
      summaryEl.textContent = `Menampilkan ${visibleCount} film di Watchlist`;
      return;
    }
    summaryEl.textContent = `Menampilkan ${visibleCount} dari ${totalCount} film`;
  },

  /**
   * Memperbarui angka penghitung Watchlist pada header.
   */
  updateWatchlistCount(count) {
    const countEl = document.getElementById("watchlist-count");
    countEl.textContent = String(count);
  },

  /**
   * Menampilkan modal detail film untuk ID tertentu.
   */
  openMovieModal(movie, isInWatchlist) {
    const modalEl = document.getElementById("movie-modal");
    const modalBodyEl = document.getElementById("modal-body");

    modalBodyEl.innerHTML = `
      <div class="modal-detail-grid">
        <img
          src="${movie.poster}"
          alt="Poster ${movie.title}"
          class="modal-poster"
          data-title="${movie.title}"
          data-genre="${movie.genre}"
          onerror="CineScopeUI.handlePosterError(this)"
        />
        <div>
          <h2 id="modal-title" class="modal-title">${movie.title}</h2>
          <div class="modal-meta">
            <span class="movie-genre-tag">${movie.genre}</span>
            <span>${movie.year}</span>
            <span>&bull;</span>
            <span>${movie.duration}</span>
          </div>
          <p class="modal-rating-note">
            <span class="modal-rating">★ ${movie.rating.toFixed(1)}</span>
            <span class="rating-disclaimer">(Rating Contoh &mdash; bukan data resmi)</span>
          </p>
          <p class="modal-synopsis">${movie.synopsis}</p>
          <button
            type="button"
            class="btn btn-watchlist ${isInWatchlist ? "btn-secondary in-watchlist" : "btn-primary"}"
            data-action="modal-watchlist"
            data-id="${movie.id}"
            aria-pressed="${isInWatchlist}"
          >
            ${isInWatchlist ? "Hapus dari Watchlist" : "+ Tambah ke Watchlist"}
          </button>
        </div>
      </div>
    `;

    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close-btn").focus();
  },

  /**
   * Menutup modal detail film.
   */
  closeMovieModal() {
    const modalEl = document.getElementById("movie-modal");
    modalEl.hidden = true;
    document.body.style.overflow = "";
  }
};
