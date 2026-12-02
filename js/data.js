/* ==========================================================================
   CineScope - 12 Sample Movie Catalog Data
   ========================================================================== */

/**
 * Membuat poster bergaya sinematik (SVG data-URI) dengan judul dan genre film.
 * Digunakan sebagai poster bawaan maupun fallback jika URL gambar gagal dimuat.
 */
function createCinematicPoster(title, genre, accentColor = "#1d4ed8") {
  const safeTitle = String(title)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const safeGenre = String(genre).toUpperCase();

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#090d16"/>
          <stop offset="55%" stop-color="#131c31"/>
          <stop offset="100%" stop-color="${accentColor}"/>
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="35%" r="55%">
          <stop offset="0%" stop-color="rgba(255,255,255,0.14)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
        </radialGradient>
      </defs>
      <rect width="400" height="600" fill="url(#bg)"/>
      <rect width="400" height="600" fill="url(#glow)"/>
      <rect x="22" y="22" width="356" height="556" rx="16" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
      <circle cx="200" cy="215" r="56" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
      <polygon points="188,193 188,237 224,215" fill="rgba(255,255,255,0.55)"/>
      <text x="40" y="72" fill="#e2e8f0" font-family="Segoe UI, sans-serif" font-size="16" font-weight="700" letter-spacing="3">CINESCOPE</text>
      <text x="40" y="445" fill="#cbd5e1" font-family="Segoe UI, sans-serif" font-size="14" font-weight="700" letter-spacing="2">${safeGenre}</text>
      <foreignObject x="40" y="460" width="320" height="96">
        <div xmlns="http://www.w3.org/1999/xhtml" style="color:#f8fafc;font-family:'Segoe UI',sans-serif;font-size:25px;font-weight:700;line-height:1.22;">
          ${safeTitle}
        </div>
      </foreignObject>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const MOVIES_DATA = [
  {
    id: 1,
    title: "Interstellar",
    year: 2014,
    genre: "Sci-Fi",
    rating: 8.7,
    duration: "169 menit",
    poster: createCinematicPoster("Interstellar", "Sci-Fi", "#1d4ed8"),
    synopsis:
      "Ketika Bumi menghadapi krisis pangan global, sekelompok penjelajah luar angkasa melewati lubang cacing demi mencari planet baru yang layak huni bagi umat manusia."
  },
  {
    id: 2,
    title: "Dune: Part Two",
    year: 2024,
    genre: "Sci-Fi",
    rating: 8.6,
    duration: "166 menit",
    poster: createCinematicPoster("Dune: Part Two", "Sci-Fi", "#b45309"),
    synopsis:
      "Paul Atreides bersatu dengan suku Fremen di planet gurun Arrakis untuk membalas kehancuran keluarganya dan menghadapi takdir besar yang menantinya."
  },
  {
    id: 3,
    title: "The Martian",
    year: 2015,
    genre: "Sci-Fi",
    rating: 8.0,
    duration: "144 menit",
    poster: createCinematicPoster("The Martian", "Sci-Fi", "#c2410c"),
    synopsis:
      "Seorang astronot yang tertinggal sendirian di planet Mars harus mengandalkan kecerdasan ilmiah dan daya tahannya untuk bertahan hidup sambil menunggu misi penyelamatan."
  },
  {
    id: 4,
    title: "Mad Max: Fury Road",
    year: 2015,
    genre: "Action",
    rating: 8.1,
    duration: "120 menit",
    poster: createCinematicPoster("Mad Max: Fury Road", "Action", "#b91c1c"),
    synopsis:
      "Di tengah gurun pasca-apokaliptik, seorang pemberontak dan pengemudi tangguh bekerja sama melarikan diri dari penguasa kejam demi menuju tanah harapan."
  },
  {
    id: 5,
    title: "John Wick: Chapter 4",
    year: 2023,
    genre: "Action",
    rating: 7.7,
    duration: "169 menit",
    poster: createCinematicPoster("John Wick: Chapter 4", "Action", "#991b1b"),
    synopsis:
      "John Wick menemukan jalan untuk meraih kebebasan dari High Table, namun ia harus menghadapi musuh baru dengan aliansi global yang mematikan."
  },
  {
    id: 6,
    title: "Top Gun: Maverick",
    year: 2022,
    genre: "Action",
    rating: 8.3,
    duration: "130 menit",
    poster: createCinematicPoster("Top Gun: Maverick", "Action", "#0369a1"),
    synopsis:
      "Setelah lebih dari tiga puluh tahun mengabdi sebagai pilot tempur terbaik, Maverick ditugaskan melatih lulusan muda untuk misi berisiko tinggi."
  },
  {
    id: 7,
    title: "Parasite",
    year: 2019,
    genre: "Drama",
    rating: 8.5,
    duration: "132 menit",
    poster: createCinematicPoster("Parasite", "Drama", "#0f766e"),
    synopsis:
      "Keluarga kelas pekerja yang cerdik perlahan menyusup ke dalam kehidupan keluarga kaya raya hingga memicu rangkaian peristiwa tak terduga."
  },
  {
    id: 8,
    title: "Whiplash",
    year: 2014,
    genre: "Drama",
    rating: 8.5,
    duration: "106 menit",
    poster: createCinematicPoster("Whiplash", "Drama", "#a16207"),
    synopsis:
      "Seorang drummer muda berbakat berjuang menghadapi metode latihan ekstrem dari instruktur musik ambisius demi mengejar kesempurnaan."
  },
  {
    id: 9,
    title: "The Grand Budapest Hotel",
    year: 2014,
    genre: "Comedy",
    rating: 8.1,
    duration: "99 menit",
    poster: createCinematicPoster("The Grand Budapest Hotel", "Comedy", "#be185d"),
    synopsis:
      "Petualangan penuh humor antara seorang pengurus hotel legendaris dan asisten mudanya dalam memecahkan misteri lukisan berharga yang dicuri."
  },
  {
    id: 10,
    title: "The Intern",
    year: 2015,
    genre: "Comedy",
    rating: 7.1,
    duration: "121 menit",
    poster: createCinematicPoster("The Intern", "Comedy", "#4338ca"),
    synopsis:
      "Seorang pensiunan berusia 70 tahun memulai babak baru sebagai pekerja magang senior di perusahaan startup mode dan menjalin persahabatan hangat."
  },
  {
    id: 11,
    title: "Spider-Man: Into the Spider-Verse",
    year: 2018,
    genre: "Animation",
    rating: 8.4,
    duration: "117 menit",
    poster: createCinematicPoster("Spider-Man: Into the Spider-Verse", "Animation", "#7e22ce"),
    synopsis:
      "Miles Morales harus belajar menjadi Spider-Man sejati ketika tabrakan antar-dimensi mempertemukannya dengan para manusia laba-laba dari semesta lain."
  },
  {
    id: 12,
    title: "Spirited Away",
    year: 2001,
    genre: "Animation",
    rating: 8.6,
    duration: "125 menit",
    poster: createCinematicPoster("Spirited Away", "Animation", "#0e7490"),
    synopsis:
      "Seorang gadis kecil tersesat ke dunia roh magis dan harus bekerja di pemandian makhluk gaib demi menyelamatkan kedua orang tuanya."
  }
];
