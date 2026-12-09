// ===== Data produk (dummy) =====
const PRODUCTS = [
  { id: 1, name: "Set Pakaian Hangat Rajut", cat: "Perlengkapan", price: 189000, img: "pakaian1.jpg", desc: "Set pakaian rajut hangat dengan bahan lembut, nyaman dipakai sehari-hari." },
  { id: 2, name: "Kaos Putih Polos + Topi Bayi", cat: "Perlengkapan", price: 99000, img: "pakaian2.jpg", desc: "Kaos katun putih polos dan topi lucu. Adem dan tidak membuat kulit bayi iritasi." },
  { id: 3, name: "Setelan Bayi + Topi Rajut", cat: "Perlengkapan", price: 145000, img: "pakaian3.jpg", desc: "Setelan bayi berbahan lembut dengan topi rajut, cocok untuk cuaca sejuk." },
  { id: 4, name: "Set Mangkuk dan Sendok Silikon", cat: "Perlengkapan", price: 85000, img: "tempatMakan1.jpg", desc: "Mangkuk dan sendok silikon aman untuk makan bayi, mudah dicuci." },
  { id: 5, name: "Alas Makan Silikon Bayi", cat: "Perlengkapan", price: 79000, img: "tempatMakan2.jpg", desc: "Alas makan bersekat dengan dasar menempel, makanan tidak mudah tumpah." },
  { id: 6, name: "Keranjang Tidur Rajut", cat: "Perlengkapan", price: 350000, img: "tempatTidur.jpg", desc: "Keranjang tidur rajut dengan rangka kayu, ringan dan mudah dipindah." },
  { id: 7, name: "Baby Lotion Lembut", cat: "Perlengkapan", price: 35000, img: "babyLotion.jpg", desc: "Lotion lembut untuk menjaga kulit bayi tetap lembap setelah mandi." },
  { id: 8, name: "Popok Bayi Sekali Pakai", cat: "Perlengkapan", price: 95000, img: "pampers.jpg", desc: "Popok sekali pakai dengan daya serap tinggi dan perekat yang kuat." },
  { id: 9, name: "Mainan Gantung Warna-warni", cat: "Mainan", price: 65000, img: "mainan1.jpg", desc: "Mainan gantung berwarna cerah untuk melatih penglihatan dan genggaman bayi." },
  { id: 10, name: "Set Bebek Karet Mandi", cat: "Mainan", price: 49000, img: "mainan2.jpg", desc: "Bebek karet warna-warni yang membuat waktu mandi lebih seru." },
  { id: 11, name: "Mainan Susun Cincin Kayu", cat: "Mainan", price: 89000, img: "mainan3.jpg", desc: "Mainan susun cincin untuk melatih koordinasi tangan dan mata." },
  { id: 12, name: "Susu Formula Bayi 0-12 Bulan", cat: "Nutrisi", price: 215000, img: "susuBaby.jpg", desc: "Susu formula untuk bayi usia 0-12 bulan dengan nutrisi lengkap." },
  { id: 13, name: "Vitamin Gummy Anak", cat: "Nutrisi", price: 75000, img: "suplementBaby.jpg", desc: "Vitamin gummy rasa buah yang disukai anak. Simpan di tempat sejuk." }
];
const CATEGORIES = ["Perlengkapan", "Mainan", "Nutrisi"];
const CAT_COVER = { Perlengkapan: "tempatTidur.jpg", Mainan: "mainan3.jpg", Nutrisi: "susuBaby.jpg" };

