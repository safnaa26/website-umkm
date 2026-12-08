const DATA_URL = "data/products.json";
const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

let products = [];            
let activeCategory = "Semua"; 
let isLoaded = false;        

console.log("Target status:", catalogStatus);
console.log("Target grid:", produkGrid);
console.log("Target ringkasan:", produkRingkasan);
console.log("Target unggulan:", produkUnggulan);
console.log("Jumlah tombol filter:", tombolFilter.length);

function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nilai);
}

function statusStok(stok) {
  if (stok <= 0) {
    return { label: "Habis", className: "empty" };
  }

  if (stok <= 5) {
    return { label: "Stok terbatas", className: "warning" };
  }

  return { label: "Tersedia", className: "" };
}

function setStatus(state, message) {
  catalogStatus.className = "catalog-status";
  if (state) {
    catalogStatus.classList.add(state);
  }
  catalogStatus.textContent = message;
}

function createProductCard(product) {
  const column = document.createElement("article");
  column.classList.add("col-md-6", "col-lg-4");

  const card = document.createElement("div");
  card.classList.add("card", "product-card", "h-100", "shadow-sm");

  if (product.image) {
    const image = document.createElement("img");
    image.classList.add("card-img-top");
    image.src = product.image;
    image.alt = product.imageAlt ?? product.name;
    image.width = 640;
    image.height = 640;
    image.loading = "lazy";
    card.append(image);
  }

  const body = document.createElement("div");
  body.classList.add("card-body", "d-flex", "flex-column", "gap-2");

  if (product.badge) {
    const badge = document.createElement("span");
    badge.classList.add("badge", "text-bg-warning", "align-self-start");
    badge.textContent = product.badge;
    body.append(badge);
  }

  const title = document.createElement("h3");
  title.classList.add("h5", "card-title");
  title.textContent = product.name;

  const category = document.createElement("p");
  category.classList.add("category-note", "mb-0");
  category.textContent = product.category;

  const description = document.createElement("p");
  description.classList.add("card-text", "mb-0");
  description.textContent = product.description;

  const price = document.createElement("p");
  price.classList.add("price", "mb-3");
  price.textContent = formatRupiah(product.price);

  const stock = document.createElement("span");
  const status = statusStok(product.stock);
  stock.classList.add("stock-badge", "align-self-start");
  if (status.className) {
    stock.classList.add(status.className);
  }
  stock.textContent = status.label;

  const actions = document.createElement("div");
  actions.classList.add("card-actions", "mt-auto");

  const askLink = document.createElement("a");
  askLink.classList.add("btn", "btn-primary");
  askLink.href = "kontak.html";
  const icon = document.createElement("i");
  icon.classList.add("bi", "bi-chat-dots");
  icon.setAttribute("aria-hidden", "true");
  askLink.append(icon, " Tanya produk");

  const priceLink = document.createElement("a");
  priceLink.classList.add("btn", "btn-outline-secondary");
  priceLink.href = "#harga-title";
  priceLink.textContent = "Lihat tabel harga";

  actions.append(askLink, priceLink);

  body.append(title, category, description, price, stock, actions);
  card.append(body);
  column.append(card);
  return column;
}

function createEmptyState() {
  const wrapper = document.createElement("div");
  wrapper.classList.add("col-12");

  const empty = document.createElement("p");
  empty.classList.add("empty-state");
  empty.textContent = products.length === 0
    ? "Belum ada produk pada data JSON."
    : `Belum ada produk pada kategori ${activeCategory}.`;

  wrapper.append(empty);
  return wrapper;
}

function renderFeatured(items) {
  const namaUnggulan = items.filter((product) => product.featured).map((product) => product.name);

  produkUnggulan.textContent = namaUnggulan.length > 0
    ? `Produk unggulan: ${namaUnggulan.join(", ")}`
    : "Belum ada produk unggulan.";
}

function renderProducts(items) {
  produkGrid.replaceChildren();   
  if (items.length === 0) {
    produkGrid.append(createEmptyState());
    produkRingkasan.textContent = "0 produk ditemukan.";
    setStatus(
      "success",
      products.length === 0
        ? "Request berhasil, tetapi data kosong."
        : "Request berhasil, tetapi tidak ada produk pada kategori ini."
    );
    return;
  }

  items.forEach((product) => {
    produkGrid.append(createProductCard(product));
  });

  produkRingkasan.textContent = `${items.length} produk ditampilkan.`;
  setStatus("success", `${products.length} produk berhasil dimuat.`);
}

async function loadProducts() {
  try {
    setStatus("loading", "Memuat data produk...");
    
    const response = await fetch(DATA_URL);

    console.log("Response ok:", response.ok, "| status:", response.status);

    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    const data = await response.json();  

    if (!Array.isArray(data)) {
      throw new Error("Format JSON harus berupa array");
    }

    products = data;
    isLoaded = true;
    console.table(products); 

    renderFeatured(products);
    renderProducts(products);

    if (products.length > 0) {
      setStatus("success", `${products.length} produk berhasil dimuat.`);
    }
  } catch (error) {
    isLoaded = false;
    produkGrid.replaceChildren();
    produkRingkasan.textContent = "Produk tidak dapat ditampilkan.";
    setStatus("error", `Gagal memuat produk: ${error.message}`);
    console.warn("loadProducts gagal:", error);
  }
}

function applyFilter(category) {
  if (!isLoaded) return;   

  activeCategory = category;
  const filtered = category === "Semua"
    ? products
    : products.filter((product) => product.category === category);

  renderProducts(filtered);
}

if (!catalogStatus || !produkGrid || !produkRingkasan || !produkUnggulan) {
  console.warn("Target DOM katalog belum lengkap. Cek id di produk.html.");
} else {
  tombolFilter.forEach((button) => {
    button.addEventListener("click", (event) => {
      tombolFilter.forEach((item) => item.classList.remove("is-active"));
      event.currentTarget.classList.add("is-active");
      applyFilter(event.currentTarget.dataset.filter ?? "Semua");
    });
  });

  loadProducts();
}