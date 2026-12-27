# 🌍 SI PERETAS — Sistem Informasi Pemetaan Surat Tanah Secara Elektronik

Aplikasi administrasi pertanahan modern yang jalan langsung di browser —
gratis, tanpa server, tanpa API key. Cocok di-hosting di **GitHub Pages**
sehingga bisa diakses semua orang lewat satu link.

## Fitur

- **Peta dunia** Leaflet + OpenStreetMap (gratis), poligon bidang tanah
  dengan popup info.
- **Bidang tanah berversi**: draft → disetujui, riwayat versi, pulihkan
  versi lama. Alas hak SHM/HGB/girik/SKT, luas, batas
  utara–selatan–timur–barat, lokasi desa–provinsi.
- **Penjual/pembeli/saksi/kuasa** lengkap identitas diri, validasi
  **NIK 16 digit**, NIK selalu tampil termasking.
- **Transaksi** penjual–pembeli: harga, nomor akta/AJB, notaris/PPAT,
  saksi, dan **cetak ringkasan transaksi**.
- **Arsip dokumen**: catat judul/jenis/lokasi simpan fisik + hash
  SHA-256 file scan (file tidak diunggah ke mana pun).
- **Impor KMZ/KML/GeoJSON** → poligon langsung tampil di peta dan
  tersimpan sebagai bidang draft. **Ekspor KMZ/KML/GeoJSON** untuk
  dibuka di Google Earth.
- **Audit log** semua perubahan + backup/pulihkan JSON.
- **Mode publik vs pengelola**: mode publik hanya menampilkan bidang
  yang sudah disetujui sebatas nama, lokasi, status, luas, jenis alas
  hak, dan poligon.
- **PWA offline-online**: bisa di-install di HP/laptop, tetap terbuka
  dan bisa input data tanpa sinyal, ada indikator Online/Offline dan
  status sinkron (lihat bagian PWA di bawah).

## ⚠️ Peringatan privasi

- **NIK/KTP, nomor telepon, alamat lengkap, harga, dan dokumen alas hak
  tidak pernah ditampilkan di mode publik**, termasuk di file ekspor
  publik.
- Data tersimpan di **localStorage browser masing-masing pengguna**,
  bukan di server. Artinya: data yang diinput pengelola **tidak**
  otomatis terlihat oleh pengunjung lain, dan hilang kalau data browser
  dibersihkan — rajin **Backup JSON** dari tab Riwayat.
- Jangan commit data pribadi (NIK, scan KTP/SHM) ke repo ini. Repo
  publik = semua orang bisa membaca isinya.
- Untuk pemakaian bersama multi-pengguna yang sesungguhnya, tahap
  berikutnya adalah backend + login/role (lihat roadmap).

## Cara pakai

1. Buka `index.html` di browser, atau buka link GitHub Pages-nya.
2. Mode **Pengelola**: input pihak (penjual/pembeli), input/impor bidang,
   setujui bidang, catat transaksi dan arsip.
3. Mode **Publik**: tampilan aman untuk dibagikan ke semua orang.

## 📴 PWA offline-online

Aplikasi ini adalah **PWA (Progressive Web App)**: satu website yang
bisa dipakai **online maupun offline** dan bisa di-install seperti
aplikasi biasa, tanpa toko aplikasi.

Cara kerjanya:

- **Service worker** (`sw.js`) menyimpan app shell (halaman, manifest,
  ikon, library Leaflet/JSZip) di perangkat, jadi aplikasi tetap
  terbuka walau tidak ada sinyal.
- **Data** tetap tersimpan di localStorage perangkat. Setiap perubahan
  (tambah/ubah/hapus/setujui/impor/pulihkan) juga dicatat ke **outbox**
  antrean perubahan dengan UUID, dan header menampilkan indikator
  **Online/Offline** + jumlah perubahan yang menunggu sinkron.
- Begitu kembali **online**, antrean ditandai **tersinkron lokal**.
  ⚠️ Jujur: **belum ada backend**, jadi itu bukan sinkron ke server dan
  data belum berpindah antar-perangkat. Sinkron server yang
  sesungguhnya butuh backend + login/role pada tahap berikutnya
  (lihat roadmap). Untuk pindah perangkat saat ini, pakai
  **Backup/Pulihkan JSON** di tab Riwayat.
- **Tile peta OpenStreetMap** yang pernah dibuka disimpan
  (stale-while-revalidate, maksimal 300 tile), jadi area yang sudah
  pernah dilihat tetap tampil offline. Area peta yang **belum pernah
  dibuka tetap butuh internet** — sebelum turun ke lapangan, buka dan
  geser/zoom peta di area bidang tanahnya selagi online.

