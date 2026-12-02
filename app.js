document.addEventListener('DOMContentLoaded', () => {
  // Data: Perpustakaan Digital (6 E-book + Jurnal + Artikel ilmiah)
  const libraryItems = [
    {
      id: 'lib-1',
      type: 'E-book',
      category: 'Ilmu Komputer',
      title: 'Algoritma & Struktur Data Modern',
      author: 'Syifa Cahya Anggraini',
      year: '2025',
      summary:
        'Panduan komprehensif mengenai struktur data pohon, graf, pemrograman dinamis, dan analisis kompleksitas algoritma.',
    },
    {
      id: 'lib-2',
      type: 'E-book',
      category: 'Sistem Informasi',
      title: 'Arsitektur Sistem Informasi Kampus',
      author: 'Anggraeni Mukti',
      year: '2025',
      summary:
        'Membahas integrasi layanan akademik, keamanan data mahasiswa, dan tata kelola sistem informasi perguruan tinggi.',
    },
    {
      id: 'lib-3',
      type: 'E-book',
      category: 'Ilmu Komputer',
      title: 'Pemrograman Web & Antarmuka Pengguna',
      author: 'Prof. Dr. Reyhan Adrea Pratama, M.Kom.',
      year: '2026',
      summary:
        'Teknik membangun aplikasi web responsif, aksesibel, dan cepat dengan HTML, CSS modern, serta JavaScript.',
    },
    {
      id: 'lib-4',
      type: 'E-book',
      category: 'Ilmu Komputer',
      title: 'Pengantar Kecerdasan Buatan',
      author: 'Putra Izhar Gumilar',
      year: '2025',
      summary:
        'Konsep dasar pencarian heuristik, pembelajaran mesin, dan pemrosesan bahasa alami untuk mahasiswa tingkat sarjana.',
    },
    {
      id: 'lib-5',
      type: 'E-book',
      category: 'Sistem Informasi',
      title: 'Manajemen Basis Data Relasional',
      author: 'Imelda Rosyi Fauzi',
      year: '2024',
      summary:
        'Perancangan skema normalisasi, optimasi query SQL, dan pengelolaan transaksi pada basis data skala besar.',
    },
    {
      id: 'lib-6',
      type: 'E-book',
      category: 'Sistem Informasi',
      title: 'Rekayasa Perangkat Lunak Agile',
      author: 'Athifah Syahzinan',
      year: '2026',
      summary:
        'Praktik kolaborasi tim pengembang, pengujian otomatis, dan pengiriman berkelanjutan pada proyek perangkat lunak.',
    },
    {
      id: 'lib-7',
      type: 'Jurnal',
      category: 'Ilmu Komputer',
      title: 'Deteksi Dini Penyakit Tanaman Berbasis CNN',
      author: 'Siti Rahmawati & Tim',
      year: '2026',
      summary:
        'Studi komparatif arsitektur Convolutional Neural Network pada dataset citra daun dengan akurasi di atas 94%.',
    },
    {
      id: 'lib-8',
      type: 'Artikel ilmiah',
      category: 'Sistem Informasi',
      title: 'Zero Trust Architecture pada Jaringan Kampus',
      author: 'Ahmad Fauzi',
      year: '2025',
      summary:
        'Analisis penerapan segmentasi mikro dan autentikasi berlapis pada infrastruktur jaringan perguruan tinggi.',
    },
  ];

  // Data: Pengaduan (default laporan agar status "Diproses (sedang berjalan)" langsung terlihat)
  const defaultReports = [
    {
      id: 'LP-2026-001',
      category: 'Fasilitas kelas',
      location: 'Pasca A / Ruang 204',
      desc: 'Proyektor ruang kuliah redup sehingga materi sulit terbaca.',
      officer: 'Pak Andi (Teknisi)',
      stage: 3, // 1: Diterima, 2: Diverifikasi, 3: Diproses, 4: Selesai
    },
    {
      id: 'LP-2026-002',
      category: 'Jaringan & Wi-Fi',
      location: 'Perpustakaan Lt. 5',
      desc: 'Koneksi Wi-Fi sering terputus di area perpustakaan.',
      officer: 'Tim Jaringan UPT TIK',
      stage: 4,
    },
    {
      id: 'LP-2026-003',
      category: 'Fasilitas kelas',
      location: 'Pasca A/ Ruang 305',
      desc: 'AC nya mati.',
      officer: 'Pak Budi (Teknisi)',
      stage: 2,
    },
  ];

  // Data: Pengumuman
  const defaultAnnouncements = [
    {
      id: 'ann-1',
      category: 'Ujian',
      badgeLabel: 'Ujian',
      badgeClass: 'ann-cat-ujian',
      title: 'Jadwal & Pembagian Ruang Ujian Akhir Semester (UAS)',
      date: '07 - 18 Desember 2026 • 08.00 WIB',
      read: false,
    },
    {
      id: 'ann-2',
      category: 'Jadwal kuliah',
      badgeLabel: 'Jadwal kuliah',
      badgeClass: 'ann-cat-jadwal',
      title: 'Perubahan Ruang Kuliah Pengganti Minggu Tenang',
      date: '03 Desember 2026 • 09.30 WIB',
      read: true,
    },
    {
      id: 'ann-3',
      category: 'Kegiatan',
      badgeLabel: 'Kegiatan kampus',
      badgeClass: 'ann-cat-kegiatan',
      title: 'Seminar Nasional Teknologi Informasi & Keamanan Siber',
      date: '19 Desember 2026 • 13.00 WIB',
      read: true,
    },
    {
      id: 'ann-4',
      category: 'Tugas',
      badgeLabel: 'Tugas',
      badgeClass: 'ann-cat-tugas',
      title: 'Batas Akhir Unggah Laporan Proyek Akhir Semester',
      date: '05 Desember 2026 • 23.59 WIB',
      read: false,
    },
  ];

  const STORAGE_KEYS = {
    uasRead: 'portal_kampus_uas_read_v2',
    announcements: 'portal_kampus_ann_list_v2',
    reports: 'portal_kampus_reports_v2',
    user: 'portal_kampus_user_v2',
  };

  let uasRead = loadState(STORAGE_KEYS.uasRead, false);
  let announcements = loadState(STORAGE_KEYS.announcements, defaultAnnouncements);
  let reports = loadState(STORAGE_KEYS.reports, defaultReports);
  let currentUser = loadState(STORAGE_KEYS.user, null);
  let activeAnnCategory = 'Semua';
  let activeReportId = reports[0]?.id || 'LP-2026-001';

  function loadState(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
    } catch {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function saveState(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage errors
    }
  }

  // DOM Elements
  const viewSections = document.querySelectorAll('.view-section');
  const navLinks = document.querySelectorAll('.nav-link');
  const navContainer = document.getElementById('navLinks');
  const menuToggle = document.getElementById('menuToggle');

  const heroSearchForm = document.getElementById('heroSearchForm');
  const heroSearchInput = document.getElementById('heroSearchInput');
  const libSearchForm = document.getElementById('libSearchForm');
  const libSearchInput = document.getElementById('libSearchInput');
  const libTypeCheckboxes = document.querySelectorAll('.lib-type-cb');
  const libCatCheckboxes = document.querySelectorAll('.lib-cat-cb');
  const catalogGrid = document.getElementById('catalogGrid');

  const heroAlertCard = document.getElementById('heroAlertCard');
  const heroReadBadge = document.getElementById('heroReadBadge');
  const heroMarkReadBtn = document.getElementById('heroMarkReadBtn');
  const annBannerCard = document.getElementById('annBannerCard');
  const annBannerReadBadge = document.getElementById('annBannerReadBadge');
  const annBannerMarkReadBtn = document.getElementById('annBannerMarkReadBtn');

  const annFilterChips = document.getElementById('annFilterChips');
  const announcementList = document.getElementById('announcementList');

  const complaintForm = document.getElementById('complaintForm');
  const trackForm = document.getElementById('trackForm');
  const trackInput = document.getElementById('trackInput');
  const complaintTimeline = document.getElementById('complaintTimeline');
  const quickReportPills = document.getElementById('quickReportPills');

  const openLoginBtn = document.getElementById('openLoginBtn');
  const closeLoginBtn = document.getElementById('closeLoginBtn');
  const loginModal = document.getElementById('loginModal');
  const loginForm = document.getElementById('loginForm');
  const userPill = document.getElementById('userPill');
  const userAvatar = document.getElementById('userAvatar');
  const userName = document.getElementById('userName');
  const logoutBtn = document.getElementById('logoutBtn');

  const bookModal = document.getElementById('bookModal');
  const closeBookBtn = document.getElementById('closeBookBtn');
  const bookModalCategory = document.getElementById('bookModalCategory');
  const bookModalTitle = document.getElementById('bookModalTitle');
  const bookModalAuthor = document.getElementById('bookModalAuthor');
  const bookModalSummary = document.getElementById('bookModalSummary');
  const readBookActionBtn = document.getElementById('readBookActionBtn');

  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.add('hidden');
    }, 2800);
  }

  // Navigation
  function switchView(viewName) {
    viewSections.forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.view === viewName);
    });
    navContainer.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('[data-view]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      switchView(el.dataset.view);
    });
  });

  menuToggle.addEventListener('click', () => {
    const isOpen = navContainer.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Hero Search -> Perpustakaan Digital
  heroSearchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = heroSearchInput.value.trim();
    libSearchInput.value = query;
    if (query) {
      libTypeCheckboxes.forEach((cb) => {
        cb.checked = true;
      });
    }
    renderCatalog();
    switchView('perpustakaan');
  });

  // Perpustakaan Digital
  libSearchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    renderCatalog();
  });

  libSearchInput.addEventListener('input', renderCatalog);
  libTypeCheckboxes.forEach((cb) => cb.addEventListener('change', renderCatalog));
  libCatCheckboxes.forEach((cb) => cb.addEventListener('change', renderCatalog));

  function renderCatalog() {
    const q = libSearchInput.value.trim().toLowerCase();
    const selectedTypes = Array.from(libTypeCheckboxes)
      .filter((cb) => cb.checked)
      .map((cb) => cb.value);
    const selectedCats = Array.from(libCatCheckboxes)
      .filter((cb) => cb.checked)
      .map((cb) => cb.value);

    const filtered = libraryItems.filter((item) => {
      const matchType = selectedTypes.length === 0 || selectedTypes.includes(item.type);
      const matchCat = selectedCats.length === 0 || selectedCats.includes(item.category);
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q);
      return matchType && matchCat && matchQuery;
    });

    if (filtered.length === 0) {
      catalogGrid.innerHTML =
        '<div class="empty-state" style="grid-column: 1 / -1;">Tidak ada koleksi yang sesuai dengan filter atau pencarian Anda.</div>';
      return;
    }

    catalogGrid.innerHTML = filtered
      .map(
        (item) => `
      <article class="catalog-card">
        <div class="catalog-cover" aria-hidden="true"></div>
        <span class="catalog-badge">${item.type}</span>
        <h3 class="catalog-title">${item.title}</h3>
        <p class="catalog-author">${item.author}</p>
        <button type="button" class="btn btn-primary btn-full open-book-btn" data-id="${item.id}">
          Baca online
        </button>
      </article>
    `
      )
      .join('');
  }

  catalogGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.open-book-btn');
    if (!btn) return;
    const item = libraryItems.find((x) => x.id === btn.dataset.id);
    if (!item) return;
    bookModalCategory.textContent = item.type;
    bookModalTitle.textContent = item.title;
    bookModalAuthor.textContent = `${item.author} • ${item.category} (${item.year})`;
    bookModalSummary.textContent = item.summary;
    bookModal.classList.remove('hidden');
  });

  closeBookBtn.addEventListener('click', () => bookModal.classList.add('hidden'));
  bookModal.addEventListener('click', (e) => {
    if (e.target === bookModal) bookModal.classList.add('hidden');
  });
  readBookActionBtn.addEventListener('click', () => {
    bookModal.classList.add('hidden');
    showToast(`Membuka pembaca online: ${bookModalTitle.textContent}`);
  });

  // Layanan Pengaduan Fasilitas (Buat Laporan + Lacak Status)
  function renderTimeline(report) {
    if (!report) {
      complaintTimeline.innerHTML =
        '<div class="empty-state">Nomor laporan tidak ditemukan. Periksa kembali nomor Anda.</div>';
      return;
    }

    const steps = [
      {
        stage: 1,
        title: 'Diterima',
        desc: `Laporan ${report.id} dibuat dan nomor dikirim`,
      },
      {
        stage: 2,
        title: 'Diverifikasi',
        desc: `Admin menetapkan ${report.officer || 'petugas'}`,
      },
      {
        stage: 3,
        title: report.stage === 3 ? 'Diproses (sedang berjalan)' : 'Diproses',
        desc: 'Petugas menangani laporan',
      },
      {
        stage: 4,
        title: 'Selesai',
        desc: report.stage >= 4 ? 'Penanganan fasilitas telah selesai' : '',
      },
    ];

    complaintTimeline.innerHTML = steps
      .map((s) => {
        let dotClass = 'pending';
        let stepClass = 'is-pending';
        if (report.stage > s.stage || (s.stage === 4 && report.stage === 4)) {
          dotClass = 'done';
          stepClass = '';
        } else if (report.stage === s.stage) {
          dotClass = 'active';
          stepClass = '';
        }

        return `
        <div class="timeline-step ${stepClass}">
          <span class="timeline-dot ${dotClass}" aria-hidden="true"></span>
          <div>
            <div class="timeline-step-title">${s.title}</div>
            ${s.desc ? `<div class="timeline-step-desc">${s.desc}</div>` : ''}
          </div>
        </div>
      `;
      })
      .join('');
  }

  function renderQuickReportPills() {
    quickReportPills.innerHTML = reports
      .slice(0, 5)
      .map(
        (r) => `
      <button
        type="button"
        class="quick-pill ${r.id === activeReportId ? 'active' : ''}"
        data-report-id="${r.id}"
      >
        ${r.id}
      </button>
    `
      )
      .join('');
  }

  function selectReport(reportId) {
    activeReportId = reportId;
    trackInput.value = reportId;
    const found = reports.find((r) => r.id.toLowerCase() === reportId.toLowerCase());
    renderTimeline(found);
    renderQuickReportPills();
  }

  quickReportPills.addEventListener('click', (e) => {
    const pill = e.target.closest('.quick-pill');
    if (!pill) return;
    selectReport(pill.dataset.reportId);
  });

  trackForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = trackInput.value.trim();
    if (!id) return;
    selectReport(id);
  });

  complaintForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const category = document.getElementById('complaintCategory').value;
    const location = document.getElementById('complaintLocation').value.trim();
    const desc = document.getElementById('complaintDesc').value.trim();
    if (!location || !desc) return;

    const nextNum = String(reports.length + 1).padStart(3, '0');
    const newId = `LP-2026-${nextNum}`;
    const newReport = {
      id: newId,
      category,
      location,
      desc,
      officer: 'Petugas Sarpras',
      stage: 1,
    };

    reports.unshift(newReport);
    saveState(STORAGE_KEYS.reports, reports);
    complaintForm.reset();
    selectReport(newId);
    showToast(`Laporan berhasil dikirim dengan nomor ${newId}`);
  });

  // Pengumuman & Banner Sync
  function syncUasBanner() {
    [
      { card: heroAlertCard, badge: heroReadBadge, btn: heroMarkReadBtn },
      { card: annBannerCard, badge: annBannerReadBadge, btn: annBannerMarkReadBtn },
    ].forEach(({ card, badge, btn }) => {
      card.classList.toggle('is-read', uasRead);
      badge.classList.toggle('hidden', !uasRead);
      btn.classList.toggle('is-read', uasRead);
      btn.textContent = uasRead ? 'Sudah dibaca' : 'Tandai sudah dibaca';
    });
  }

  function toggleUasRead() {
    uasRead = !uasRead;
    saveState(STORAGE_KEYS.uasRead, uasRead);
    syncUasBanner();
    showToast(uasRead ? 'Pengumuman UAS ditandai sudah dibaca.' : 'Status baca pengumuman UAS direset.');
  }

  heroMarkReadBtn.addEventListener('click', toggleUasRead);
  annBannerMarkReadBtn.addEventListener('click', toggleUasRead);

  annFilterChips.addEventListener('click', (e) => {
    const pill = e.target.closest('.ann-pill');
    if (!pill) return;
    activeAnnCategory = pill.dataset.category;
    annFilterChips.querySelectorAll('.ann-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.category === activeAnnCategory);
    });
    renderAnnouncements();
  });

  function renderAnnouncements() {
    const filtered = announcements.filter(
      (ann) => activeAnnCategory === 'Semua' || ann.category === activeAnnCategory
    );

    if (filtered.length === 0) {
      announcementList.innerHTML =
        '<div class="empty-state">Tidak ada pengumuman pada kategori ini.</div>';
      return;
    }

    announcementList.innerHTML = filtered
      .map(
        (ann) => `
      <article class="announcement-item">
        <div class="announcement-left">
          <span class="ann-cat-badge ${ann.badgeClass}">${ann.badgeLabel}</span>
          <h4 class="announcement-title">${ann.title}</h4>
          <p class="announcement-meta">${ann.date}</p>
        </div>
        <button
          type="button"
          class="ann-status-btn ${ann.read ? '' : 'unread'}"
          data-id="${ann.id}"
          title="Klik untuk ubah status baca"
        >
          ${ann.read ? 'Sudah dibaca' : 'Belum dibaca'}
        </button>
      </article>
    `
      )
      .join('');
  }

  announcementList.addEventListener('click', (e) => {
    const btn = e.target.closest('.ann-status-btn');
    if (!btn) return;
    const id = btn.dataset.id;
    announcements = announcements.map((ann) =>
      ann.id === id ? { ...ann, read: !ann.read } : ann
    );
    saveState(STORAGE_KEYS.announcements, announcements);
    renderAnnouncements();
  });

  // Auth Modal (Masuk)
  function renderAuth() {
    if (currentUser) {
      openLoginBtn.classList.add('hidden');
      userPill.classList.remove('hidden');
      userName.textContent = currentUser.name;
      userAvatar.textContent = currentUser.name.charAt(0).toUpperCase();
    } else {
      openLoginBtn.classList.remove('hidden');
      userPill.classList.add('hidden');
    }
  }

  openLoginBtn.addEventListener('click', () => {
    loginModal.classList.remove('hidden');
    document.getElementById('loginIdentifier').focus();
  });

  closeLoginBtn.addEventListener('click', () => loginModal.classList.add('hidden'));
  loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) loginModal.classList.add('hidden');
  });

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const identifier = document.getElementById('loginIdentifier').value.trim();
    if (!identifier) return;
    const displayName = identifier.includes('@') ? identifier.split('@')[0] : identifier;
    currentUser = { name: displayName };
    saveState(STORAGE_KEYS.user, currentUser);
    renderAuth();
    loginForm.reset();
    loginModal.classList.add('hidden');
    showToast(`Selamat datang, ${displayName}!`);
  });

  logoutBtn.addEventListener('click', () => {
    currentUser = null;
    saveState(STORAGE_KEYS.user, null);
    renderAuth();
    showToast('Anda telah keluar dari portal.');
  });

  // Initial Render
  syncUasBanner();
  renderCatalog();
  selectReport(activeReportId);
  renderAnnouncements();
  renderAuth();
});
