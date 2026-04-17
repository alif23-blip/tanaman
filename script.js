// ============================================================
// KONFIGURASI GOOGLE SHEETS
// Ganti SPREADSHEET_ID dengan ID spreadsheet Anda
// Lihat README.md untuk panduan lengkap
// ============================================================
const CONFIG = {
  SPREADSHEET_ID: 'https://docs.google.com/spreadsheets/d/1vaZiejc5Vq7hcMIp3wfL8pezForCey2rdlbtcoHMzOw/edit',
  PRODUCTS_SHEET: 'Produk',
  ORDERS_SHEET: 'Pesanan',
  WHATSAPP_NUMBER: '6282221659442', // Ganti dengan nomor WA Anda
};

// ============================================================
// DATA FALLBACK (digunakan jika Google Sheets belum dikonfigurasi)
// ============================================================
const FALLBACK_PRODUCTS = [
  // ── TANAMAN HIAS ──
  {
    id: 1, name: 'Monstera Deliciosa', category: 'hias',
    price: 185000, stock: 15,
    desc: 'Tanaman hias populer dengan daun berlubang unik. Cocok untuk interior modern.',
    image: 'tanaman hias/Monstera_deliciosa2.jpg',
  },
  {
    id: 2, name: 'Pothos Golden', category: 'hias',
    price: 55000, stock: 35,
    desc: 'Tanaman rambat cantik dengan daun hijau keemasan. Sangat mudah dirawat.',
    image: 'tanaman hias/download.jpeg',
  },
  {
    id: 3, name: 'Philodendron Pink Princess', category: 'hias',
    price: 450000, stock: 8,
    desc: 'Tanaman langka dengan variegasi merah muda yang memukau. Koleksi premium.',
    image: 'tanaman hias/download (1).jpeg',
  },
  {
    id: 4, name: 'Calathea Orbifolia', category: 'hias',
    price: 220000, stock: 12,
    desc: 'Daun lebar bermotif garis perak yang elegan. Suka tempat teduh dan lembap.',
    image: 'tanaman hias/download (2).jpeg',
  },
  {
    id: 5, name: 'Anthurium Clarinervium', category: 'hias',
    price: 380000, stock: 7,
    desc: 'Daun beludru gelap dengan urat putih kontras. Tanaman hias premium.',
    image: 'tanaman hias/download (3).jpeg',
  },
  {
    id: 6, name: 'Peace Lily', category: 'hias',
    price: 75000, stock: 30,
    desc: 'Tanaman pembersih udara dengan bunga putih anggun. Cocok di dalam ruangan.',
    image: 'tanaman hias/download (4).jpeg',
  },
  {
    id: 7, name: 'Fiddle Leaf Fig', category: 'hias',
    price: 320000, stock: 10,
    desc: 'Pohon hias dengan daun besar berbentuk biola. Favorit desainer interior.',
    image: 'tanaman hias/download (5).jpeg',
  },
  {
    id: 8, name: 'Snake Plant Laurentii', category: 'hias',
    price: 95000, stock: 40,
    desc: 'Tanaman tegak dengan tepi daun kuning. Tahan banting dan menyerap racun udara.',
    image: 'tanaman hias/download (6).jpeg',
  },
  {
    id: 9, name: 'ZZ Plant', category: 'hias',
    price: 110000, stock: 22,
    desc: 'Daun mengkilap hijau tua. Sangat toleran terhadap kondisi cahaya rendah.',
    image: 'tanaman hias/download (7).jpeg',
  },
  {
    id: 10, name: 'Alocasia Zebrina', category: 'hias',
    price: 275000, stock: 9,
    desc: 'Batang belang hitam-putih seperti zebra. Tanaman statement yang memukau.',
    image: 'tanaman hias/download (8).jpeg',
  },
  {
    id: 11, name: 'Rubber Plant Burgundy', category: 'hias',
    price: 145000, stock: 18,
    desc: 'Daun tebal berwarna merah tua mengkilap. Mudah dirawat dan tumbuh cepat.',
    image: 'tanaman hias/download (9).jpeg',
  },
  {
    id: 12, name: 'String of Pearls', category: 'hias',
    price: 85000, stock: 25,
    desc: 'Tanaman gantung unik berbentuk butiran mutiara hijau. Sangat instagramable.',
    image: 'tanaman hias/download (10).jpeg',
  },
  {
    id: 13, name: 'Bird of Paradise', category: 'hias',
    price: 550000, stock: 5,
    desc: 'Tanaman tropis megah dengan daun besar seperti kipas. Cocok untuk ruang besar.',
    image: 'tanaman hias/download (11).jpeg',
  },
  {
    id: 14, name: 'Hoya Kerrii', category: 'hias',
    price: 65000, stock: 33,
    desc: 'Daun berbentuk hati yang menggemaskan. Hadiah sempurna untuk orang tersayang.',
    image: 'tanaman hias/download (12).jpeg',
  },

  // ── TANAMAN OBAT ──
  {
    id: 15, name: 'Lidah Buaya', category: 'obat',
    price: 35000, stock: 40,
    desc: 'Tanaman serbaguna untuk kesehatan kulit dan rambut. Mudah dirawat.',
    image: 'tanaman obat/download.jpeg',
  },
  {
    id: 16, name: 'Jahe Merah', category: 'obat',
    price: 45000, stock: 25,
    desc: 'Tanaman obat berkhasiat tinggi. Bisa dipanen rimpangnya untuk kesehatan.',
    image: 'tanaman obat/images.jpeg',
  },
  {
    id: 17, name: 'Kunyit', category: 'obat',
    price: 28000, stock: 45,
    desc: 'Tanaman rempah dan obat tradisional. Kaya antioksidan dan anti-inflamasi.',
    image: 'tanaman obat/download (1).jpeg',
  },
  {
    id: 18, name: 'Temulawak', category: 'obat',
    price: 32000, stock: 38,
    desc: 'Herbal asli Indonesia untuk menjaga kesehatan hati dan meningkatkan nafsu makan.',
    image: 'tanaman obat/download (2).jpeg',
  },
  {
    id: 19, name: 'Sambiloto', category: 'obat',
    price: 22000, stock: 50,
    desc: 'Tanaman pahit berkhasiat tinggi untuk imunitas dan anti-diabetes.',
    image: 'tanaman obat/download (3).jpeg',
  },
  {
    id: 20, name: 'Daun Sirih', category: 'obat',
    price: 18000, stock: 60,
    desc: 'Tanaman tradisional antiseptik alami. Bermanfaat untuk kesehatan mulut dan kulit.',
    image: 'tanaman obat/download (4).jpeg',
  },
  {
    id: 21, name: 'Rosemary', category: 'obat',
    price: 42000, stock: 28,
    desc: 'Herbal aromatik untuk memasak sekaligus meningkatkan daya ingat dan konsentrasi.',
    image: 'tanaman obat/download (5).jpeg',
  },
  {
    id: 22, name: 'Lavender', category: 'obat',
    price: 58000, stock: 20,
    desc: 'Bunga ungu harum yang menenangkan. Efektif untuk aromaterapi dan mengurangi stres.',
    image: 'tanaman obat/download (6).jpeg',
  },
  {
    id: 23, name: 'Mint Peppermint', category: 'obat',
    price: 25000, stock: 55,
    desc: 'Herbal segar untuk teh, masakan, dan meredakan sakit kepala secara alami.',
    image: 'tanaman obat/download (7).jpeg',
  },
  {
    id: 24, name: 'Kayu Putih', category: 'obat',
    price: 55000, stock: 15,
    desc: 'Pohon penghasil minyak kayu putih. Daun bisa disuling untuk minyak esensial.',
    image: 'tanaman obat/download (8).jpeg',
  },

  // ── KAKTUS & SUKULEN ──
  {
    id: 25, name: 'Kaktus Mini', category: 'kaktus',
    price: 25000, stock: 60,
    desc: 'Koleksi kaktus mini lucu untuk meja kerja. Tidak perlu sering disiram.',
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&q=80',
  },
  {
    id: 26, name: 'Sukulen Echeveria', category: 'kaktus',
    price: 30000, stock: 50,
    desc: 'Sukulen cantik berbentuk mawar. Tahan kering dan sangat dekoratif.',
    image: 'https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?w=400&q=80',
  },
  {
    id: 27, name: 'Kaktus Cereus', category: 'kaktus',
    price: 75000, stock: 18,
    desc: 'Kaktus kolumnar tinggi yang elegan. Cocok untuk sudut ruangan.',
    image: 'kaktus/download (1).jpeg',
  },
  {
    id: 28, name: 'Haworthia Fasciata', category: 'kaktus',
    price: 38000, stock: 42,
    desc: 'Sukulen kecil dengan garis putih horizontal. Sangat cocok untuk terrarium.',
    image: 'kaktus/Haworthia Fasciata.jpeg',
  },
  {
    id: 29, name: 'Aloe Vera Variegata', category: 'kaktus',
    price: 48000, stock: 30,
    desc: 'Lidah buaya variegata dengan corak putih-hijau. Cantik sekaligus bermanfaat.',
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&q=80',
  },
  {
    id: 30, name: 'Kaktus Bunny Ears', category: 'kaktus',
    price: 55000, stock: 22,
    desc: 'Kaktus berbentuk telinga kelinci yang menggemaskan. Favorit anak-anak.',
    image: 'kaktus/Kaktus Bunny Ears.jpeg',
  },
  {
    id: 31, name: 'Sedum Rubrotinctum', category: 'kaktus',
    price: 32000, stock: 45,
    desc: 'Sukulen jelly bean berwarna merah-hijau. Makin merah jika terkena sinar matahari.',
    image: 'kaktus/Sedum Rubrotinctum.jpeg',
  },
  {
    id: 32, name: 'Agave Blue Glow', category: 'kaktus',
    price: 125000, stock: 14,
    desc: 'Agave biru keabu-abuan dengan tepi merah. Tanaman outdoor yang dramatis.',
    image: 'kaktus/Agave Blue Glow.jpeg',
  },
  {
    id: 33, name: 'Gasteria Little Warty', category: 'kaktus',
    price: 42000, stock: 28,
    desc: 'Sukulen unik dengan tekstur berbintil. Sangat toleran terhadap cahaya rendah.',
    image: 'kaktus/Gasteria Little Warty.jpeg',
  },

  // ── TANAMAN BUAH ──
  {
    id: 34, name: 'Pohon Jeruk Nipis', category: 'buah',
    price: 120000, stock: 20,
    desc: 'Pohon jeruk nipis dalam pot. Bisa berbuah di dalam rumah.',
    image: 'tanaman buah/Jeruk Nipis.jpeg',
  },
  {
    id: 35, name: 'Pohon Mangga Harum Manis', category: 'buah',
    price: 250000, stock: 10,
    desc: 'Bibit mangga harum manis siap tanam. Bisa berbuah dalam 2-3 tahun.',
    image: 'tanaman buah/Pohon Mangga Harum Manis.jpeg',
  },
  {
    id: 36, name: 'Pohon Jambu Kristal', category: 'buah',
    price: 175000, stock: 12,
    desc: 'Jambu kristal manis tanpa biji. Cocok ditanam dalam pot besar.',
    image: 'tanaman buah/Pohon Jambu Kristal.jpeg',
  },
  {
    id: 37, name: 'Pohon Alpukat Mentega', category: 'buah',
    price: 195000, stock: 8,
    desc: 'Alpukat mentega dengan daging tebal dan rasa creamy. Cepat berbuah.',
    image: 'tanaman buah/download.jpeg',
  },
  {
    id: 38, name: 'Pohon Belimbing Manis', category: 'buah',
    price: 145000, stock: 15,
    desc: 'Belimbing manis segar langsung dari pohon. Cocok untuk pot ukuran sedang.',
    image: 'tanaman buah/Pohon Belimbing Manis.jpeg',
  },
  {
    id: 39, name: 'Pohon Kelengkeng Itoh', category: 'buah',
    price: 285000, stock: 7,
    desc: 'Kelengkeng varietas Itoh berbuah lebat. Bisa ditanam dalam pot besar.',
    image: 'tanaman buah/Pohon Kelengkeng Itoh.jpeg',
  },
  {
    id: 40, name: 'Pohon Pepaya California', category: 'buah',
    price: 65000, stock: 25,
    desc: 'Pepaya california berbuah lebat dan manis. Tumbuh cepat dalam pot.',
    image: 'tanaman buah/Pohon Pepaya California.jpeg',
  },
  {
    id: 41, name: 'Pohon Pisang Cavendish', category: 'buah',
    price: 85000, stock: 18,
    desc: 'Pisang cavendish manis dalam pot. Bisa berbuah di pekarangan sempit.',
    image: 'tanaman buah/Pohon Pisang Cavendish.jpeg',
  },
  {
    id: 42, name: 'Pohon Strawberry', category: 'buah',
    price: 55000, stock: 35,
    desc: 'Stroberi segar bisa ditanam di pot kecil. Cocok untuk balkon apartemen.',
    image: 'tanaman buah/Pohon Strawberry.jpeg',
  },
  {
    id: 43, name: 'Pohon Tomat Cherry', category: 'buah',
    price: 38000, stock: 40,
    desc: 'Tomat cherry produktif dalam pot. Buah manis segar untuk salad dan masakan.',
    image: 'tanaman buah/Pohon Tomat Cherry.jpeg',
  },
  {
    id: 44, name: 'Pohon Jeruk Siam', category: 'buah',
    price: 155000, stock: 13,
    desc: 'Jeruk siam manis dengan kulit tipis. Produktif dan cocok untuk pot besar.',
    image: 'tanaman buah/Pohon Jeruk Siam.jpeg',
  },
];

