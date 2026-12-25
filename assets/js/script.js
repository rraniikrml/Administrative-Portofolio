/* ============================================================
   SCRIPT UTAMA - Portofolio Administrative & Data Management
   ------------------------------------------------------------
   Isi file ini:
   1. Data SKILLS  : daftar skill yang muncul pada section Skills
   2. Data PROJECTS: detail lengkap proyek (untuk showcase & modal)
   3. Render skills dan project showcase ke halaman
   4. Navbar: menu mobile & link aktif saat scroll
   5. Modal detail proyek (buka/tutup)
   6. Lightbox image preview untuk screenshot
   7. Tombol back to top
   8. Animasi ringan saat scroll (IntersectionObserver)

   CATATAN PENTING UNTUK PEMULA:
   - Untuk mengganti isi proyek, cukup ubah array PROJECTS di bawah.
   - Untuk mengganti gambar proyek, letakkan file gambar Anda di folder
     assets/images lalu ubah nilai "screenshot".
   - Untuk mengganti file unduhan, letakkan file Anda di folder
     assets/projects lalu ubah nilai "file".
============================================================ */

/* ------------------------------------------------------------
   1. DATA SKILLS
------------------------------------------------------------ */
const SKILLS = [
  { icon: "XL",  name: "Microsoft Excel",       desc: "Pengolahan data & spreadsheet" },
  { icon: "WD",  name: "Microsoft Word",        desc: "Penyusunan dokumen & surat" },
  { icon: "DE",  name: "Data Entry",            desc: "Input data secara akurat" },
  { icon: "DM",  name: "Data Management",        desc: "Pengorganisasian data" },
  { icon: "PT",  name: "Pivot Table",           desc: "Ringkasan & analisis data" },
  { icon: "DV",  name: "Data Visualization",    desc: "Grafik & penyajian informasi" }
];

