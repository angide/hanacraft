const WA_NUMBER = "6285725692509";
const grid = document.getElementById("productGrid");
const filterRow = document.getElementById("filterRow");

function rupiahText(value) { return value || "Hubungi kami"; }
function waLink(product) {
  const message = `Halo Surodjo Woodcraft, saya tertarik dengan produk ${product.name}. Mohon info ketersediaan dan cara pemesanannya.`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}
function productCard(product) {
  return `
    <article class="product-card">
      <a class="product-image-link" href="?product=${encodeURIComponent(product.id)}" aria-label="Lihat detail ${product.name}">
        <div class="product-image-wrap"><img src="${product.image}" alt="${product.name}" loading="lazy">
          ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
          <span class="quick-view">Lihat detail <b>↗</b></span>
        </div>
      </a>
      <div class="product-meta"><span>${product.categoryLabel}</span><span class="product-dot">✳</span></div>
      <h3><a href="?product=${encodeURIComponent(product.id)}">${product.name}</a></h3>
      <div class="product-card-bottom"><strong>${rupiahText(product.price)}</strong><a href="${waLink(product)}" target="_blank" rel="noopener" aria-label="Pesan ${product.name} melalui WhatsApp">Pesan ↗</a></div>
    </article>`;
}
function renderProducts(filter = "all") {
  if (!grid) return;
  const filtered = filter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
  grid.innerHTML = filtered.map(productCard).join("") || `<p class="empty-state">Belum ada produk dalam kategori ini.</p>`;
}
function setFilter(filter) {
  document.querySelectorAll(".filter-chip").forEach(btn => btn.classList.toggle("selected", btn.dataset.filter === filter));
  renderProducts(filter);
}
function renderDetail(product) {
  document.title = `${product.name} — Surodjo Woodcraft`;
  document.body.innerHTML = `
    <div class="announcement">THE PURE HANDMADE OF CRAFTERS <span>✦</span> AUTHENTIC WOODEN CRAFTS & NATURAL FIBERS</div>
    <header class="site-header">
      <a class="brand" href="./"><img class="brand-logo" src="images/surodjo-logo.webp" alt="Logo Surodjo Woodcraft"><span><strong>Surodjo Woodcraft</strong><small>THE PURE HANDMADE OF CRAFTERS</small></span></a>
      <a class="header-wa" href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener">Hubungi Kami <span>↗</span></a>
    </header>
    <main class="detail-page">
      <div class="breadcrumb"><a href="./">Beranda</a><span>/</span><a href="./#koleksi">Koleksi</a><span>/</span><span>${product.name}</span></div>
      <div class="detail-layout">
        <div class="detail-gallery">
          <div class="detail-main-image"><img id="detailMainImage" src="${product.images?.[0] || product.image}" alt="${product.name}"></div>
          ${(product.images && product.images.length > 1) ? `<div class="detail-thumbnails">${product.images.map((img,i) => `<button class="thumb ${i===0?'active':''}" data-image="${img}"><img src="${img}" alt="${product.name} tampilan ${i+1}"></button>`).join("")}</div>` : ""}
        </div>
        <div class="detail-info">
          <div class="eyebrow">${product.categoryLabel} · SURODJO WOODCRAFT COLLECTION</div>
          <h1>${product.name}</h1>
          <div class="detail-price">${rupiahText(product.price)}</div>
          <div class="detail-rule"></div>
          <h4>Tentang produk</h4><p>${product.description || product.short || ""}</p>
          <h4>Detail & spesifikasi</h4>
          <ul class="spec-list">${(product.specs || []).map(s => `<li>${s}</li>`).join("")}</ul>
          <a class="button button-dark detail-order" href="${waLink(product)}" target="_blank" rel="noopener">Pesan via WhatsApp <span>↗</span></a>
          <p class="detail-note">Tanyakan ketersediaan, pilihan ukuran, dan informasi pengiriman langsung kepada kami.</p>
          <a class="back-link" href="./#koleksi">← Kembali ke koleksi</a>
        </div>
      </div>
    </main>
    <footer class="site-footer">
      <div class="footer-main">
        <div class="footer-brand-column">
          <a class="brand footer-brand" href="./" aria-label="Surodjo Woodcraft beranda"><img class="brand-logo" src="images/surodjo-logo.webp" alt="Logo Surodjo Woodcraft"><span><strong>Surodjo Woodcraft</strong><small>THE PURE HANDMADE OF CRAFTERS</small></span></a>
          <p class="footer-tagline">The pure handmade of crafters.<br>Crafted with dedication by local artisans.</p>
          <div class="footer-address"><span class="footer-label">SHOWROOM</span><p>JL. Letnan Jenderal S Parman No 37,<br>Patangpuluhan, Wirobrajan,<br>Yogyakarta, Indonesia, 55251.</p><span class="footer-label address-subtitle">HOMEBASE</span><p>Jogonalan Kidul RT 04, Tirtonirmolo,<br>Kasihan, Bantul, Yogyakarta,<br>Indonesia, 55181.</p></div>
        </div>
        <div class="footer-column"><h3>Media Sosial</h3><a href="https://www.instagram.com/kerajinankayusurodjo/" target="_blank" rel="noopener">Instagram @kerajinankayusurodjo ↗</a><a href="mailto:kerajinan.surodjo@gmail.com">kerajinan.surodjo@gmail.com</a></div>
        <div class="footer-column"><h3>Kategori Produk</h3><a href="./#koleksi">Artwood</a><a href="./#koleksi">Home Decor</a><a href="./#koleksi">Handcraft</a><a href="./#koleksi">Semua Koleksi</a></div>
        <div class="footer-column footer-contact"><h3>Hubungi Kami</h3><p>Ada yang ingin ditanyakan?<br>Kami siap membantu Anda.</p><a class="footer-wa" href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener">WhatsApp <span>↗</span></a></div>
      </div>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} Surodjo Woodcraft. All rights reserved.</span><span>Made with care in Indonesia</span></div>
    </footer>`;
  document.querySelectorAll(".thumb").forEach(btn => btn.addEventListener("click", () => {
    document.getElementById("detailMainImage").src = btn.dataset.image;
    document.querySelectorAll(".thumb").forEach(t => t.classList.remove("active"));
    btn.classList.add("active");
  }));
}

const params = new URLSearchParams(window.location.search);
const selectedProduct = params.get("product");
if (selectedProduct) {
  const product = PRODUCTS.find(p => p.id === selectedProduct);
  if (product) renderDetail(product);
  else { document.title = "Produk tidak ditemukan — Surodjo Woodcraft"; document.body.innerHTML = `<main class="not-found"><h1>Produk tidak ditemukan</h1><a class="button button-dark" href="./">Kembali ke beranda</a></main>`; }
} else {
  renderProducts();
  filterRow?.addEventListener("click", e => {
    const btn = e.target.closest("[data-filter]");
    if (btn) setFilter(btn.dataset.filter);
  });
  document.querySelectorAll(".dropdown-menu [data-filter], .footer-column [data-filter]").forEach(link => link.addEventListener("click", () => setFilter(link.dataset.filter)));
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); toggle?.setAttribute("aria-expanded","false"); }));
  document.getElementById("year").textContent = new Date().getFullYear();
}