// ============================================================
// STATE
// ============================================================
let allProducts = [];
let filteredProducts = [];
let cart = JSON.parse(localStorage.getItem('hijau_cart') || '[]');
let activeFilter = 'all';

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  renderCart();
});

// ============================================================
// LOAD PRODUCTS FROM GOOGLE SHEETS (atau fallback)
// ============================================================
async function loadProducts() {
  const loadingEl = document.getElementById('loadingState');
  const gridEl = document.getElementById('productsGrid');

  loadingEl.style.display = 'block';
  gridEl.style.display = 'none';

  if (CONFIG.SPREADSHEET_ID === 'YOUR_SPREADSHEET_ID_HERE') {
    // Gunakan data fallback
    await new Promise(r => setTimeout(r, 600)); // simulasi loading
    allProducts = FALLBACK_PRODUCTS;
  } else {
    try {
      allProducts = await fetchFromSheets();
    } catch (err) {
      console.warn('Gagal memuat dari Google Sheets, menggunakan data lokal.', err);
      allProducts = FALLBACK_PRODUCTS;
    }
  }

  loadingEl.style.display = 'none';
  gridEl.style.display = 'none'; // hidden until category selected
  filteredProducts = [...allProducts];
  updateCategoryCounts();
}

async function fetchFromSheets() {
  const url = `https://docs.google.com/spreadsheets/d/${CONFIG.SPREADSHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(CONFIG.PRODUCTS_SHEET)}`;
  const res = await fetch(url);
  const text = await res.text();
  // Google wraps response in google.visualization.Query.setResponse(...)
  const json = JSON.parse(text.match(/google\.visualization\.Query\.setResponse\(([\s\S]*?)\);/)[1]);
  const rows = json.table.rows;
  const cols = json.table.cols.map(c => c.label.toLowerCase().trim());

  return rows.map((row, i) => {
    const get = (key) => {
      const idx = cols.indexOf(key);
      return idx >= 0 && row.c[idx] ? row.c[idx].v : '';
    };
    return {
      id: i + 1,
      name: get('nama'),
      category: (get('kategori') || 'hias').toLowerCase(),
      price: Number(get('harga')) || 0,
      stock: Number(get('stok')) || 0,
      desc: get('deskripsi'),
      image: get('gambar') || 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80',
    };
  }).filter(p => p.name);
}