/* ------------------------------------------------------------
   2. DATA PROJECTS
   Setiap proyek dirender sebagai SATU BARIS SHOWCASE HORIZONTAL:
   screenshot di kiri, judul/deskripsi/tombol di kanan.

   Keterangan kolom:
   - tag            : label tampil di showcase (mis. "Project 01")
   - category       : kategori proyek (tampil di atas judul)
   - description     : deskripsi singkat proyek (tampil di showcase)
   - screenshot      : path gambar (folder assets/images)
   - file            : path file unduhan (folder assets/projects);
                        opsional, jika kosong tombol download disembunyikan
   - previewUrl     : link online (mis. Google Sheets); opsional
   - previewLabel   : teks tombol link online; opsional
   - downloadLabel  : teks tombol download; default "Download Project File"
   - analysis, insights, skillsText : bagian tambahan modal (opsional;
                        khususnya untuk proyek analisis seperti Project 05)
------------------------------------------------------------ */
const PROJECTS = [
  {
    tag: "Project 01",
    title: "Visitor & Appointment Management",
    category: "Administration",
    tool: "Google Sheets",
    description:
      "Pencatatan data pengunjung dan pengelolaan jadwal appointment untuk mendukung aktivitas operasional administrasi.",
    overview:
      "Sistem pencatatan data pengunjung dan pengelolaan jadwal appointment yang disusun untuk mendukung aktivitas operasional administrasi sehari-hari.",
    objectives: [
      "Menyusun catatan data pengunjung yang rapi dan mudah dicari",
      "Mengelola jadwal appointment secara terstruktur",
      "Memantau status setiap appointment secara sederhana"
    ],
    tools: ["Google Sheets"],
    workflow: [
      "Menyusun struktur tabel pencatatan pengunjung",
      "Membuat sheet jadwal appointment",
      "Menambahkan kolom status dan pengaturan tampilan data"
    ],
    detailFeatures: [
      "Visitor Records",
      "Appointment Schedule",
      "Status Tracking"
    ],
    previewUrl: "https://docs.google.com/spreadsheets/d/1elP24Xl5l_5EkbDAOVaHiRZ-vUOpNnSFwwq5IQQ6gfc/edit?usp=sharing",
    previewLabel: "View Google Sheets",
    screenshot: "assets/images/Picture2.jpg",
    file: "assets/documents/Visitor and Appointment.xlsx"
  },

  {
    tag: "Project 02",
    title: "Administrative Data & Transaction Processing",
    category: "Data Management",
    tool: "Microsoft Excel",
    description:
      "Pengolahan data administrasi dan transaksi menggunakan formula Excel serta Pivot Table.",
    overview:
      "Pengolahan data administrasi dan transaksi yang menggabungkan penggunaan formula Excel dan Pivot Table untuk mengelompokkan serta merangkum data.",
    objectives: [
      "Mencatat data transaksi secara konsisten",
      "Mengategorikan data administrasi agar mudah dianalisis",
      "Menggunakan Pivot Table untuk merangkum transaksi"
    ],
    tools: ["Microsoft Excel", "Pivot Table", "Excel Formula"],
    workflow: [
      "Menyusun tabel pencatatan transaksi",
      "Menambahkan kolom kategori dan validasi data sederhana",
      "Membuat Pivot Table untuk ringkasan data"
    ],
    detailFeatures: [
      "Transaction Records",
      "Data Categorization",
      "Pivot Table"
    ],
    screenshot: "assets/images/Picture3.jpg",
    file: "assets/documents/Administrasi dan Transaksi.xlsx"
  },
  {
    tag: "Project 03",
    title: "Operational Data Analysis & Dashboard",
    category: "Data Analysis",
    tool: "Microsoft Excel",
    description:
      "Analisis data operasional dan visualisasi informasi melalui dashboard.",
    overview:
      "Analisis data operasional yang disajikan dalam bentuk dashboard Excel, mencakup visualisasi grafik dan ringkasan informasi operasional.",
    objectives: [
      "Menganalisis data operasional secara sederhana",
      "Menyusun ringkasan informasi operasional",
      "Menampilkan hasil analisis melalui chart pada dashboard"
    ],
    tools: ["Microsoft Excel", "Excel Charts", "Pivot Table"],
    workflow: [
      "Menata data operasional pada sheet sumber",
      "Mengolah data menjadi ringkasan analisis",
      "Menyusun dashboard dengan chart dan komponen ringkasan"
    ],
    detailFeatures: [
      "Data Analysis",
      "Charts",
      "Operational Summary"
    ],
    screenshot: "assets/images/Picture1.jpg",
    // GANTI: ganti dengan file dashboard operasional tersendiri bila sudah ada
    file: "assets/documents/Administrasi dan Transaksi.xlsx"
  },
  {
    tag: "Project 04",
    title: "FMCG Sales Performance Analysis",
    category: "Business Intelligence",
    tool: "Microsoft Power BI",
    description:
      "Dashboard Power BI interaktif yang dirancang untuk menganalisis kinerja penjualan, distribusi pendapatan, kontribusi produk, kinerja cabang, dan tren penjualan sebagai dukungan pengambilan keputusan bisnis berbasis data.",
    overview:
      "Dashboard Power BI interaktif yang dirancang untuk menganalisis kinerja penjualan, distribusi pendapatan, kontribusi produk, kinerja cabang, dan tren penjualan sebagai dukungan pengambilan keputusan bisnis berbasis data.",
    objectives: [
      "Menganalisis kinerja penjualan keseluruhan antar periode",
      "Memvisualisasikan distribusi pendapatan dan kontribusi produk",
      "Membandingkan kinerja cabang secara berdampingan",
      "Mengidentifikasi tren penjualan sebagai dukungan keputusan bisnis"
    ],
    tools: ["Microsoft Power BI", "Microsoft Excel"],
    workflow: [
      "Menyiapkan dan membersihkan dataset di Microsoft Excel",
      "Memodelkan data dan menyusun ukuran (measures) di Power BI",
      "Merancang visual serta filter dashboard yang interaktif",
      "Meninjau temuan dan mendokumentasikan hasil analisis"
    ],
    detailFeatures: [
      "Dashboard Kinerja Penjualan",
      "Visual Distribusi Pendapatan",
      "Analisis Kontribusi Produk",
      "Perbandingan Kinerja Cabang",
      "Pemantauan Tren Penjualan"
    ],
    // Bagian tambahan khusus proyek analisis (tampil di modal)
    analysis: [
      // GANTI: isi dengan temuan analisis aktual dari dashboard Anda
      "Kinerja penjualan dirangkum pada periode terpilih menggunakan visual interaktif",
      "Distribusi pendapatan dan kontribusi produk dijabarkan per kategori",
      "Membandingkan kinerja cabang untuk mengidentifikasi keunggulan relatif",
      "Tren penjualan dipantau untuk mengidentifikasi pola dari waktu ke waktu"
    ],
    insights: [
      // GANTI: isi dengan insight bisnis aktual dari analisis Anda
      "Dashboard mempercepat peninjauan hasil penjualan berbasis data",
      "Filter memungkinkan eksplorasi berdasarkan produk, cabang, dan periode"
    ],
    skillsText: [
      "Data Cleaning",
      "Data Modelling",
      "Pelaporan Interaktif"
    ],
    // GANTI: ganti dengan screenshot dashboard Power BI asli Anda
    screenshot: "assets/images/PBI.jpg",
    // Label khusus tampilan modal Project 05
    screenshotLabel: "Dashboard Preview",
    toolsLabel: "Tools & Skills",
    downloadLabel: "Download Complete Project",
    file: "assets/projects/FMCG-Sales-Analysis-Complete.zip"
  },
  {
    tag: "Project 05",
    title: "Gym Membership & Attendance Management",
    category: "Administration",
    tool: "Microsoft Excel",
    description:
      "Pengelolaan data member gym, pembayaran, dan kunjungan untuk mendukung administrasi operasional.",
    overview:
      "Pengelolaan administrasi gym yang mencakup database member, pencatatan pembayaran, dan rekap kunjungan (attendance) dalam Microsoft Excel.",
    objectives: [
      "Menyusun database member yang tertata",
      "Mencatat dan melacak pembayaran member",
      "Merekap kehadiran member secara berkala"
    ],
    tools: ["Microsoft Excel", "Excel Formula"],
    workflow: [
      "Membuat struktur database member",
      "Menambahkan sheet pencatatan pembayaran",
      "Menyusun rekap kunjungan"
    ],
    detailFeatures: [
      "Member Database",
      "Payment Tracking",
      "Attendance Records"
    ],
    screenshot: "assets/images/Picture4.jpg",
    file: "assets/documents/Gym Membership Management.xlsx"
  }
];