// ===== Deskripsi rinci dan spesifikasi (data dummy) =====
// spec: [asal, berat, bahan/komposisi, usia, isi/ukuran]
const DETAILS = {
  1: { long: "Set pakaian rajut yang dirancang untuk menjaga tubuh bayi tetap hangat saat cuaca sejuk atau ruangan ber-AC. Rajutannya lembut, elastis, dan tidak menusuk kulit, sehingga nyaman dipakai seharian. Warna netral mudah dipadukan dengan pakaian lain.", pros: ["Rajutan lembut dan elastis", "Hangat tetapi tetap bisa bernapas", "Aman dicuci mesin dengan mode lembut"], spec: ["Indonesia", "350 g", "Katun rajut", "6 - 18 bulan", "1 set (sweater, celana, topi rajut)"] },
  2: { long: "Kaos putih polos dari katun yang menyerap keringat, dilengkapi topi lucu untuk melindungi kepala bayi. Jahitan dibuat rata di bagian dalam agar tidak mengganggu kulit sensitif. Cocok dipakai di rumah maupun untuk berjalan-jalan.", pros: ["Katun halus dan menyerap keringat", "Jahitan rata, tidak menggores kulit", "Mudah dipadukan dengan celana apa pun"], spec: ["Indonesia", "120 g", "Katun combed", "0 - 12 bulan", "1 kaos dan 1 topi"] },
  3: { long: "Setelan bayi berbahan lembut dengan topi rajut sebagai pelengkap. Potongannya longgar sehingga bayi bebas bergerak, dan kancing di bagian depan memudahkan orang tua saat berganti pakaian atau popok.", pros: ["Potongan longgar dan nyaman", "Kancing depan memudahkan ganti pakaian", "Termasuk topi rajut"], spec: ["Indonesia", "250 g", "Katun lembut", "3 - 12 bulan", "1 setelan dan 1 topi rajut"] },
  4: { long: "Set mangkuk dan sendok berbahan silikon food grade untuk melatih bayi makan sendiri. Bahannya lentur, tidak mudah pecah, dan aman untuk makanan hangat. Sendok berujung lembut dan gagangnya mudah digenggam tangan kecil.", pros: ["Silikon food grade, bebas BPA", "Tidak mudah pecah saat terjatuh", "Aman untuk mesin pencuci piring dan microwave"], spec: ["Tiongkok", "280 g", "Silikon food grade", "6 bulan ke atas", "3 mangkuk dan 3 sendok"] },
  5: { long: "Alas makan bersekat dengan dasar yang menempel kuat ke meja, jadi tidak mudah bergeser atau terbalik saat bayi makan. Sekat membantu memisahkan lauk, sayur, dan buah. Permukaannya halus sehingga mudah dibersihkan.", pros: ["Dasar menempel kuat di meja", "Beberapa sekat untuk memisahkan makanan", "Mudah dibersihkan"], spec: ["Tiongkok", "320 g", "Silikon food grade", "6 bulan ke atas", "1 alas makan, 38 x 25 cm"] },
  6: { long: "Keranjang tidur berbahan tali rajut dengan rangka kayu yang kokoh. Ringan sehingga mudah dipindahkan dari kamar ke ruang keluarga. Bagian dalam bisa dialasi kasur tipis untuk kenyamanan bayi baru lahir.", pros: ["Rangka kayu kokoh", "Ringan dan mudah dipindah", "Desain rajut yang menarik"], spec: ["Indonesia", "2,5 kg", "Tali rajut dan kayu", "0 - 6 bulan", "1 keranjang, 80 x 45 x 30 cm"] },
  7: { long: "Lotion dengan formula lembut untuk menjaga kelembapan kulit bayi setelah mandi. Teksturnya ringan, cepat meresap, dan tidak lengket. Oleskan tipis-tipis pada badan, tangan, dan kaki bayi.", pros: ["Tekstur ringan dan cepat meresap", "Menjaga kulit tetap lembap", "Tersedia dalam botol pompa praktis"], spec: ["Indonesia", "250 g", "Pelembap dan vitamin E", "0 bulan ke atas", "1 botol, 200 ml"] },
  8: { long: "Popok sekali pakai dengan daya serap tinggi untuk menjaga bayi tetap kering dalam waktu lama. Perekatnya kuat dan bisa dilepas-pasang, serta karetnya lentur di bagian pinggang dan paha agar tidak meninggalkan bekas.", pros: ["Daya serap tinggi", "Perekat kuat dan bisa dipasang ulang", "Lentur di pinggang dan paha"], spec: ["Indonesia", "1,2 kg", "Pulp, bahan penyerap, dan polipropilena", "Bayi 6 - 11 kg", "1 pak, isi 40 pcs (ukuran M)"] },
  9: { long: "Mainan gantung berwarna cerah dengan beberapa bentuk yang bisa digenggam dan digigit. Membantu melatih penglihatan, pendengaran, dan kemampuan menggenggam. Bisa dipasang di boks, stroller, atau car seat.", pros: ["Warna cerah untuk melatih penglihatan", "Mudah digenggam tangan kecil", "Dapat dipasang di boks atau stroller"], spec: ["Tiongkok", "200 g", "Plastik ABS bebas BPA", "0 - 12 bulan", "1 set mainan gantung"] },
  10: { long: "Satu set bebek karet berwarna-warni yang membuat waktu mandi lebih menyenangkan. Bahannya lembut dan mengapung di air. Bebek bisa dicuci bersih dan dikeringkan dengan mudah setelah dipakai.", pros: ["Mengapung di air", "Warna-warni dan menarik", "Mudah dicuci dan dikeringkan"], spec: ["Tiongkok", "300 g", "Karet vinil bebas BPA dan ftalat", "6 bulan ke atas", "12 bebek karet"] },
  11: { long: "Mainan susun berupa cincin warna-warni yang disusun pada satu tiang kayu. Melatih koordinasi tangan dan mata, mengenal warna, serta kemampuan memecahkan masalah sederhana. Dicat dengan cat berbahan dasar air.", pros: ["Melatih koordinasi tangan dan mata", "Mengenalkan warna dan ukuran", "Cat berbahan dasar air"], spec: ["Indonesia", "450 g", "Kayu solid dan cat berbahan dasar air", "12 bulan ke atas", "1 tiang dan 7 cincin"] },
  12: { long: "Susu formula untuk bayi usia 0 sampai 12 bulan dengan kandungan nutrisi yang dirancang mendukung pertumbuhan harian. Larut dengan mudah dan tidak menggumpal. Ikuti petunjuk takaran di kemasan dan konsultasikan dengan dokter anak untuk kebutuhan bayi.", pros: ["Mudah larut, tidak menggumpal", "Takaran dan cara penyajian jelas", "Kemasan dengan sendok takar di dalamnya"], spec: ["Indonesia", "450 g", "Susu skim, minyak nabati, vitamin, dan mineral", "0 - 12 bulan", "1 kaleng, isi 400 g"] },
  13: { long: "Vitamin berbentuk gummy dengan rasa buah yang mudah diterima anak. Membantu melengkapi asupan vitamin harian. Simpan di tempat sejuk dan kering, jauhkan dari jangkauan anak, dan gunakan sesuai anjuran dokter.", pros: ["Rasa buah yang disukai anak", "Praktis, tidak perlu diminum dengan air", "Dikemas dalam botol tertutup rapat"], spec: ["Indonesia", "150 g", "Gelatin, sari buah, vitamin C, dan vitamin D", "3 tahun ke atas", "1 botol, isi 60 gummy"] }
};
const SPEC_LABELS = ["Asal produk", "Berat", "Bahan / komposisi", "Usia", "Isi / ukuran"];