// ============================================================
// RENDER PRODUCTS
// ============================================================
function renderProducts(products) {
  const grid = document.getElementById('productsGrid');
  const empty = document.getElementById('emptyState');

  if (!products.length) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';

  grid.innerHTML = products.map(p => `
    <div class="product-card" data-id="${p.id}">
      <div class="card-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80'" />
        <span class="card-badge ${p.category}">${categoryLabel(p.category)}</span>
      </div>
      <div class="card-body">
        <h3>${p.name}</h3>
        <p class="card-desc">${p.desc}</p>
        <div class="card-footer">
          <div class="card-price">
            ${formatRupiah(p.price)}
            <span>/ pot</span>
          </div>
          <button class="add-cart-btn" onclick="addToCart(${p.id})" title="Tambah ke keranjang" ${p.stock === 0 ? 'disabled style="opacity:.4"' : ''}>
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function categoryLabel(cat) {
  const map = { hias: 'Hias', obat: 'Obat', buah: 'Buah', kaktus: 'Kaktus' };
  return map[cat] || cat;
}

// ============================================================
// CATEGORY MENU NAVIGATION
// ============================================================
const CATEGORY_LABELS = {
  hias: 'Tanaman Hias',
  obat: 'Tanaman Obat',
  buah: 'Tanaman Buah',
  kaktus: 'Kaktus & Sukulen',
};

function updateCategoryCounts() {
  ['hias', 'obat', 'buah', 'kaktus'].forEach(cat => {
    const count = allProducts.filter(p => p.category === cat).length;
    const el = document.getElementById(`count-${cat}`);
    if (el) el.textContent = `${count} produk`;
  });
}

function openCategory(cat) {
  activeFilter = cat;
  document.getElementById('menuView').style.display = 'none';
  document.getElementById('productView').style.display = 'block';
  document.getElementById('productsGrid').style.display = 'grid';
  document.getElementById('searchInput').value = '';

  const label = CATEGORY_LABELS[cat] || cat;
  document.getElementById('activeCategoryTag').textContent = label;
  document.getElementById('activeCategoryTitle').innerHTML = `Koleksi <em>${label}</em>`;

  applyFilters();
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function backToMenu() {
  document.getElementById('productView').style.display = 'none';
  document.getElementById('menuView').style.display = 'block';
  activeFilter = 'all';
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// ============================================================
// FILTER & SEARCH
// ============================================================
function filterProducts() { applyFilters(); }

function applyFilters() {
  const query = document.getElementById('searchInput').value.toLowerCase().trim();
  filteredProducts = allProducts.filter(p => {
    const matchCat = activeFilter === 'all' || p.category === activeFilter;
    const matchSearch = !query || p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
    return matchCat && matchSearch;
  });
  renderProducts(filteredProducts);
}

// ============================================================
// CART
// ============================================================
function addToCart(productId) {
  const product = allProducts.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`🌿 ${product.name} ditambahkan ke keranjang`);
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== productId);
  saveCart();
  renderCart();
}

function saveCart() {
  localStorage.setItem('hijau_cart', JSON.stringify(cart));
  document.getElementById('cartCount').textContent = cart.reduce((s, i) => s + i.qty, 0);
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
  showToast('✅ Pesanan terkirim! Keranjang dikosongkan.');
}

function renderCart() {
  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  const countEl = document.getElementById('cartCount');

  countEl.textContent = cart.reduce((s, i) => s + i.qty, 0);

  if (!cart.length) {
    itemsEl.innerHTML = `<div class="cart-empty"><i class="fa-solid fa-basket-shopping"></i><p>Keranjang masih kosong</p></div>`;
    footerEl.style.display = 'none';
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80'" />
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>${formatRupiah(item.price)}</p>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="updateQty(${item.id}, -1)"><i class="fa-solid fa-minus"></i></button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="updateQty(${item.id}, 1)"><i class="fa-solid fa-plus"></i></button>
      </div>
    </div>
  `).join('');

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cartTotal').textContent = formatRupiah(total);
  footerEl.style.display = 'block';
}