/* ------------------------------------------------------------
   3. RENDER SKILL CARDS & PROJECT SHOWCASE
   Bagian ini mengisi section Skills dan Projects secara otomatis
   berdasarkan data SKILLS dan PROJECTS di atas.
------------------------------------------------------------ */
const skillsGrid = document.getElementById("skillsGrid");
const projectsGrid = document.getElementById("projectsGrid");

// Buat satu skill card lalu masukkan ke grid
SKILLS.forEach(function (skill) {
  const card = document.createElement("article");
  card.className = "skill-card reveal";
  card.innerHTML =
    '<span class="skill-card__icon">' + skill.icon + "</span>" +
    "<div>" +
    '<h3 class="skill-card__name">' + skill.name + "</h3>" +
    '<p class="skill-card__desc">' + skill.desc + "</p>" +
    "</div>";
  skillsGrid.appendChild(card);
});

// Buat SATU BARIS SHOWCASE per proyek:
// kolom kiri screenshot besar, kolom kanan judul, meta, deskripsi, tombol.
PROJECTS.forEach(function (project, index) {
  const row = document.createElement("article");
  row.className = "showcase reveal";

  row.innerHTML =
    '<div class="showcase__media">' +
    '<img src="' + project.screenshot + '" alt="Screenshot ' +
    project.title + '" loading="lazy" />' +
    "</div>" +
    '<div class="showcase__body">' +
    '<span class="showcase__tag">' + project.tag + "</span>" +
    '<h3 class="showcase__title">' + project.title + "</h3>" +
    '<p class="showcase__meta">' + project.category + " &bull; " +
    project.tool + "</p>" +
    '<p class="showcase__desc">' + project.description + "</p>" +
    '<button class="btn btn--primary btn--small" data-project-index="' + index +
    '">Lihat Detail Project</button>' +
    "</div>";

  projectsGrid.appendChild(row);
});

