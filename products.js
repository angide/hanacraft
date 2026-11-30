/*
  KATALOG PRODUK — EDIT FILE INI UNTUK UPDATE TOKO
  1. Salin satu blok produk, lalu ubah id agar unik.
  2. Ganti nama, harga, kategori, foto, deskripsi, dan spesifikasi.
  3. Foto bisa memakai URL gambar online atau file lokal, contoh: "images/produk-baru.jpg".
  Kategori yang tersedia: "artwood", "home-decor", "handcraft".
*/
const PRODUCTS = [
  {
    id: "wooden-sculpture",
    name: "Sculpture Kayu Natural",
    category: "artwood",
    categoryLabel: "Artwood",
    price: "Rp 450.000",
    badge: "Pilihan",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1000&q=85",
    images: [
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1400&q=90",
      "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1400&q=90"
    ],
    short: "Aksen artistik dari material alami untuk sudut ruang favorit.",
    description: "Sculpture kayu dengan karakter serat alami yang unik. Bentuk organiknya menghadirkan aksen hangat dan artistik pada meja konsol, rak, maupun sudut ruang.",
    specs: ["Material: Kayu pilihan", "Finishing: Natural matte", "Karakter: Serat dan warna dapat berbeda", "Perawatan: Lap dengan kain kering"]
  },
  {
    id: "ceramic-vase",
    name: "Vas Artisan Earth",
    category: "handcraft",
    categoryLabel: "Handcraft",
    price: "Rp 285.000",
    badge: "Handmade",
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=85",
    images: ["https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1400&q=90"],
    short: "Vas bertekstur dengan nuansa bumi yang menenangkan.",
    description: "Vas dekoratif bernuansa earth tone yang mudah dipadukan dengan berbagai gaya interior. Cocok sebagai statement piece atau dipadukan dengan bunga kering.",
    specs: ["Material: Keramik", "Warna: Earth tone", "Finishing: Tekstur artisan", "Perawatan: Bersihkan dengan kain lembut"]
  },
  {
    id: "wooden-tray",
    name: "Organic Wooden Tray",
    category: "artwood",
    categoryLabel: "Artwood",
    price: "Rp 320.000",
    badge: "",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=85",
    images: ["https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1400&q=90"],
    short: "Nampan dekoratif untuk sajian dan styling meja.",
    description: "Nampan dengan tampilan natural untuk melengkapi coffee table, meja makan, atau kebutuhan serving. Desain sederhana yang mengutamakan keindahan material.",
    specs: ["Material: Kayu", "Finishing: Natural", "Penggunaan: Dekorasi dan serving", "Perawatan: Hindari perendaman air"]
  },
  {
    id: "minimal-home-decor",
    name: "Minimal Home Accent",
    category: "home-decor",
    categoryLabel: "Home Decor",
    price: "Rp 375.000",
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
    images: ["https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=90"],
    short: "Dekorasi lembut untuk tampilan ruang yang lebih personal.",
    description: "Aksesori dekorasi pilihan untuk menciptakan komposisi ruang yang lebih hidup. Nuansa netral membuatnya mudah dipadukan dengan furnitur dan elemen interior lainnya.",
    specs: ["Kategori: Home decor", "Warna: Natural neutral", "Gaya: Minimal dan organik", "Perawatan: Lap secara berkala"]
  },
  {
    id: "artisan-object",
    name: "Artisan Object No. 02",
    category: "handcraft",
    categoryLabel: "Handcraft",
    price: "Rp 250.000",
    badge: "",
    image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1000&q=85",
    images: ["https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1400&q=90"],
    short: "Objek dekoratif unik dengan sentuhan craftsmanship.",
    description: "Karya dekoratif yang mengutamakan bentuk, tekstur, dan detail. Hadir sebagai aksen kecil yang memberi karakter pada ruangan.",
    specs: ["Kategori: Handcraft", "Finishing: Natural", "Setiap karya memiliki karakter tersendiri", "Perawatan: Sesuaikan dengan material"]
  },
  {
    id: "natural-living",
    name: "Natural Living Decor",
    category: "home-decor",
    categoryLabel: "Home Decor",
    price: "Rp 525.000",
    badge: "New",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
    images: ["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90"],
    short: "Elemen natural untuk suasana rumah yang hangat.",
    description: "Pilihan dekorasi bernuansa natural yang menghadirkan kesan tenang dan timeless. Ideal untuk melengkapi ruang keluarga, ruang kerja, maupun area penerima tamu.",
    specs: ["Kategori: Home decor", "Nuansa: Natural warm", "Gaya: Contemporary organic", "Perawatan: Lap dengan kain lembut"]
  }
];