// ===== Util =====
const rupiah = n => "Rp" + n.toLocaleString("id-ID");
const findProduct = id => PRODUCTS.find(p => p.id === Number(id));

// ===== Keranjang (localStorage) =====
function getCart() {
  try { return JSON.parse(localStorage.getItem("bsco_cart")) || {}; } catch (e) { return {}; }
}
function saveCart(cart) {
  try { localStorage.setItem("bsco_cart", JSON.stringify(cart)); } catch (e) { /* abaikan */ }
  updateBadge();
}
function addToCart(id, qty = 1, sourceBtn = null) {
  const cart = getCart();
  cart[id] = (cart[id] || 0) + qty;
  saveCart(cart);
  notify(`${findProduct(id).name} masuk keranjang.`);
  if (sourceBtn) animateAdd(sourceBtn);
}

// ===== Animasi tombol "Tambah ke Keranjang" =====
function animateAdd(btn) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const original = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '<i class="bi bi-check-lg"></i> Ditambahkan';
  setTimeout(() => { btn.innerHTML = original; btn.disabled = false; }, 1000);

  const badge = document.getElementById("cartBadge");
  const bump = () => {
    if (!badge) return;
    badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
  };
  const img = (btn.closest(".product-card") || document).querySelector("img");
  const target = badge && badge.parentElement.getBoundingClientRect();
  if (reduce || !img || !target || target.width === 0) { bump(); return; }

  const from = img.getBoundingClientRect();
  const fly = img.cloneNode();
  fly.className = "fly-img";
  Object.assign(fly.style, { left: from.left + "px", top: from.top + "px", width: from.width + "px", height: from.height + "px" });
  document.body.appendChild(fly);
  requestAnimationFrame(() => {
    const dx = target.left + target.width / 2 - (from.left + from.width / 2);
    const dy = target.top + target.height / 2 - (from.top + from.height / 2);
    fly.style.transform = `translate(${dx}px, ${dy}px) scale(0.08)`;
    fly.style.opacity = "0.4";
  });
  setTimeout(() => { fly.remove(); bump(); }, 750);
}
function cartCount() { return Object.values(getCart()).reduce((a, b) => a + b, 0); }
function cartSubtotal() {
  return Object.entries(getCart()).reduce((s, [id, q]) => s + findProduct(id).price * q, 0);
}
function updateBadge() {
  const el = document.getElementById("cartBadge");
  if (el) el.textContent = cartCount();
}