/* ------------------------------------------------------------
   4. NAVBAR
   a) Tombol hamburger untuk layar kecil
   b) Bayangan navbar saat halaman di-scroll
   c) Link menu aktif mengikuti section yang terlihat
------------------------------------------------------------ */
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav__link");

// a) Buka/tutup menu mobile
navToggle.addEventListener("click", function () {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggle.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

// Tutup menu mobile setelah salah satu link diklik
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navMenu.classList.remove("is-open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// c) Tandai link menu sesuai section yang sedang terlihat
const sections = document.querySelectorAll("section[id]");

function highlightNavOnScroll() {
  // b) Bayangan navbar muncul setelah halaman sedikit di-scroll
  navbar.classList.toggle("navbar--scrolled", window.scrollY > 10);

  // Tinggi navbar diukur langsung agar offset selalu akurat,
  // baik di desktop maupun saat menu mobile sedang terbuka.
  const navOffset = navbar.offsetHeight + 24;

  let currentId = "home";
  sections.forEach(function (section) {
    const top = section.offsetTop - navOffset;
    if (window.scrollY >= top) {
      currentId = section.id;
    }
  });

  // Kasus khusus section terakhir (Contact): halaman sering tidak bisa
  // di-scroll cukup jauh untuk melewati offsetTop-nya karena sisa konten
  // di bawahnya lebih pendek dari tinggi layar. Saat pengguna sudah
  // berada di dasar halaman, section terakhir dipaksa menjadi aktif.
  const bottomReached =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2;
  if (bottomReached && sections.length > 0) {
    currentId = sections[sections.length - 1].id;
  }

  navLinks.forEach(function (link) {
    link.classList.toggle(
      "nav__link--active",
      link.getAttribute("href") === "#" + currentId
    );
  });
}

/* ------------------------------------------------------------
   5. MODAL DETAIL PROYEK
   Buka modal saat tombol Lihat Detail Project diklik, lalu isi
   seluruh konten modal dari data PROJECTS.
------------------------------------------------------------ */
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalOverview = document.getElementById("modalOverview");
const modalObjectives = document.getElementById("modalObjectives");
const modalTools = document.getElementById("modalTools");
const modalSkills = document.getElementById("modalSkills");
const modalWorkflow = document.getElementById("modalWorkflow");
const modalFeatures = document.getElementById("modalFeatures");
const modalAnalysis = document.getElementById("modalAnalysis");
const modalInsights = document.getElementById("modalInsights");
const modalScreenshot = document.getElementById("modalScreenshot");
const modalScreenshotHeading = document.getElementById("modalScreenshotHeading");
const modalDownload = document.getElementById("modalDownload");
const modalPreview = document.getElementById("modalPreview");
const modalToolsHeading = document.getElementById("modalToolsHeading");
const blockAnalysis = document.getElementById("modalBlockAnalysis");
const blockInsights = document.getElementById("modalBlockInsights");

// Fungsi kecil pembuat daftar <li> untuk modal
function fillList(element, items) {
  element.innerHTML = "";
  items.forEach(function (item) {
    const li = document.createElement("li");
    li.textContent = item;
    element.appendChild(li);
  });
}

// Fungsi kecil pembuat deretan badge (dipakai untuk tools & skills)
function fillBadges(element, items) {
  element.innerHTML = "";
  items.forEach(function (item) {
    const span = document.createElement("span");
    span.className = "badge";
    span.textContent = item;
    element.appendChild(span);
  });
}

// Tampilkan/sembunyikan satu blok modal berdasarkan ketersediaan datanya
function toggleBlock(blockElement, hasData) {
  blockElement.style.display = hasData ? "" : "none";
}

// Delegasi event: tangkap klik tombol Lihat Detail Project
projectsGrid.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-project-index]");
  if (!button) return;

  const project = PROJECTS[Number(button.dataset.projectIndex)];

  // Isi seluruh bagian modal dengan data proyek terkait
  modalTag.textContent = project.tag;
  modalTitle.textContent = project.title;
  modalOverview.textContent = project.overview;

  fillList(modalObjectives, project.objectives);
  fillBadges(modalTools, project.tools);
  fillBadges(modalSkills, project.skillsText || []);
  fillList(modalWorkflow, project.workflow);
  fillList(modalFeatures, project.detailFeatures);
  fillList(modalAnalysis, project.analysis || []);
  fillList(modalInsights, project.insights || []);

  // Blok tambahan hanya tampil untuk proyek yang menyediakan datanya
  toggleBlock(blockAnalysis, Boolean(project.analysis));
  toggleBlock(blockInsights, Boolean(project.insights));

  modalScreenshot.src = project.screenshot;
  modalScreenshot.alt = "Screenshot " + project.title;

  // Judul blok gambar & blok tools bisa berbeda per proyek
  // (Project 05 memakai "Dashboard Preview" dan "Tools & Skills").
  modalScreenshotHeading.textContent = project.screenshotLabel || "Project Screenshot";
  modalToolsHeading.textContent = project.toolsLabel || "Tools Used";

  // Tombol download hanya tampil jika proyek memiliki file unduhan.
  if (project.file) {
    modalDownload.href = project.file;
    modalDownload.setAttribute(
      "download",
      project.file.split("/").pop() // nama file terakhir dari path
    );
    modalDownload.textContent = project.downloadLabel || "Download Project File";
    modalDownload.style.display = "";
  } else {
    modalDownload.style.display = "none";
  }

  // Tombol link online (mis. Google Sheets) hanya tampil bila ada previewUrl.
  if (project.previewUrl) {
    modalPreview.href = project.previewUrl;
    modalPreview.textContent = project.previewLabel || "View Project Online";
    modalPreview.style.display = "";
  } else {
    modalPreview.style.display = "none";
  }

  openModal();
});

