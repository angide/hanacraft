# RUANG RUPA — Handcraft & Artwood

Website katalog toko online statis, siap digunakan di GitHub Pages. Tidak membutuhkan database, framework, atau build process.

## Isi folder
- `index.html` — halaman utama.
- `styles.css` — desain, warna, dan responsive layout.
- `app.js` — navigasi, filter kategori, halaman detail, dan WhatsApp.
- `products.js` — katalog produk yang paling sering Anda update.

## Cara memasang ke GitHub Pages
1. Buat repository baru di GitHub, misalnya `ruang-rupa`.
2. Upload semua file di folder ini (`index.html`, `styles.css`, `app.js`, `products.js`, `README.md`) ke root repository.
3. Buka **Settings → Pages**.
4. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses publish. Website akan tersedia di alamat `https://USERNAME.github.io/ruang-rupa/`.
   - Jika nama repository adalah `USERNAME.github.io`, alamatnya menjadi `https://USERNAME.github.io/`.

## Cara menambah / mengubah produk
Edit file `products.js`. Setiap produk memiliki struktur seperti ini:

```js
{
  id: "nama-produk-baru", // wajib unik, gunakan huruf kecil dan tanda minus
  name: "Nama Produk",
  category: "artwood", // artwood | home-decor | handcraft
  categoryLabel: "Artwood",
  price: "Rp 350.000",
  badge: "New", // boleh dikosongkan: ""
  image: "images/foto-produk.jpg", // foto utama untuk kartu produk
  images: ["images/foto-produk.jpg", "images/foto-produk-detail.jpg"],
  short: "Ringkasan singkat produk.",
  description: "Penjelasan lengkap produk.",
  specs: ["Material: Kayu", "Ukuran: 20 x 30 cm", "Finishing: Natural"]
}
```

### Tips foto produk
- Buat folder `images` di repository.
- Upload foto produk ke folder tersebut.
- Gunakan path relatif, misalnya `images/nama-produk.jpg`.
- Foto landscape atau portrait tetap ditampilkan proporsional; foto utama detail memakai `object-fit: contain` agar tidak terpotong.
- Rekomendasi: foto produk minimal 1200 px pada sisi terpanjang, format JPG/WebP, ukuran file dikompres agar website cepat dibuka.

## Pengaturan WhatsApp
Nomor tujuan saat ini sudah diatur ke `081334748004` (format link internasional `6281334748004`). Jika ingin mengganti nomor, ubah konstanta `WA_NUMBER` di `app.js` dan tautan WhatsApp di `index.html`.

## Catatan sebelum publikasi
- Nama brand “Ruang Rupa” adalah nama sementara/contoh dan dapat diganti di `index.html` serta `app.js`.
- Foto dan harga produk yang ada adalah konten contoh/demo. Ganti dengan foto, deskripsi, harga, dan spesifikasi produk asli sebelum website dipublikasikan.
- Website ini memakai Google Fonts dan foto demo dari Unsplash, sehingga koneksi internet diperlukan untuk memuat font dan foto eksternal. Foto produk sebaiknya diunggah sendiri ke folder `images` agar Anda menguasai asetnya.
- Setiap produk memiliki halaman detail melalui URL `?product=id-produk`. Tombol pesan membuat pesan WhatsApp otomatis dengan nama produk.