// ===== Notifikasi (toast Bootstrap) =====
function notify(msg, type = "orange") {
  const el = document.getElementById("toast");
  if (!el) return;
  el.className = `toast toast-${type} border-0 shadow`;
  document.getElementById("toastMsg").textContent = msg;
  bootstrap.Toast.getOrCreateInstance(el, { delay: 3000 }).show();
}

// ===== Kartu produk =====
function productCard(p) {
  return `<div class="col-6 col-md-4 col-lg-3">
    <div class="product-card shadow-sm">
      <a href="detail.html?id=${p.id}"><img src="img/${p.img}" alt="${p.name}" width="600" height="600" loading="lazy"></a>
      <div class="body">
        <span class="tag">${p.cat}</span>
        <a class="name" href="detail.html?id=${p.id}">${p.name}</a>
        <div class="price">${rupiah(p.price)}</div>
        <button type="button" class="btn btn-outline-orange btn-sm mt-auto" data-add="${p.id}">Tambah ke Keranjang</button>
      </div>
    </div></div>`;
}

// ===== Navbar & footer (dipakai semua halaman) =====
function renderLayout() {
  const page = location.pathname.split("/").pop() || "index.html";
  const link = (href, text) =>
    `<li class="nav-item"><a class="nav-link ${page === href ? "active" : ""}" href="${href}">${text}</a></li>`;
  document.getElementById("navbar").innerHTML = `
  <nav class="navbar navbar-expand-lg topbar sticky-top">
    <div class="container">
      <a class="brand me-lg-4" href="index.html">BabySuppliesCO</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Buka menu"><span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse" id="menu">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">${link("index.html", "Beranda")}${link("produk.html", "Produk")}</ul>
        <form class="search-box d-flex flex-grow-1 mx-lg-4 my-2 my-lg-0" action="produk.html" role="search">
          <input class="form-control" type="search" name="q" placeholder="Cari perlengkapan bayi" aria-label="Cari produk">
          <button class="btn" type="submit" aria-label="Cari"><i class="bi bi-search"></i></button>
        </form>
        <a class="cart-link ms-lg-2" href="keranjang.html" aria-label="Keranjang belanja"><i class="bi bi-cart3"></i><span id="cartBadge" class="cart-badge">0</span></a>
      </div>
    </div>
  </nav>`;
  document.getElementById("footer").innerHTML = `
  <footer class="site-footer mt-5 pt-4 pb-3">
    <div class="container">
      <div class="row g-4">
        <div class="col-md-4"><h2>BabySuppliesCO</h2><p class="small mb-0">Perlengkapan, mainan, dan nutrisi untuk si kecil.</p></div>
        <div class="col-6 col-md-4"><h2>Kategori</h2><ul class="list-unstyled small mb-0">
          ${CATEGORIES.map(c => `<li><a href="produk.html?cat=${c}">${c}</a></li>`).join("")}</ul></div>
        <div class="col-6 col-md-4"><h2>Halaman</h2><ul class="list-unstyled small mb-0">
          <li><a href="produk.html">Semua produk</a></li><li><a href="keranjang.html">Keranjang</a></li></ul></div>
      </div>
      <hr>
      <p class="small mb-1">Website ini dibuat untuk tugas kuliah. Produk, harga, dan transaksi bersifat dummy.</p>
      <p class="small mb-2">Foto: Unsplash. Video: Pexels. &copy; 2026 BabySuppliesCO.</p>
      <p class="small fw-bold mb-1">Tim Perancang</p>
      <div class="row row-cols-1 row-cols-md-2 justify-content-center g-1 small">
        <div class="col">Putra Reno Hariyanto (241011400432)</div>
        <div class="col">Dwi Iqbal Ramadhan (241011400461)</div>
        <div class="col">Muhammad Reza Fitrahul Akbar (241011403050)</div>
        <div class="col">Ikhsan Dwi Saputra (241011402019)</div>
      </div>
    </div>
  </footer>
  <div class="toast-container position-fixed bottom-0 end-0 p-3">
    <div id="toast" class="toast" role="status" aria-live="polite" aria-atomic="true">
      <div class="d-flex"><div id="toastMsg" class="toast-body"></div>
      <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Tutup"></button></div>
    </div>
  </div>
  <div class="modal fade" id="checkoutWarningModal" tabindex="-1" aria-labelledby="checkoutWarningTitle" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header border-0 pb-0">
          <h2 class="modal-title fs-5" id="checkoutWarningTitle">
            <i class="bi bi-exclamation-circle-fill text-danger me-2"></i>Data belum lengkap
          </h2>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Tutup"></button>
        </div>
        <div class="modal-body">
          <p class="mb-2">Mohon lengkapi data diri dan pilihan pengiriman Anda sebelum checkout.</p>
          <div id="checkoutWarningDetail" class="text-danger small fw-bold"></div>
        </div>
        <div class="modal-footer border-0">
          <button type="button" class="btn btn-orange" data-bs-dismiss="modal">Lengkapi sekarang</button>
        </div>
      </div>
    </div>
  </div>
  <div class="modal fade" id="checkoutSuccessModal" tabindex="-1" aria-labelledby="checkoutSuccessTitle" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content text-center">
        <div class="modal-body p-4">
          <i class="bi bi-check-circle-fill text-success display-3"></i>
          <h2 class="modal-title fs-4 fw-bold mt-3" id="checkoutSuccessTitle">Transaksi berhasil</h2>
          <p class="text-muted mt-2 mb-3">Pesanan Anda telah berhasil dibuat.</p>
          <div class="border rounded p-3 mb-3">
            <div class="small text-muted">Nomor pesanan</div>
            <strong id="successModalNo"></strong>
            <hr class="my-2">
            <div class="small text-muted">Total pembayaran</div>
            <strong id="successModalTotal" class="text-success"></strong>
          </div>
          <div class="d-flex flex-column flex-sm-row justify-content-center gap-2">
            <a href="index.html" class="btn btn-outline-orange">Kembali ke Beranda</a>
            <button type="button" id="showOrderDetails" class="btn btn-orange px-4" data-bs-dismiss="modal">Detail Pesanan</button>
          </div>
        </div>
      </div>
    </div>
  </div>`;
  updateBadge();
}