### Install di HP / laptop

Syarat: aplikasi dibuka lewat **HTTPS** (link GitHub Pages sudah HTTPS)
atau `localhost`. Membuka file `index.html` langsung dari folder tidak
mengaktifkan mode offline/install.

- **Android (Chrome)**: buka link aplikasi → tombol **⬇ Install App**
  di header bila muncul, atau menu ⋮ → **Install aplikasi / Tambahkan
  ke layar utama**.
- **iPhone/iPad (Safari)**: buka link → tombol Bagikan →
  **Tambahkan ke Layar Utama**.
- **Laptop (Chrome/Edge)**: buka link → ikon install di ujung kanan
  address bar, atau tombol **⬇ Install App** di header.

Setelah ter-install, aplikasi muncul dengan ikon sendiri dan bisa
dibuka dari layar utama/desktop, termasuk saat offline.

## Aktifkan GitHub Pages

1. Di repo ini buka **Settings → Pages**.
2. **Build and deployment → Source: Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)**, lalu **Save**.
4. Tunggu ±1 menit, aplikasi live di
   `https://<username>.github.io/aplikasi-pertanahan/`.

## Roadmap

- **Tahap 2 (publik + GitHub)** — repo ini + GitHub Pages ✅; berikutnya
  login + role admin/petugas/publik dan backup terjadwal.
- **Tahap 3 (skala)** — PostgreSQL/PostGIS untuk query spasial
  (tumpang tindih bidang, tetangga batas), QGIS untuk edit geometri
  serius, versioning draft/approve penuh di server.
- **Versi EXE** — bungkus web app yang sama jadi aplikasi desktop
  Windows (Tauri/Electron) setelah versi web stabil.

## Teknologi

