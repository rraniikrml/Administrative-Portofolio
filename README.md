# Portfolio Website - Administrative & Data Management

Website portofolio profesional dan interaktif untuk menampilkan kemampuan di bidang
Administration, Data Management, dan Microsoft Excel. Cocok digunakan untuk melamar
posisi seperti Administrative Staff, Admin Online, Data Entry, dan Front Office.

Dibangun hanya dengan HTML5, CSS3, dan Vanilla JavaScript, tanpa backend dan tanpa
database, sehingga kompatibel penuh dengan GitHub Pages dan dapat dibuka langsung
melalui `index.html`.

## Struktur Folder

```
portofolio/
├── index.html                  # Halaman utama website
├── README.md                   # Dokumen ini
└── assets/
    ├── css/
    │   └── style.css           # Seluruh styling website
    ├── js/
    │   └── script.js           # Data skills & proyek + semua interaksi
    ├── images/                 # Screenshot proyek (placeholder SVG sudah tersedia)
    │   ├── project-01.svg
    │   ├── project-02.svg
    │   ├── project-03.svg
    │   ├── project-04.svg
    │   └── project-05.svg
    ├── documents/
    │   └── cv-placeholder.txt # Placeholder untuk tombol Download CV
    └── projects/
        ├── project-01-placeholder.txt
        ├── project-02-placeholder.txt
        ├── project-03-placeholder.txt
        ├── project-04-placeholder.txt
        └── project-05-placeholder.txt
```

## Fitur

- Navbar dengan smooth scrolling dan menu responsive untuk smartphone.
- Section Home, About Me, Skills, Project Portfolio, dan Contact.
- Skill cards tanpa persentase kemampuan yang tidak terukur.
- Setiap proyek ditampilkan sebagai satu baris showcase horizontal: screenshot
  besar di kolom kiri (50%), judul, kategori, tools, deskripsi, dan tombol
  "Lihat Detail Project" di kolom kanan (50%). Pada layar ponsel, gambar
  berpindah ke atas dan tombol memenuhi lebar container.
- Project showcase untuk 6 proyek: Visitor & Appointment Management,
  Appointment Tracker & Summary, Administrative Data & Transaction Processing,
  Operational Data Analysis & Dashboard, FMCG Sales Performance Analysis
  (Power BI), dan Gym Membership & Attendance Management.
- Modal detail proyek berisi Overview, Objectives, Screenshot/Dashboard Preview,
  Analysis & Findings dan Business Insights (untuk proyek analisis), Tools & Skills,
  Workflow, Key Features, serta tombol unduh file dan link online (Google Sheets).
- Tombol "Download Complete Project" pada Project 05 mengunduh file
  assets/projects/FMCG-Sales-Analysis-Complete.zip yang berisi file PBIX,
  dataset Excel, dan dokumentasi analisis PDF.
- Image preview (lightbox) untuk memperbesar screenshot proyek.
- Tombol Download CV dan Download Project File.
- Animasi ringan saat halaman di-scroll dan tombol kembali ke atas.
- Desain corporate navy blue, putih, dan light gray, responsive di desktop, tablet,
  dan smartphone.

## Cara Mengganti Placeholder

Website sengaja tidak memuat data fiktif. Semua bagian berikut harus diganti dengan
data asli Anda sebelum dipublikasikan.

### 1. Identitas (index.html)

Data identitas sudah terisi pada `index.html`:

- Nama: navbar (logo "RANI"), hero, dan footer memakai nama lengkap Anda.
- Email: kotak Email pada section Contact membuka halaman tulis email Gmail
  yang ditujukan ke alamat Anda (link pada atribut `href` kotak tersebut).
- LinkedIn: kotak LinkedIn mengarah ke `https://www.linkedin.com/in/rani-karmelia-50a64b32a`.
- GitHub: kotak GitHub mengarah ke `https://github.com/rraniikrml`.

Jika suatu saat Anda ingin mengganti email atau profil tersebut, cukup ubah
atribut `href` pada ketiga elemen `<a class="contact__card">` di section Contact.

### 2. Foto dan deskripsi diri (index.html)

Cerita profil pada section About Me dapat diedit langsung di `index.html`.

### 3. Skill (assets/js/script.js)

Tambah, ubah, atau hapus skill pada array `SKILLS` di bagian atas `script.js`.
Setiap skill terdiri dari `icon` (teks singkat), `name`, dan `desc`.

### 4. Proyek (assets/js/script.js)

Semua data proyek berada pada array `PROJECTS`. Untuk setiap proyek Anda bisa mengubah
judul, deskripsi, tujuan, tools, langkah kerja, fitur, screenshot,
dan file unduhan. Untuk Project 01 terdapat juga `previewUrl`, yaitu link
Google Sheets untuk melihat file proyek secara online; ganti nilainya dengan
link Google Sheets Anda dan pastikan izin berbaginya "Anyone with the link".
Proyek lain bisa diberi `previewUrl` juga jika diinginkan; jika kolom tersebut
dihapus, tombolnya otomatis disembunyikan.

### 5. Screenshot proyek (assets/images)

Ganti file placeholder `project-01.svg` sampai `project-05.svg` dengan gambar asli
proyek Anda (bisa `.png` atau `.jpg`). Jika nama filenya berubah, perbarui nilai
`screenshot` pada data proyek di `script.js`.

### 6. File CV dan file Excel proyek

- CV: letakkan file PDF di `assets/documents/`, lalu perbarui `href` pada tombol
  Download CV di `index.html`.
- File Excel proyek: letakkan file `.xlsx` di `assets/projects/`, lalu perbarui nilai
  `file` pada proyek terkait di `script.js`.

Setelah file asli dipasang, file placeholder `.txt` dan `.svg` boleh dihapus.

## Menjalankan Secara Lokal

Cukup buka `index.html` dua kali klik pada browser. Website tidak membutuhkan server,
instalasi paket, maupun API berbayar.

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub (bisa public).
2. Unggah seluruh isi folder proyek ini ke repository tersebut.
   - Lewat website GitHub: gunakan tombol Add file > Upload files.
   - Lewat Git:
     ```
     git init
     git add .
     git commit -m "Portfolio website"
     git branch -M main
     git remote add origin https://github.com/username-anda/nama-repo.git
     git push -u origin main
     ```
3. Buka tab Settings > Pages pada repository.
4. Pada bagian Build and deployment, pilih Source: Deploy from a branch.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik Save.
6. Tunggu beberapa menit, website akan tersedia di:
   `https://username-anda.github.io/nama-repo/`

Semua path pada website bersifat relative, sehingga tampilan tetap benar meskipun
website di-host di bawah subpath repository.

## Teknologi

- HTML5
- CSS3 (grid, flexbox, animasi transisi, media queries)
- Vanilla JavaScript (ES5-compatible, tanpa framework)
- Google Fonts (opsional; website tetap berfungsi tanpa internet)
