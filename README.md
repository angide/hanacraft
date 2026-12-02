# SURODJO WOODCRAFT — The pure handmade of crafters

Website katalog kerajinan kayu dan serat alami, siap dipublikasikan melalui GitHub Pages. Website statis, tidak membutuhkan database, framework, atau proses build.

## Isi folder
- `index.html` — halaman utama.
- `styles.css` — desain dan responsive layout.
- `app.js` — navigasi, filter kategori, halaman detail, dan WhatsApp.
- `products.js` — katalog produk.
- `images/surodjo-logo.webp` — logo resmi Surodjo Woodcraft.

## Cara upload ke GitHub Pages
1. Buat repository baru di GitHub, misalnya `surodjo-woodcraft`.
2. Ekstrak ZIP ini, lalu upload seluruh isi folder `HanaCraft` ke root repository (pastikan `index.html` berada langsung di root).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses publish. Website akan tersedia di `https://USERNAME.github.io/surodjo-woodcraft/`.

## Mengubah katalog produk
Edit file `products.js`. Contoh struktur produk:

```js
{
  id: "nama-produk",
  name: "Nama Produk",
  category: "artwood", // artwood | home-decor | handcraft
  categoryLabel: "Artwood",
  price: "Rp 350.000",
  badge: "New",
  image: "images/foto-produk.jpg",
  images: ["images/foto-produk.jpg"],
  short: "Ringkasan produk.",
  description: "Deskripsi lengkap produk.",
  specs: ["Material: Kayu", "Finishing: Natural"]
}
```

Upload foto produk ke folder `images`, lalu masukkan path relatifnya ke `products.js`.

## Kontak yang digunakan
- WhatsApp: `+62 857-2569-2509` (seluruh tombol pemesanan menggunakan nomor ini).
- Instagram: `@kerajinankayusurodjo` — https://www.instagram.com/kerajinankayusurodjo/
- Email: `kerajinan.surodjo@gmail.com`
- Showroom: JL. Letnan Jenderal S Parman No 37, Patangpuluhan, Wirobrajan, Yogyakarta, Indonesia, 55251.
- Homebase: Jogonalan Kidul RT 04, Tirtonirmolo, Kasihan, Bantul, Yogyakarta, Indonesia, 55181.

## Catatan
Foto produk pada `products.js` merupakan data katalog yang sudah ada dari versi sebelumnya. Periksa dan ganti foto, harga, deskripsi, serta spesifikasi sesuai produk aktual sebelum website dipublikasikan.