function openModal() {
  modal.classList.add("is-open");
  document.body.style.overflow = "hidden"; // cegah scroll halaman di belakang modal
  modal.setAttribute("aria-hidden", "false");
  modalClose.focus();
}

function closeModal() {
  modal.classList.remove("is-open");
  document.body.style.overflow = "";
  modal.setAttribute("aria-hidden", "true");
}

// Tutup modal: tombol silang, klik area gelap, atau tombol Escape
modalClose.addEventListener("click", closeModal);
document
  .querySelector(".modal__overlay")
  .addEventListener("click", closeModal);
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeModal();
    closeLightbox();
  }
});

/* ------------------------------------------------------------
   6. LIGHTBOX (IMAGE PREVIEW SCREENSHOT)
   Klik screenshot pada modal akan menampilkan gambar ukuran besar.
------------------------------------------------------------ */
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

modalScreenshot.addEventListener("click", function () {
  lightboxImage.src = modalScreenshot.src;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
});

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
}

// Tutup lightbox ketika area di sekitar gambar diklik
lightbox.addEventListener("click", closeLightbox);

/* ------------------------------------------------------------
   7. TOMBOL BACK TO TOP
------------------------------------------------------------ */
const backToTop = document.getElementById("backToTop");

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ------------------------------------------------------------
   8. ANIMASI RINGAN SAAT SCROLL
   IntersectionObserver menambahkan class "is-visible" pada setiap
   elemen .reveal saat elemen tersebut mulai terlihat di layar.
------------------------------------------------------------ */
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // animasi cukup sekali saja
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach(function (element) {
    observer.observe(element);
  });
} else {
  // Fallback sederhana untuk browser lama: langsung tampilkan semua
  revealElements.forEach(function (element) {
    element.classList.add("is-visible");
  });
}

/* ------------------------------------------------------------
   Event scroll utama
   Menggunakan requestAnimationFrame agar scroll tetap halus.
------------------------------------------------------------ */
let ticking = false;
window.addEventListener("scroll", function () {
  if (!ticking) {
    window.requestAnimationFrame(function () {
      highlightNavOnScroll();
      // Tombol back-to-top tampil setelah scroll lebih dari 400px
      backToTop.classList.toggle("is-visible", window.scrollY > 400);
      ticking = false;
    });
    ticking = true;
  }
});

// Jalankan sekali saat halaman dimuat agar kondisi awal benar
highlightNavOnScroll();

// Isi tahun berjalan pada footer secara otomatis
document.getElementById("year").textContent = new Date().getFullYear();