// ===== Event global: tombol "Tambah ke Keranjang" =====
document.addEventListener("click", e => {
  const btn = e.target.closest("[data-add]");
  if (btn) addToCart(btn.dataset.add, 1, btn);
});

// ===== Halaman beranda =====
function initHome() {
  const cats = document.getElementById("categoryList");
  if (cats) cats.innerHTML = CATEGORIES.map(c => `
    <div class="col-4"><a class="cat-card" href="produk.html?cat=${c}">
      <img src="img/${CAT_COVER[c]}" alt="Kategori ${c}" width="600" height="600" loading="lazy"><span>${c}</span></a></div>`).join("");
  const feat = document.getElementById("featuredList");
  if (feat) feat.innerHTML = [12, 6, 11, 2, 4, 9, 8, 13].map(id => productCard(findProduct(id))).join("");
}

// ===== Halaman produk: filter kategori, pencarian, urutan =====
function initProducts() {
  const grid = document.getElementById("productList");
  if (!grid) return;
  const params = new URLSearchParams(location.search);
  let cat = CATEGORIES.includes(params.get("cat")) ? params.get("cat") : "Semua";
  let q = (params.get("q") || "").trim().toLowerCase();
  let sort = "default";
  const searchInput = document.querySelector(".search-box input");
  if (searchInput) searchInput.value = params.get("q") || "";

  function render() {
    let list = PRODUCTS.filter(p => (cat === "Semua" || p.cat === cat) && p.name.toLowerCase().includes(q));
    if (sort === "murah") list.sort((a, b) => a.price - b.price);
    if (sort === "mahal") list.sort((a, b) => b.price - a.price);
    grid.innerHTML = list.map(productCard).join("");
    document.getElementById("emptyMsg").classList.toggle("d-none", list.length > 0);
    document.getElementById("resultInfo").textContent = `${list.length} produk` + (q ? ` untuk "${params.get("q")}"` : "");
    document.getElementById("filterList").innerHTML = ["Semua", ...CATEGORIES].map(c =>
      `<button type="button" class="btn btn-sm ${c === cat ? "btn-orange" : "btn-outline-orange"}" data-cat="${c}">${c}</button>`).join("");
  }
  document.getElementById("filterList").addEventListener("click", e => {
    const b = e.target.closest("[data-cat]");
    if (b) { cat = b.dataset.cat; render(); }
  });
  document.getElementById("sortSelect").addEventListener("change", e => { sort = e.target.value; render(); });
  render();
}