function toggleCart() {
  document.getElementById('cartSidebar').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}

// ============================================================
// CHECKOUT MODAL
// ============================================================
function openCheckoutModal() {
  if (!cart.length) return;
  renderSummary();
  document.getElementById('checkoutModal').classList.add('open');
  document.getElementById('modalOverlay').classList.add('open');
  // tutup cart sidebar dulu
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
}

function closeCheckoutModal() {
  document.getElementById('checkoutModal').classList.remove('open');
  document.getElementById('modalOverlay').classList.remove('open');
}

function renderSummary() {
  const items = cart.map(i => `
    <div class="summary-item">
      <span>${i.name} x${i.qty}</span>
      <span>${formatRupiah(i.price * i.qty)}</span>
    </div>
  `).join('');
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('summaryItems').innerHTML = items;
  document.getElementById('summarySubtotal').textContent = formatRupiah(subtotal);
  document.getElementById('summaryTotal').textContent = formatRupiah(subtotal);
}

function getGPSLocation() {
  if (!navigator.geolocation) {
    showToast('⚠️ Browser tidak mendukung GPS');
    return;
  }
  const btn = document.querySelector('.gps-btn');
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Mendapatkan lokasi...';
  btn.disabled = true;

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude, longitude } = pos.coords;
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`);
        const data = await res.json();
        document.getElementById('ckAddress').value = data.display_name || `${latitude}, ${longitude}`;
        showToast('📍 Lokasi berhasil didapatkan');
      } catch {
        document.getElementById('ckAddress').value = `${latitude}, ${longitude}`;
      }
      btn.innerHTML = '<i class="fa-solid fa-location-dot"></i> Gunakan Lokasi Saya (GPS)';
      btn.disabled = false;
    },
    () => {
      showToast('⚠️ Gagal mendapatkan lokasi');
      btn.innerHTML = '<i class="fa-solid fa-location-dot"></i> Gunakan Lokasi Saya (GPS)';
      btn.disabled = false;
    }
  );
}

async function submitCheckout(e) {
  e.preventDefault();
  const btn = document.getElementById('ckSubmitBtn');
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Memproses...';

  const name    = document.getElementById('ckName').value;
  const phone   = document.getElementById('ckPhone').value;
  const address = document.getElementById('ckAddress').value;
  const payment = document.getElementById('ckPayment').value;
  const items   = cart.map(i => `${i.name} x${i.qty}`).join(', ');
  const total   = cart.reduce((s, i) => s + i.price * i.qty, 0);

  // Kirim ke Google Sheets jika sudah dikonfigurasi
  if (CONFIG.SPREADSHEET_ID !== 'YOUR_SPREADSHEET_ID_HERE') {
    try {
      await sendToSheets({
        timestamp: new Date().toLocaleString('id-ID'),
        name, phone, address, note: payment, items,
        total: formatRupiah(total), status: 'Baru',
      });
    } catch (err) { console.error(err); }
  }

  // Buka WA dengan ringkasan pesanan
  const lines = cart.map(i => `• ${i.name} x${i.qty} = ${formatRupiah(i.price * i.qty)}`).join('%0A');
  const msg = `Halo Hijau Nusantara! 🌿%0A%0A*PESANAN BARU*%0ANama: ${name}%0ANo. HP: ${phone}%0AAlamat: ${address}%0APembayaran: ${payment}%0A%0A*Detail Pesanan:*%0A${lines}%0A%0ATotal: *${formatRupiah(total)}*%0A%0ATerima kasih!`;
  window.open(`https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${msg}`, '_blank');

  // Bersihkan
  clearCart();
  closeCheckoutModal();
  document.getElementById('checkoutForm').reset();
  btn.disabled = false;
  btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Konfirmasi Pesanan';
}

// ============================================================
// ORDER FORM → GOOGLE SHEETS
// ============================================================
async function submitOrder(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Mengirim...';

  const name = document.getElementById('orderName').value;
  const phone = document.getElementById('orderPhone').value;
  const address = document.getElementById('orderAddress').value;
  const note = document.getElementById('orderNote').value;
  const items = cart.length ? cart.map(i => `${i.name} x${i.qty}`).join(', ') : 'Belum ada item';
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const orderData = {
    timestamp: new Date().toLocaleString('id-ID'),
    name, phone, address, note, items,
    total: formatRupiah(total),
    status: 'Baru',
  };

  if (CONFIG.SPREADSHEET_ID !== 'YOUR_SPREADSHEET_ID_HERE') {
    try {
      await sendToSheets(orderData);
      showToast('✅ Pesanan berhasil dikirim!');
    } catch (err) {
      console.error(err);
      showToast('⚠️ Gagal kirim ke spreadsheet, lanjut via WA');
    }
  } else {
    showToast('✅ Pesanan diterima! Kami akan menghubungi Anda.');
  }

  // Kirim juga via WhatsApp
  const msg = `Halo! Saya ${name} ingin memesan.%0ATelp: ${phone}%0AAlamat: ${address}%0APesanan: ${items}%0ATotal: ${formatRupiah(total)}%0ACatatan: ${note || '-'}`;
  setTimeout(() => window.open(`https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${msg}`, '_blank'), 500);

  e.target.reset();
  clearCart();
  btn.disabled = false;
  btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Kirim Pesanan';
}

async function sendToSheets(data) {
  // Menggunakan Google Apps Script Web App sebagai proxy
  // Ganti APPS_SCRIPT_URL dengan URL deployment Apps Script Anda
  const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzHBqrgiTCkKdHdY0u5c5-QoyEa-rDPvnSuAsjEdtjz_5lN4jST5PZVAIi_JrswlHpK/exec';
  if (APPS_SCRIPT_URL === 'YOUR_APPS_SCRIPT_URL_HERE') return;

  await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

// ============================================================
// UTILS
// ============================================================
function formatRupiah(num) {
  return 'Rp ' + Number(num).toLocaleString('id-ID');
}

let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// Navbar shadow on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  nav.style.boxShadow = window.scrollY > 20 ? '0 4px 20px rgba(45,90,39,.12)' : 'none';
});