HTML/CSS/JavaScript murni, [Leaflet](https://leafletjs.com/) +
[OpenStreetMap](https://www.openstreetmap.org/), [JSZip](https://stuk.github.io/jszip/)
untuk KMZ, plus service worker + web app manifest untuk PWA
offline-online. Semua gratis dan open source.

## Lisensi

MIT — bebas dipakai, diubah, dan dibagikan.

## Tampilan & login pengelola

Tampilan mengikuti gaya dashboard modern: sidebar biru gradasi, font Poppins,
kartu statistik berwarna di Dashboard, grafik batang distribusi status bidang
dan jenis alas hak, tabel rapi, dan modal. Di HP, sidebar berubah jadi menu
bawah. Menu: Dashboard, Bidang Tanah, Penjual/Pembeli, Transaksi, Peta,
Arsip, Riwayat.

Ada layar login username/password seperti aplikasi administrasi pada umumnya:

- **Tanpa login (mode publik):** hanya melihat bidang yang sudah disetujui
  sebatas nama, lokasi, status, luas, jenis alas hak, dan poligon di peta.
  NIK, telepon, alamat, harga, nomor akta/alas hak, arsip, dan audit log
  tidak ditampilkan.
- **Login pengelola:** membuka CRUD lengkap dan data identitas.
- **Pertama kali:** aplikasi meminta membuat username & password pengelola.
  Password tidak disimpan apa adanya — yang disimpan hanya hash SHA-256
  dengan salt acak di `localStorage`. Ada tombol ganti password dan logout.

⚠️ **Penting:** ini login *lokal perangkat*, bukan keamanan server. Password
hanya mengunci tampilan di browser/perangkat ini; siapa pun yang memegang
perangkat bisa menghapus data browser, dan data tidak tersinkron antar
perangkat. Untuk keamanan dan multi-pengguna sesungguhnya perlu backend
dengan akun dan role (roadmap tahap berikutnya).

## Kecamatan Simpang Katis — 10 desa, surat & rekap

- **Desa & Luas Wilayah**: 10 desa (Simpang Katis, Katis, Terak, Teru,
  Pasir Garam, Beruas, Puput, Celuak, Pinang Sebatang, Sungkap) dengan
  luas wilayah data kecamatan (total 24.331 ha), penduduk, kepadatan,
  grafik, persen, koordinat titik desa, dan link Google Maps kantor desa.
- **Surat Penguasaan Fisik** dan **Surat Pelepasan Fisik**: penomoran
  otomatis mulai `500.17.2/0001/19.04.04/2027`, urut naik dengan counter
  sendiri per jenis (tidak dobel walau data dihapus). Alurnya: klik
  tombol **Auto** dulu untuk mengambil & mengunci nomor (tampil di kolom
  Nomor Surat dan tersimpan walau halaman ditutup/dimuat ulang), isi
  data, baru klik **Simpan**. Nomor terkunci yang batal bisa dilepas
  dengan tombol **Lepas** agar bisa di-Auto lagi; mengedit surat lama
  tidak mengubah nomornya. Input nama, NIK 16 digit, alamat, asal tanah
  manual, desa, luas, tanggal, GPS. Bisa ubah/hapus/cetak surat.
- **GPS + Google Maps online**: tombol Ambil Lokasi GPS mengisi
  koordinat, peta Google Maps embed (tanpa API key) dan tombol Buka di
  Google Maps. Google Maps butuh internet; poligon Leaflet/OSM tetap
  tersedia untuk area yang pernah dibuka saat offline.
- **Rekap otomatis**: gabungan kedua surat + bidang + transaksi,
  filter desa/jenis/tahun, total per desa/jenis, download CSV/Excel,
  cetak/PDF, selalu data terbaru. NIK termasking & alamat disembunyikan
  di mode publik, termasuk file download publik.
- **Logo SI PERETAS**: perisai + pin peta + poligon bidang + huruf SP,
  gradasi biru-hijau (`icon.svg`), dipakai di login, sidebar, favicon,
  dan ikon PWA. Tampilan HP responsif dengan menu bawah yang bisa
  digeser, tanpa teks terpotong.

## Update data desa, KMZ surat & gambar tampilan awal

- **Total luas Kecamatan Simpang Katis: 24.331 ha** (243,31 km²),
  total penduduk **27.238 jiwa**. Rincian per desa (luas ha / penduduk):
  Simpang Katis 1.027/2.863, Katis 519/1.496, Terak 1.962/5.453,
  Pasir Garam 1.070/2.861, Teru 6.839/2.772, Beruas 1.981/2.111,
  Puput 3.813/2.642, Celuak 2.488/3.125, Pinang Sebatang 1.135/1.579,
  Sungkap 3.497/2.336. Menu Desa menampilkan luas ha + km², penduduk,
  kepadatan jiwa/km², persen kecamatan, dan grafik.
  ⚠️ Koreksi data: daftar awal tertulis "Desa Celuak" dua kali; baris
  ke-10 dicatat sebagai **Desa Sungkap 3.497 ha, penduduk 2.336** agar
  jumlah 10 desa pas 24.331 ha. Ganti angka ini bila data resmi berbeda.
- **Titik kantor desa**: tiap desa diisi koordinat titik desa
  (perkiraan kantor desa, sumber Wikipedia/Wikidata) dengan label jujur
  tersebut, plus tombol Google Maps pencarian "Kantor Desa …" dan
  tombol titik desa. Koordinat kantor persis belum terverifikasi —
  perbarui bila sudah ada titik GPS kantor desa yang pasti.
- **SPPFBT & SPPPFBT upload KMZ**: form Surat Penguasaan Fisik
  (SPPFBT) dan Surat Pelepasan Fisik (SPPPFBT) punya kolom file titik
  koordinat `.kmz` (juga menerima `.kml`). Titik & poligon dibaca
  otomatis, tersimpan di data surat, latitude/longitude terisi dari
  titik pertama bila kosong, ada tombol **Lihat Peta** (embed Google
  Maps + daftar titik) dan **Buka di Google Maps**. Rekap dan file
  download CSV/Excel ikut memuat koordinat, nama file KMZ/KML, dan
  link Google Maps. Embed Google Maps menampilkan titik; garis
  poligon tersimpan di data dan daftar titiknya ditampilkan.
- **Gambar tampilan awal (hero)**: letakkan file bernama **`hero.svg`**
  di root repo untuk menjadi latar layar login dan banner Dashboard.
  Bila file belum ada, tampilan memakai fallback gradasi biru + logo.
  Mengganti gambar cukup menimpa `hero.svg` (disarankan landscape,
  lebar ±1600px, ukuran file kecil agar cepat dibuka).

## Poles tampilan & logo premium (27 Desember 2026)

- **Logo baru premium** (`icon.svg`): squircle gradasi navy–biru–cyan,
  perisai berbingkai emas, poligon bidang tanah berfaset hijau-teal
  dengan titik sudut, pin peta amber-oranye, monogram **SP**, garis
  kontur peta halus dan kilau — tetap terbaca di ukuran kecil
  (favicon/ikon HP), dipakai di login, sidebar, favicon, ikon PWA.
- **Login lebih elegan**: latar hero dengan overlay gradasi gelap +
  cahaya biru/teal, kartu kaca membulat besar dengan aksen garis
  emas–biru–teal, logo besar bercahaya, judul gradasi, dan chip fitur
  (Peta & KMZ · Surat Otomatis · Rekap · Offline).
- **Sidebar/header**: gradasi navy lebih dalam dengan cahaya dekoratif,
  logo + chip "KEC. SIMPANG KATIS", menu berikon kotak membulat,
  menu aktif beraksen oranye; header kaca blur dengan garis aksen
  emas–biru–teal di bawah judul.
- **Dashboard**: banner hero lebih tinggi dengan badge
  "PERTANAHAN DIGITAL · 10 DESA", kartu statistik gradasi segar
  (biru-cyan, hijau-teal, amber-oranye, rose) dengan ikon kaca dan
  efek angkat saat hover, grafik batang gradasi, tabel kepala biru
  muda huruf kapital, tombol/form membulat dengan bayangan lembut
  dan fokus oranye yang jelas.
- **Menu HP**: bilah bawah gradasi navy–biru–cyan, ikon kotak
  membulat, label kecil rapi, aman dari notch (`safe-area`), tanpa
  overflow/kepotong. Service worker naik ke **v5** agar tampilan baru
  langsung terambil (cache lama dibersihkan).


## Viewer KMZ/KML ala Google Earth (2026-12-27)

- Menu **Peta** sekarang viewer KMZ/KML penuh di basemap **satelit Esri
  World Imagery** (gratis, atribusi Esri/Maxar) + label tempat/jalan
  opsional + pilihan peta jalan OpenStreetMap + tombol **Google Maps
  Satelit**. Ada skala peta dan zoom otomatis ke extent KMZ.
- Upload `.kmz`/`.kml` membaca **semua isi**: Point (marker + label
  nama/nomor), LineString (garis, mis. batas merah), Polygon (bidang
  terisi warna), MultiGeometry, Folder/layer, dan Style warna/garis/isi
  dari KML. Klik fitur untuk nama/deskripsi/koordinat + link Google Maps.
- Panel layer: daftar folder & placemark bisa **dicari** dan
  **di-toggle** tampil/sembunyi per folder/per fitur; klik nama untuk zoom.
- **Tersimpan otomatis** di IndexedDB perangkat: tetap ada setelah
  reload/offline, KMZ terakhir otomatis dibuka lagi. Daftar **KMZ
  Tersimpan** bisa dibuka lagi, dihapus, dan diekspor ulang KMZ/KML.
- Kolom KMZ SPPFBT/SPPPFBT memakai viewer yang sama: pilih file →
  langsung terbaca, tersimpan otomatis, tombol **Preview peta satelit**;
  tombol **Lihat Peta** di daftar surat membuka viewer satelit yang sama.
- Batasan: penyimpanan IndexedDB per browser/perangkat (bukan server),
  tile satelit area yang belum pernah dibuka butuh internet, ikon gambar
  kustom di dalam KMZ ditampilkan sebagai marker ✕ berwarna sesuai style.

- Ikon menu 3D glassmorphic untuk semua menu (sidebar + menu bawah HP), dipotong dari gambar referensi pengguna tanpa label/judul, tersimpan sebagai `icons/*.svg`.
- Leaflet dibundel lokal (`leaflet.js`/`leaflet.css`, lisensi BSD di header file) dan baca/tulis KMZ native tanpa JSZip, jadi viewer tetap jalan walau CDN gagal.

## Satu peta full ala Google Earth (2026-12-27)

- Menu **Peta** kini **satu peta saja**, full lebar area konten
  (di HP full lebar layar, sidebar jadi menu bawah sampai lebar
  1024px), tinggi ±78vh desktop. Embed Google Maps kedua dihapus.
- Bar **cari titik/bidang** melayang di atas peta seperti Google
  Earth; toolbar ringkas (Upload KMZ, Label titik, Google Maps
  Satelit sebagai link keluar, Impor poligon, GPS) di bawahnya;
  daftar layer jadi panel melayang yang bisa dibuka/tutup.
- Upload KMZ → titik/garis/poligon tampil di satelit dan
  **tersimpan otomatis** di IndexedDB, terbuka lagi setelah reload.
- Jujur: ini peta satelit di dalam SI PERETAS ala Google Earth.
  Google Earth asli tidak bisa di-embed untuk upload KMZ tanpa API
  berbayar; file KMZ yang sama bisa diekspor lalu dibuka di
  aplikasi Google Earth. Service worker naik ke **v7**.