// ===== Halaman detail produk (?id=...) =====
function initDetail() {
  const box = document.getElementById("detailBox");
  if (!box) return;
  const p = findProduct(new URLSearchParams(location.search).get("id"));
  if (!p) {
    box.innerHTML = `<div class="text-center py-5"><p class="fw-bold">Produk tidak ditemukan.</p><a href="produk.html" class="btn btn-orange">Kembali ke produk</a></div>`;
    return;
  }
  document.title = `${p.name} - BabySuppliesCO`;
  document.getElementById("crumbCat").innerHTML = `<a href="produk.html?cat=${p.cat}">${p.cat}</a>`;
  document.getElementById("crumbName").textContent = p.name;
  box.innerHTML = `
    <div class="row g-4">
      <div class="col-md-5"><img class="detail-img" src="img/${p.img}" alt="${p.name}" width="600" height="600"></div>
      <div class="col-md-7">
        <span class="tag">${p.cat}</span>
        <h1 class="h3 fw-bold">${p.name}</h1>
        <div class="price-box my-3"><span class="price fs-2">${rupiah(p.price)}</span></div>
        <p>${p.desc}</p>
        <div class="d-flex align-items-center gap-3 mb-4">
          <label for="qty" class="fw-bold mb-0">Jumlah</label>
          <div class="input-group qty-group">
            <button class="btn btn-outline-secondary" type="button" id="qtyMin" aria-label="Kurangi">-</button>
            <input id="qty" class="form-control text-center" type="number" min="1" max="99" value="1" aria-label="Jumlah">
            <button class="btn btn-outline-secondary" type="button" id="qtyPlus" aria-label="Tambah">+</button>
          </div>
        </div>
        <div class="d-flex flex-wrap gap-2">
          <button type="button" id="btnAdd" class="btn btn-outline-orange btn-lg"><i class="bi bi-cart-plus"></i> Tambah ke Keranjang</button>
          <button type="button" id="btnBuy" class="btn btn-orange btn-lg">Beli Sekarang</button>
        </div>
      </div>
    </div>`;
  const d = DETAILS[p.id];
  if (d) {
    const rows = [["Kategori", p.cat], ...SPEC_LABELS.map((l, i) => [l, d.spec[i]]), ["Kondisi", "Baru"], ["Stok", "Tersedia"]];
    document.getElementById("infoBox").innerHTML = `
      <div class="row g-4">
        <div class="col-lg-5">
          <h2 class="h5 fw-bold mb-3">Spesifikasi Produk</h2>
          <table class="table spec-table mb-0"><tbody>${rows.map(r => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td></tr>`).join("")}</tbody></table>
        </div>
        <div class="col-lg-7">
          <h2 class="h5 fw-bold mb-3">Deskripsi Produk</h2>
          <p>${d.long}</p>
          <h3 class="h6 fw-bold mt-4">Keunggulan</h3>
          <ul class="mb-0">${d.pros.map(x => `<li>${x}</li>`).join("")}</ul>
        </div>
      </div>`;
  }
  const qty = document.getElementById("qty");
  const getQty = () => Math.min(99, Math.max(1, parseInt(qty.value) || 1));
  document.getElementById("qtyMin").addEventListener("click", () => { qty.value = Math.max(1, getQty() - 1); });
  document.getElementById("qtyPlus").addEventListener("click", () => { qty.value = Math.min(99, getQty() + 1); });
  qty.addEventListener("change", () => { qty.value = getQty(); });
  document.getElementById("btnAdd").addEventListener("click", e => addToCart(p.id, getQty(), e.currentTarget));
  document.getElementById("btnBuy").addEventListener("click", () => { addToCart(p.id, getQty()); location.href = "keranjang.html"; });
  const rel = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  document.getElementById("relatedList").innerHTML = rel.map(productCard).join("");
}

// ===== Halaman keranjang =====
function initCart() {
  const box = document.getElementById("cartBox");
  if (!box) return;
  function render() {
    const cart = getCart();
    const ids = Object.keys(cart).filter(id => findProduct(id));
    const empty = ids.length === 0;
    document.getElementById("cartEmpty").classList.toggle("d-none", !empty);
    document.getElementById("cartFilled").classList.toggle("d-none", empty);
    if (empty) return;
    document.getElementById("cartRows").innerHTML = ids.map(id => {
      const p = findProduct(id), q = cart[id];
      return `<div class="cart-row" data-id="${id}">
        <a href="detail.html?id=${id}"><img src="img/${p.img}" alt="${p.name}" width="600" height="600"></a>
        <div class="info">
          <a class="fw-bold text-dark text-decoration-none" href="detail.html?id=${id}">${p.name}</a>
          <div class="small text-muted">${p.cat}</div>
          <div class="price">${rupiah(p.price)}</div>
        </div>
        <div class="d-flex flex-column align-items-end gap-2">
          <div class="input-group input-group-sm qty-group">
            <button class="btn btn-outline-secondary" type="button" data-dec="${id}" aria-label="Kurangi jumlah">-</button>
            <span class="form-control text-center">${q}</span>
            <button class="btn btn-outline-secondary" type="button" data-inc="${id}" aria-label="Tambah jumlah">+</button>
          </div>
          <div class="fw-bold">${rupiah(p.price * q)}</div>
          <button type="button" class="btn btn-link btn-sm text-danger p-0" data-del="${id}"><i class="bi bi-trash"></i> Hapus</button>
        </div></div>`;
    }).join("");
    document.getElementById("sumItems").textContent = cartCount() + " barang";
    document.getElementById("sumTotal").textContent = rupiah(cartSubtotal());
  }
  box.addEventListener("click", e => {
    const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"), del = e.target.closest("[data-del]");
    const cart = getCart();
    if (inc) cart[inc.dataset.inc]++;
    if (dec && --cart[dec.dataset.dec] <= 0) delete cart[dec.dataset.dec];
    if (del) { delete cart[del.dataset.del]; notify("Produk dihapus dari keranjang."); }
    if (inc || dec || del) { saveCart(cart); render(); }
  });
  document.getElementById("btnClear").addEventListener("click", () => {
    if (confirm("Kosongkan semua isi keranjang?")) { saveCart({}); render(); notify("Keranjang dikosongkan."); }
  });
  render();
}

// ===== Halaman checkout =====
function initCheckout() {
  const form = document.getElementById("checkoutForm");
  if (!form) return;
  const ids = Object.keys(getCart()).filter(id => findProduct(id));
  if (ids.length === 0) {
    document.getElementById("checkoutArea").classList.add("d-none");
    document.getElementById("checkoutEmpty").classList.remove("d-none");
    return;
  }
  const cart = getCart();
  document.getElementById("orderItems").innerHTML = ids.map(id => {
    const p = findProduct(id);
    return `<div class="d-flex gap-2 align-items-center mb-2">
      <img src="img/${p.img}" alt="" width="600" height="600" class="order-thumb">
      <div class="flex-grow-1 small">${p.name}<div class="text-muted">${cart[id]} x ${rupiah(p.price)}</div></div>
      <div class="small fw-bold">${rupiah(p.price * cart[id])}</div></div>`;
  }).join("");
  const shipSel = document.getElementById("kurir");
  const sub = cartSubtotal();
  function updateTotals() {
    const ship = Number(shipSel.value) || 0;
    document.getElementById("sumSub").textContent = rupiah(sub);
    document.getElementById("sumShip").textContent = shipSel.value ? rupiah(ship) : "Pilih kurir";
    document.getElementById("sumTotal").textContent = rupiah(sub + ship);
  }
  shipSel.addEventListener("change", updateTotals);
  updateTotals();

  form.addEventListener("submit", e => {
    e.preventDefault();
    form.classList.add("was-validated");
    if (!form.checkValidity()) {
      const invalidFields = Array.from(form.querySelectorAll(":invalid"));
      const bad = invalidFields[0];
      const agreeInvalid = invalidFields.some(field => field.id === "setuju");
      const missingLabels = invalidFields
        .filter(field => field.id !== "setuju")
        .map(field => field.labels?.[0]?.textContent?.trim() || field.id);

      const detailEl = document.getElementById("checkoutWarningDetail");
      detailEl.innerHTML = "";

      if (missingLabels.length > 0) {
        const fieldsLine = document.createElement("div");
        fieldsLine.textContent = `Kolom yang perlu dilengkapi: ${missingLabels.join(", ")}`;
        detailEl.appendChild(fieldsLine);
      }

      if (agreeInvalid) {
        const agreeLine = document.createElement("div");
        if (missingLabels.length > 0) agreeLine.className = "mt-1";
        agreeLine.textContent = "*checklist jika data Anda sudah benar.";
        detailEl.appendChild(agreeLine);
      }

      const modalEl = document.getElementById("checkoutWarningModal");
      bootstrap.Modal.getOrCreateInstance(modalEl).show();
      modalEl.addEventListener("hidden.bs.modal", () => {
        if (bad) bad.focus();
      }, { once: true });
      return;
    }
    const total = sub + Number(shipSel.value);
    const shipping = Number(shipSel.value);
    const now = new Date();
    const orderNo = "BSCO-" + now.getFullYear() + String(now.getMonth() + 1).padStart(2, "0") + String(now.getDate()).padStart(2, "0") + "-" + Math.floor(1000 + Math.random() * 9000);
    const courier = shipSel.options[shipSel.selectedIndex].textContent.split(" - ")[0];
    const orderItems = ids.map(id => ({ product: findProduct(id), quantity: cart[id] }));

    document.getElementById("successNo").textContent = orderNo;
    document.getElementById("successName").textContent = document.getElementById("nama").value.trim();
    document.getElementById("successRecipient").textContent = document.getElementById("nama").value.trim();
    document.getElementById("successPay").textContent = document.getElementById("bayar").value;
    document.getElementById("successTotal").textContent = rupiah(total);
    document.getElementById("successModalNo").textContent = orderNo;
    document.getElementById("successModalTotal").textContent = rupiah(total);
    document.getElementById("successPhone").textContent = document.getElementById("hp").value.trim();
    document.getElementById("successEmail").textContent = document.getElementById("email").value.trim();
    document.getElementById("successAddress").textContent =
      `${document.getElementById("alamat").value.trim()}, ${document.getElementById("kota").value.trim()}, ${document.getElementById("pos").value.trim()}`;
    document.getElementById("successCourier").textContent = courier;
    document.getElementById("successSubtotal").textContent = rupiah(sub);
    document.getElementById("successShipping").textContent = rupiah(shipping);
    document.getElementById("successNote").textContent = document.getElementById("catatan").value.trim() || "-";
    document.getElementById("successItems").innerHTML = orderItems.map(({ product, quantity }) => `
      <tr>
        <td>${product.name}</td>
        <td class="text-center">${quantity}</td>
        <td class="text-end">${rupiah(product.price * quantity)}</td>
      </tr>`).join("");
    saveCart({});
    document.getElementById("checkoutArea").classList.add("d-none");
    document.getElementById("successBox").classList.remove("d-none");
    const successModal = document.getElementById("checkoutSuccessModal");
    successModal.addEventListener("hidden.bs.modal", () => {
      document.getElementById("successBox").scrollIntoView({ behavior: "smooth", block: "start" });
      document.getElementById("successBox").focus({ preventScroll: true });
    }, { once: true });
    bootstrap.Modal.getOrCreateInstance(successModal).show();
    notify("Pesanan berhasil dibuat. Terima kasih sudah berbelanja!");
  });
}

document.addEventListener("DOMContentLoaded", () => { renderLayout(); initHome(); initProducts(); initDetail(); initCart(); initCheckout(); });
