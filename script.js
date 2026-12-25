const whatsappNumber = "628211018885";
const shippingOrigin = {
  village: "Tukmudal",
  district: "Sumber",
  regency: "Cirebon",
  province: "Jawa Barat",
  postalCode: "45611",
};
const marketplaceSearchUrls = {
  shopee: "https://shopee.co.id/search?keyword=",
  tiktok: "https://www.tiktok.com/search?q=",
};
const categoryPrices = {
  Pajamas: 185000,
  "One Set": 185000,
  Gamis: 190000,
  Mukenah: 285000,
};

function product(id, category, model, desc, specs, ...gallery) {
  return {
    id, category, name: `${category} ${model}`, desc, cardImage: gallery[0], gallery,
    price: categoryPrices[category] ?? null,
    unit: category === "Gamis" ? "Satu potong" : "Satu set",
    options: { sizes: category === "Mukenah" ? ["All Size"] : ["All Size", "Big Size"] },
    specs,
    sizeChart: category === "Mukenah" ? null : gallery.at(-1),
  };
}

const mukenahSpecs = [
  "Atasan mukena dengan tepian bermotif bunga dan rok panjang senada.",
  "Foto katalog juga menampilkan tas kecil dengan motif yang sama.",
  "Hubungi admin untuk memastikan bahan, ukuran, dan kelengkapan set."
];

const products = [
  product(13, "Pajamas", "Blue",
    "Piyama biru muda berlengan pendek dengan celana panjang.",
    [
      "Atasan berkerah dengan kancing depan dan lengan pendek.",
      "Celana panjang senada.",
      "Bahan rayon premium.",
      "Saku dada dengan lis kontras.",
      "All Size — lingkar dada 115 cm, panjang baju 70 cm, panjang celana 100 cm.",
      "Big Size — lingkar dada 140 cm, panjang baju 75 cm, panjang celana 105 cm."
    ],
    "img/produk/Pajamas/Pajamas Blue/Pajamas Blue_1.png",
    "img/produk/Pajamas/Pajamas Blue/Pajamas Blue_2.png",
    "img/produk/Pajamas/Pajamas Blue/Pajamas Blue_3.png",
    "img/produk/Pajamas/Pajamas Blue/Pajamas Blue_4.png"),
  product(14, "Pajamas", "Green",
    "Piyama hijau pastel dengan atasan dan celana pendek.",
    [
      "Atasan berkerah dengan kancing depan dan lengan pendek.",
      "Celana pendek senada.",
      "Bahan rayon premium.",
      "Saku dada dengan lis kontras.",
      "All Size — lingkar dada 115 cm, panjang baju 70 cm, panjang celana 45 cm.",
      "Big Size — lingkar dada 140 cm, panjang baju 75 cm, panjang celana 55 cm."
    ],
    "img/produk/Pajamas/Pajamas Green/Pajamas Green_1.png",
    "img/produk/Pajamas/Pajamas Green/Pajamas Green_2.png",
    "img/produk/Pajamas/Pajamas Green/Pajamas Green_3.png",
    "img/produk/Pajamas/Pajamas Green/Pajama Green_4.png"),
  product(15, "Pajamas", "Leopard Pink",
    "Motif leopard merah muda dengan celana panjang.",
    [
      "Atasan berkerah dengan kancing depan dan lengan pendek.",
      "Celana panjang senada.",
      "All Size — lingkar dada 115 cm, panjang baju 70 cm, panjang celana 100 cm.",
      "Big Size — lingkar dada 140 cm, panjang baju 75 cm, panjang celana 105 cm."
    ],
    "img/produk/Pajamas/Pajamas Leopard Pink/Pink Leopard Pink_1.png",
    "img/produk/Pajamas/Pajamas Leopard Pink/Pink Leopard Pink_2.png",
    "img/produk/Pajamas/Pajamas Leopard Pink/Pink Leopard Pink_3.png",
    "img/produk/Pajamas/Pajamas Leopard Pink/Pink Leopard Pink_4.png"),
  product(16, "Pajamas", "Pink",
    "Piyama merah muda berlengan panjang dengan celana senada.",
    [
      "Atasan berkerah dengan kancing depan dan lengan panjang.",
      "Celana panjang senada.",
      "All Size — lingkar dada 115 cm, panjang baju 70 cm, panjang celana 100 cm.",
      "Big Size — lingkar dada 140 cm, panjang baju 75 cm, panjang celana 105 cm."
    ],
    "img/produk/Pajamas/Pajamas Pink/Pajamas Pink_1.png",
    "img/produk/Pajamas/Pajamas Pink/Pajamas Pink_2.png",
    "img/produk/Pajamas/Pajamas Pink/Pajamas Pink_3.png",
    "img/produk/Pajamas/Pajamas Pink/Pajamas Pink_4.png",
    "img/produk/Pajamas/Pajamas Pink/Pajamas Pink_5.png"),
  product(17, "Pajamas", "Polkadot Butter Yellow",
    "Polkadot kecil pada setelan pendek berwarna kuning mentega.",
    [
      "Atasan berkerah dengan kancing depan dan lengan pendek.",
      "Celana pendek senada.",
      "All Size — lingkar dada 115 cm, panjang baju 70 cm, panjang celana 45 cm.",
      "Big Size — lingkar dada 140 cm, panjang baju 75 cm, panjang celana 55 cm."
    ],
    "img/produk/Pajamas/Pajamas Polkadot Butter Yellow/Pokladot Butter Yellow_1.png",
    "img/produk/Pajamas/Pajamas Polkadot Butter Yellow/Pokladot Butter Yellow_2.png",
    "img/produk/Pajamas/Pajamas Polkadot Butter Yellow/Pokladot Butter Yellow_3.png"),
  product(18, "Pajamas", "Sahara",
    "Piyama lengan panjang bermotif abstrak bernuansa pasir.",
    [
      "Atasan berkerah dengan kancing depan dan lengan panjang.",
      "Celana panjang senada.",
      "All Size — lingkar dada 115 cm, panjang baju 70 cm, panjang celana 100 cm.",
      "Big Size — lingkar dada 140 cm, panjang baju 75 cm, panjang celana 105 cm."
    ],
    "img/produk/Pajamas/Pajamas Sahara/Pajamas Sahara_1.png",
    "img/produk/Pajamas/Pajamas Sahara/Pajamas Sahara_2.png",
    "img/produk/Pajamas/Pajamas Sahara/Pajamas Sahara_3.png",
    "img/produk/Pajamas/Pajamas Sahara/Pajamas Sahara_4.png",
    "img/produk/Pajamas/Pajamas Sahara/Pajamas Sahara_5.png"),
  product(19, "Pajamas", "Salur Blue – Celana Panjang",
    "Atasan lengan pendek dan celana panjang bergaris biru putih.",
    [
      "Atasan berkerah dengan kancing depan dan lengan pendek.",
      "Celana panjang senada.",
      "Bahan rayon premium.",
      "All Size — lingkar dada 115 cm, panjang baju 70 cm, panjang celana 100 cm.",
      "Big Size — lingkar dada 140 cm, panjang baju 75 cm, panjang celana 105 cm."
    ],
    "img/produk/Pajamas/Pajamas Salur Blue/Lengan Pendek_Celana Panjang/1. Salur Blue_PDPJ_1.png",
    "img/produk/Pajamas/Pajamas Salur Blue/Lengan Pendek_Celana Panjang/1. Salur Blue_PDPJ_2.png",
    "img/produk/Pajamas/Pajamas Salur Blue/Lengan Pendek_Celana Panjang/1. Salur Blue_PDPJ_3.png",
    "img/produk/Pajamas/Pajamas Salur Blue/Lengan Pendek_Celana Panjang/1. Salur Blue_PDPJ_4.png"),
  product(20, "Pajamas", "Salur Blue – Celana Pendek",
    "Atasan dan celana pendek dengan garis biru putih.",
    [
      "Atasan berkerah dengan kancing depan dan lengan pendek.",
      "Celana pendek senada.",
      "All Size — lingkar dada 115 cm, panjang baju 70 cm, panjang celana 45 cm.",
      "Big Size — lingkar dada 140 cm, panjang baju 75 cm, panjang celana 55 cm."
    ],
    "img/produk/Pajamas/Pajamas Salur Blue/Lengan Pendek_Celana Pendek/1. Pajamas Salur Blue_1.png",
    "img/produk/Pajamas/Pajamas Salur Blue/Lengan Pendek_Celana Pendek/1. Pajamas Salur Blue_2.png",
    "img/produk/Pajamas/Pajamas Salur Blue/Lengan Pendek_Celana Pendek/1. Pajamas Salur Blue_3.png",
    "img/produk/Pajamas/Pajamas Salur Blue/Lengan Pendek_Celana Pendek/1. Pajamas Salur Blue_4.png",
    "img/produk/Pajamas/Pajamas Salur Blue/Lengan Pendek_Celana Pendek/1. Pajamas Salur Blue_5.png"),
  product(10, "One Set", "Azalea Lurus",
    "Atasan lurus bermotif dedaunan hijau dan bunga jingga.",
    [
      "Atasan lengan panjang berpotongan lurus dan celana panjang lebar bermotif senada.",
      "All Size — lingkar dada 115 cm, panjang baju 70 cm, panjang celana 100 cm.",
      "Big Size — lingkar dada 140 cm, panjang baju 75 cm, panjang celana 105 cm."
    ],
    "img/produk/One Set/One Set Azalea/2. One Set Azalea_Lurus/One Set Azalea_Lurus_1.png",
    "img/produk/One Set/One Set Azalea/2. One Set Azalea_Lurus/One Set Azalea_Lurus_2.png",
    "img/produk/One Set/One Set Azalea/2. One Set Azalea_Lurus/One Set Azalea_Lurus_3.png",
    "img/produk/One Set/One Set Azalea/2. One Set Azalea_Lurus/One Set Azalea_Lurus_4.png"),
  product(11, "One Set", "Azalea Serut",
    "Atasan serut dengan motif botani bernuansa krem.",
    [
      "Atasan lengan panjang dengan serut di pinggang dan celana panjang lebar bermotif senada.",
      "All Size — lingkar dada 115 cm, panjang baju 70 cm, panjang celana 100 cm.",
      "Big Size — lingkar dada 140 cm, panjang baju 75 cm, panjang celana 105 cm."
    ],
    "img/produk/One Set/One Set Azalea/1. One Set Azalea_Srut/One Set Azalea_Serut_1.png",
    "img/produk/One Set/One Set Azalea/1. One Set Azalea_Srut/One Set Azalea_Serut_2.png",
    "img/produk/One Set/One Set Azalea/1. One Set Azalea_Srut/One Set Azalea_Serut_3.png",
    "img/produk/One Set/One Set Azalea/1. One Set Azalea_Srut/One Set Azalea_Serut_4.png"),
  product(8, "One Set", "Floral Pastel Lurus",
    "Atasan lurus dan celana lebar bermotif bunga pastel.",
    [
      "Atasan lengan panjang berpotongan lurus dan celana panjang lebar bermotif senada.",
      "Bahan rayon.",
      "All Size — lingkar dada 115 cm, panjang baju 70 cm, panjang celana 100 cm.",
      "Big Size — lingkar dada 140 cm, panjang baju 75 cm, panjang celana 105 cm."
    ],
    "img/produk/One Set/One Set Floral Pastel/One Set Floral Pastel Lurus/One Set Floral Pastel_Lurus_1.png",
    "img/produk/One Set/One Set Floral Pastel/One Set Floral Pastel Lurus/One Set Floral Pastel_Lurus_2.png",
    "img/produk/One Set/One Set Floral Pastel/One Set Floral Pastel Lurus/One Set Floral Pastel_Lurus_3.png",
    "img/produk/One Set/One Set Floral Pastel/One Set Floral Pastel Lurus/One Set Floral Pastel_Lurus_4.png"),
  product(9, "One Set", "Floral Pastel Serut",
    "Atasan serut dan celana panjang bermotif bunga pastel.",
    [
      "Atasan lengan panjang dengan serut di pinggang dan celana panjang lebar bermotif senada.",
      "Bahan rayon.",
      "All Size — lingkar dada 115 cm, panjang baju 70 cm, panjang celana 100 cm.",
      "Big Size — lingkar dada 140 cm, panjang baju 75 cm, panjang celana 105 cm."
    ],
    "img/produk/One Set/One Set Floral Pastel/One Set Floral Pastel Srut/One Set Floral Pastel_Srut_1.png",
    "img/produk/One Set/One Set Floral Pastel/One Set Floral Pastel Srut/One Set Floral Pastel_Srut_2.png",
    "img/produk/One Set/One Set Floral Pastel/One Set Floral Pastel Srut/One Set Floral Pastel_Srut_3.png",
    "img/produk/One Set/One Set Floral Pastel/One Set Floral Pastel Srut/One Set Floral Pastel_Srut_4.png"),
  product(12, "One Set", "Pretty Bloom",
    "Setelan bermotif bunga merah besar dengan dasar krem.",
    [
      "Atasan lengan panjang berpotongan lurus dan celana panjang lebar bermotif senada.",
      "All Size — lingkar dada 115 cm, panjang baju 70 cm, panjang celana 100 cm.",
      "Big Size — lingkar dada 140 cm, panjang baju 75 cm, panjang celana 105 cm."
    ],
    "img/produk/One Set/One Set Pretty Bloom/One Set Pretty Bloom_1.png",
    "img/produk/One Set/One Set Pretty Bloom/One Set Pretty Bloom_2.png",
    "img/produk/One Set/One Set Pretty Bloom/One Set Pretty Bloom_3.png",
    "img/produk/One Set/One Set Pretty Bloom/One Set Pretty Bloom_4.png"),
  product(1, "Gamis", "Anaya Flora",
    "Bunga bernuansa kuning keemasan dengan aksen daun hijau.",
    [
      "Kerah mandarin, kancing depan, dan lengan panjang bermanset.",
      "Saku samping dan aksen rimpel di bagian bawah.",
      "Bahan rayon premium.",
      "All Size — lingkar dada 115 cm, panjang baju 130 cm.",
      "Big Size — lingkar dada 140 cm, panjang baju 135 cm."
    ],
    "img/produk/Gamis/Gamis Anaya Flora/Gamis Anaya Flora_1.png",
    "img/produk/Gamis/Gamis Anaya Flora/Gamis Anaya Floral_2.png",
    "img/produk/Gamis/Gamis Anaya Flora/Gamis Anaya Floral_3.png",
    "img/produk/Gamis/Gamis Anaya Flora/Gamis Anaya Flora_4.png"),
  product(2, "Gamis", "Rosella Bloom",
    "Bunga merah muda di atas dasar merah bernuansa anggur.",
    [
      "Kerah mandarin, kancing depan, dan lengan panjang bermanset.",
      "Saku samping dan aksen rimpel di bagian bawah.",
      "All Size — lingkar dada 115 cm, panjang baju 130 cm.",
      "Big Size — lingkar dada 140 cm, panjang baju 135 cm."
    ],
    "img/produk/Gamis/Gamis Rosella Bloom/Gamis Rosella Bloom_1.png",
    "img/produk/Gamis/Gamis Rosella Bloom/Gamis Rosella Bloom_2.png",
    "img/produk/Gamis/Gamis Rosella Bloom/Gamis Rosella Bloom_3.png",
    "img/produk/Gamis/Gamis Rosella Bloom/Gamis Rosella Bloom_4.png"),
  product(3, "Mukenah", "Nayara Blue",
    "Motif bunga lembut dalam nuansa biru muda.",
    mukenahSpecs,
    "img/produk/Mukenah/Nayara Blue/Nayara Blue_1.png",
    "img/produk/Mukenah/Nayara Blue/Nayara Blue_2.png"),
  product(4, "Mukenah", "Nayara Cream",
    "Warna krem hangat dengan motif bunga halus.",
    mukenahSpecs,
    "img/produk/Mukenah/Nayara Cream/Nayara Cream_1.png",
    "img/produk/Mukenah/Nayara Cream/Nayara Cream_2.png"),
  product(5, "Mukenah", "Nayara Green",
    "Hijau lembut dengan motif bunga bernuansa pastel.",
    mukenahSpecs,
    "img/produk/Mukenah/Nayara Green/Nayara Green_1.png",
    "img/produk/Mukenah/Nayara Green/Nayara Green_2.png",
    "img/produk/Mukenah/Nayara Green/Nayara Green_3.png"),
  product(6, "Mukenah", "Nayara Noir",
    "Motif bunga terang yang kontras dengan dasar hitam.",
    mukenahSpecs,
    "img/produk/Mukenah/Nayara Noir/Nayara Noir_1.png",
    "img/produk/Mukenah/Nayara Noir/Nayara Noir_2.png",
    "img/produk/Mukenah/Nayara Noir/Nayara Noir_3.png",
    "img/produk/Mukenah/Nayara Noir/Nayara Noir_4.png"),
  product(7, "Mukenah", "Nayara Violet",
    "Ungu lilac dengan motif bunga senada.",
    mukenahSpecs,
    "img/produk/Mukenah/Nayara Violet/Nayara Violet_1.png",
    "img/produk/Mukenah/Nayara Violet/Nayara Violet_2.png"),
];

let cart = [];
let detailProduct = null;
let detailQty = 1;
let detailVariant = "";
let detailColor = "";
let detailSize = "";
let detailImage = "";
let checkoutMode = "detail";
let productSearchQuery = "";
let productCategoryFilter = "";
let productPage = 1;
const productsPerPage = 8;

function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(number);
}

function priceLabel(amount) {
  return amount > 0 ? formatRupiah(amount) : "Tanya admin";
}

function renderCategoryPrices() {
  const list = document.getElementById("categoryPrices");
  list.innerHTML = Object.entries(categoryPrices).map(([name, price]) => {
    const message = `Halo Admin Pertiwi Fashion, boleh lihat pilihan model dan ukuran ${name} yang tersedia?`;
    return `<a class="category-price" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}" target="_blank" rel="noopener">
      <span>${name}</span><strong>${priceLabel(price)}</strong>
      <i class="bi bi-whatsapp" aria-label="Tanya model ke admin"></i>
    </a>`;
  }).join("");
}

function renderProductVisual(
  product,
  extraClass = "",
  imagePath = product.cardImage,
) {
  if (imagePath?.startsWith("img/")) {
    return `<img class="product-photo ${extraClass}" src="${imagePath}" alt="${product.name}" loading="lazy" />`;
  }

  return `
    <div class="fashion-visual ${imagePath || product.visualClass || ""} ${extraClass}">
      <i class="bi ${product.icon}"></i>
      <span>${product.category}</span>
    </div>
  `;
}

function renderProducts() {
  const productList = document.getElementById("productList");
  const productPagination = document.getElementById("productPagination");
  const productFilterStatus = document.getElementById("productFilterStatus");
  const keyword = productSearchQuery.trim().toLowerCase().replaceAll("piyama", "pajamas").replace(/\bmukena\b/g, "mukenah");
  const visibleProducts = products.filter((product) => {
    const matchesKeyword = keyword
      ? [product.name, product.category, product.desc, product.unit, ...product.specs]
          .join(" ")
          .toLowerCase()
          .includes(keyword)
      : true;
    const matchesCategory = productCategoryFilter
      ? product.category.toLowerCase() === productCategoryFilter.toLowerCase()
      : true;

    return matchesKeyword && matchesCategory;
  });
  document.querySelectorAll(".collection-tabs a").forEach(link => {
    link.setAttribute("aria-current", String(link.dataset.categoryFilter === productCategoryFilter));
  });
  if (productFilterStatus) {
    productFilterStatus.innerHTML = productCategoryFilter
      ? `<span>Menampilkan kategori ${productCategoryFilter}</span><button type="button" class="clear-product-filter" aria-label="Tampilkan semua produk">Hapus filter <i class="bi bi-x"></i></button>`
      : "";
  }
  const totalPages = Math.ceil(visibleProducts.length / productsPerPage);
  productPage = Math.min(Math.max(productPage, 1), totalPages || 1);
  const pageStart = (productPage - 1) * productsPerPage;
  const pagedProducts = visibleProducts.slice(
    pageStart,
    pageStart + productsPerPage,
  );

  if (visibleProducts.length === 0) {
    productList.innerHTML = `
      <div class="col-12">
        <div class="product-empty-state">
          <i class="bi bi-search"></i>
          <h5>Produk tidak ditemukan</h5>
          <p>Coba gunakan kata kunci lain.</p>
        </div>
      </div>
    `;
    if (productPagination) {
      productPagination.innerHTML = "";
    }
    return;
  }

  productList.innerHTML = pagedProducts
    .map(
      (product) => `
    <div class="col-md-6 col-lg-3">
      <article class="product-card">
        <button type="button" class="product-img product-image-button ${product.cardImage ? "product-img-photo" : ""}" onclick="openProductDetail(${product.id})" aria-label="Lihat detail ${product.name}" aria-haspopup="dialog">
          ${renderProductVisual(product)}
          <span class="product-image-hint">Lihat detail ↗</span>
        </button>
        <div class="product-body">
          <div class="product-category">${product.category}</div>
          <h5 class="product-title">${product.name}</h5>
          <p class="product-desc">${product.desc}</p>
          <div class="product-meta">
            <strong class="product-price">${priceLabel(product.price)}</strong>
            <span class="product-unit">${product.unit}</span>
          </div>
          ${product.options?.colors?.length ? `<div class="product-swatches" aria-label="Pilihan warna">${product.options.colors.map((color) => `<span class="product-swatch" style="--swatch-color: ${color.value}" title="${color.name}" aria-label="${color.name}"></span>`).join("")}</div>` : ""}
          <div class="product-actions">
            <button class="btn btn-success" type="button" onclick="addToCart(${product.id})">
              <i class="bi bi-bag-plus"></i> ${product.options.sizes.length > 1 ? "Pilih ukuran" : "Tambah ke keranjang"}
            </button>
            <button class="product-detail-link" type="button" onclick="openProductDetail(${product.id})">
              Lihat detail <i class="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>
      </article>
    </div>
  `,
    )
    .join("");

  renderProductPagination(visibleProducts.length, totalPages);
}

function renderProductPagination(totalProducts, totalPages) {
  const productPagination = document.getElementById("productPagination");
  if (!productPagination) return;

  if (totalProducts <= productsPerPage) {
    productPagination.innerHTML = "";
    return;
  }

  productPagination.innerHTML = `
    <button
      type="button"
      class="product-page-btn"
      onclick="changeProductPage(-1)"
      ${productPage === 1 ? "disabled" : ""}
    >
      <i class="bi bi-chevron-left"></i> Sebelumnya
    </button>
    <span>Halaman ${productPage} dari ${totalPages}</span>
    <button
      type="button"
      class="product-page-btn"
      onclick="changeProductPage(1)"
      ${productPage === totalPages ? "disabled" : ""}
    >
      Berikutnya <i class="bi bi-chevron-right"></i>
    </button>
  `;
}

function changeProductPage(change) {
  productPage += change;
  renderProducts();
  document.getElementById("produk")?.scrollIntoView({ behavior: "smooth" });
}

function getProductGallery(product) {
  return product.gallery && product.gallery.length
    ? product.gallery
    : [product.visualClass || "visual-daster"];
}

function getMarketplaceSearchUrl(platform, productName = "") {
  const query = `Pertiwi Fashion ${productName}`.trim();
  return `${marketplaceSearchUrls[platform]}${encodeURIComponent(query)}`;
}

function openProductDetail(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  selectDetailProduct(product);
  const modalElement = document.getElementById("productDetailModal");
  const modal = bootstrap.Modal.getOrCreateInstance(modalElement);
  modal.show();
}

function selectDetailProduct(product) {
  detailProduct = product;
  detailQty = 1;
  detailVariant = product.variants?.[0] || "";
  detailColor = product.options?.colors?.[0]?.name || "";
  detailSize = product.options?.sizes?.[0] || "";
  detailImage = getProductGallery(product)[0];

  renderProductDetail();
}

function moveSlide(step) {
  const slides = detailProduct.gallery;
  if (slides.length < 2) return;
  showSlide((slides.indexOf(detailImage) + step + slides.length) % slides.length);
}

function showSlide(index) {
  const gallery = document.querySelector("#productDetailContent .product-detail-gallery");
  detailImage = detailProduct.gallery[index];
  const image = gallery.querySelector(".detail-visual");
  image.src = detailImage;
  image.alt = detailProduct.name + " · Foto " + (index + 1);
  gallery.querySelector(".slide-position").textContent = index + 1;
  gallery.querySelectorAll(".detail-thumbs button").forEach((button, i) => {
    button.setAttribute("aria-current", String(i === index));
  });
}

function renderProductDetail() {
  const content = document.getElementById("productDetailContent");
  if (!content || !detailProduct) return;

  const product = detailProduct;
  const slides = product.gallery;
  const position = slides.indexOf(detailImage) + 1;
  const variants = product.variants || [];
  const options = product.options;

  content.innerHTML = `
    <div class="product-detail-layout">
      <div class="product-detail-gallery">
        <div class="detail-main-image">
          ${renderProductVisual(product, "detail-visual", detailImage)}
        </div>
        ${slides.length > 1 ? `
          <div class="slide-controls">
            <button type="button" aria-label="Foto sebelumnya" onclick="moveSlide(-1)">&#8592;</button>
            <span aria-live="polite" aria-atomic="true">
              Foto <span class="slide-position">${position}</span> / ${slides.length}
            </span>
            <button type="button" aria-label="Foto berikutnya" onclick="moveSlide(1)">&#8594;</button>
          </div>
          <div class="detail-thumbs" role="group" aria-label="Foto ${product.name}">
            ${slides.map((image, index) => `
              <button type="button" aria-current="${image === detailImage}"
                aria-label="Lihat foto ${index + 1}" onclick="showSlide(${index})">
                ${renderProductVisual(product, "detail-thumb-visual", image)}
              </button>
            `).join("")}
          </div>
        ` : ""}
        <div class="detail-share">
          <span>Kunjungi toko:</span>
          <a href="${getMarketplaceSearchUrl("tiktok", product.name)}" target="_blank" rel="noopener noreferrer" aria-label="Cari ${product.name} di TikTok">
            <img src="img/sosmed/tiktok.png" alt="TikTok" />
          </a>
          <a href="${getMarketplaceSearchUrl("shopee", product.name)}" target="_blank" rel="noopener noreferrer" aria-label="Cari ${product.name} di Shopee">
            <img src="img/sosmed/shopee.png" alt="Shopee" />
          </a>
        </div>
      </div>

      <div class="product-detail-info">
        <div class="detail-title-row">
          <div>
            <span class="detail-label">Koleksi Pertiwi</span>
            <h3>${product.name}</h3>
          </div>
        </div>

        <div class="detail-price-box">
          <span>Harga</span>
          <strong>${priceLabel(product.price)}</strong>
          <small>${product.unit}</small>
        </div>

        ${
          options
            ? `
          ${options.colors?.length ? `
          <div class="detail-option-row align-start">
            <span>Warna</span>
            <div class="detail-variants">
              ${options.colors
                .map(
                  (color) => `
                    <button
                      class="detail-color-option ${color.name === detailColor ? "active" : ""}"
                      type="button"
                      onclick="setDetailColor('${color.name}')"
                    >
                      <span class="detail-color-swatch" style="--swatch-color: ${color.value}"></span>
                      ${color.name}
                    </button>
                  `,
                )
                .join("")}
            </div>
          </div>
          ` : ""}
          ${product.sizeChart ? `
            <a class="d-inline-block mb-2 text-success" href="${product.sizeChart}" target="_blank" rel="noopener">
              Lihat tabel ukuran lengkap (tab baru)
            </a>
          ` : ""}
          ${options.sizes?.length ? `
          <div class="detail-option-row align-start">
            <span>Ukuran</span>
            <div class="detail-variants">
              ${options.sizes.length === 1 ? `<strong>${options.sizes[0]}</strong>` : options.sizes
                .map(
                  (size) => `
                    <button
                      class="${size === detailSize ? "active" : ""}"
                      type="button"
                      aria-pressed="${size === detailSize}"
                      onclick="setDetailSize('${size}')"
                    >
                      ${size}
                    </button>
                  `,
                )
                .join("")}
            </div>
          </div>
          ` : ""}
        `
            : variants.length
              ? `
          <div class="detail-option-row align-start">
            <span>Warna</span>
            <div class="detail-variants">
              ${variants
                .map(
                  (variant) => `
                    <button
                      class="${variant === detailVariant ? "active" : ""}"
                      type="button"
                      onclick="setDetailVariant('${variant}')"
                    >
                      ${variant}
                    </button>
                  `,
                )
                .join("")}
            </div>
          </div>
        `
              : ""
        }

        <div class="detail-option-row">
          <span>Jumlah</span>
          <div class="detail-qty">
            <button type="button" onclick="changeDetailQty(-1)">-</button>
            <strong>${detailQty}</strong>
            <button type="button" onclick="changeDetailQty(1)">+</button>
          </div>
        </div>

        <div class="detail-actions">
          <button class="detail-cart-btn" type="button" onclick="addDetailToCart()">
            <i class="bi bi-list-check"></i> Tambahkan Permintaan
          </button>
          <button class="detail-buy-btn" type="button" onclick="buyDetailNow()">
            Pesan via WhatsApp
          </button>
        </div>
      </div>
    </div>

    <div class="product-detail-tabs">
      <div class="detail-section">
        <h4>Deskripsi Produk</h4>
        <p>${product.detail || product.desc}</p>
        <ul>
          <li>Kategori: ${product.category}</li>
          <li>Satuan: ${product.unit}</li>
          ${(product.specs || []).map((spec) => `<li>${spec}</li>`).join("")}
        </ul>
      </div>
      
    </div>
  `;
  if (slides.length < 2) return;
  const photo = content.querySelector(".detail-main-image");
  let start;
  photo.ontouchstart = event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  };
  photo.ontouchend = event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) moveSlide(dx < 0 ? 1 : -1);
  };
}

function setDetailVariant(variant) {
  detailVariant = variant;
  renderProductDetail();
}

function setDetailColor(color) {
  detailColor = color;
  const selectedColor = detailProduct?.options?.colors?.find(
    (option) => option.name === color,
  );
  if (selectedColor?.image) detailImage = selectedColor.image;
  renderProductDetail();
}

function setDetailSize(size) {
  if (!detailProduct?.options.sizes.includes(size)) return;
  detailSize = size;
  renderProductDetail();
}

function getSelectedDetailVariant() {
  if (detailProduct?.options) {
    return [detailSize, detailColor].filter(Boolean).join(" - ");
  }
  return detailVariant;
}

function changeDetailQty(change) {
  detailQty = Math.max(1, detailQty + change);
  renderProductDetail();
}

function addDetailToCart() {
  if (!detailProduct) return;

  const selectedVariant = getSelectedDetailVariant();
  const existingItem = cart.find(
    (item) => item.id === detailProduct.id && item.variant === selectedVariant,
  );
  if (existingItem) {
    existingItem.qty += detailQty;
    existingItem.variant = selectedVariant;
  } else {
    cart.push({
      ...detailProduct,
      qty: detailQty,
      variant: selectedVariant,
    });
  }

  renderCart();
}

function buyDetailNow() {
  if (!detailProduct) return;

  checkoutMode = "detail";
  renderOrderSummaryModal();

  const productModalElement = document.getElementById("productDetailModal");
  const paymentModalElement = document.getElementById("paymentMethodModal");
  const productModal = bootstrap.Modal.getInstance(productModalElement);
  if (productModal) {
    productModal.hide();
  }

  const paymentModal = bootstrap.Modal.getOrCreateInstance(paymentModalElement);
  paymentModal.show();
}

function buyProductNow(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  detailProduct = product;
  detailQty = 1;
  detailVariant = product.variants?.[0] || "";
  detailColor = product.options?.colors?.[0]?.name || "";
  detailSize = product.options?.sizes?.[0] || "";
  detailImage = getProductGallery(product)[0];
  checkoutMode = "detail";

  renderOrderSummaryModal();

  const paymentModalElement = document.getElementById("paymentMethodModal");
  const paymentModal = bootstrap.Modal.getOrCreateInstance(paymentModalElement);
  paymentModal.show();
}

const productGrams = { Pajamas: 400, Mukenah: 600 };

function packageWeight(items) {
  if (items.some(item => !productGrams[item.category])) return "Konfirmasi admin";
  return items.reduce((grams, item) => grams + productGrams[item.category] * item.qty, 100) + " gram";
}

function renderOrderSummaryModal() {
  const content = document.getElementById("paymentContent");
  if (!content) return;

  const orderSummary = getCheckoutSummary();
  if (!orderSummary) return;

  const subtotal = orderSummary.items.every(item => item.price > 0)
    ? formatRupiah(orderSummary.total)
    : "Tunggu konfirmasi admin";

  content.innerHTML = `
    <div class="payment-layout order-summary-layout">
      <div class="payment-summary">
        <span>Ringkasan Pesanan</span>
        <h4>${orderSummary.title}</h4>
        <p>${orderSummary.subtitle}</p>

        <div class="payment-items">
          ${orderSummary.items
            .map(
              (item) => `
                <div>
                  <span>${item.name}</span>
                  <strong>${priceLabel(item.price * item.qty)}</strong>
                  <small><b class="order-size">Ukuran: ${item.variant}</b> · ${item.unit} × ${item.qty}</small>
                </div>
              `,
            )
            .join("")}
        </div>
        <div class="payment-summary-row">
          <small>Jumlah Item</small>
          <strong>${orderSummary.qty}</strong>
        </div>
        <div class="payment-summary-row">
          <small>Subtotal produk</small>
          <strong>${subtotal}</strong>
        </div>
        <p class="mt-3 mb-2">
          <strong>Dikirim dari</strong><br>
          ${shippingOrigin.village}, Kec. ${shippingOrigin.district},
          Kab. ${shippingOrigin.regency}, ${shippingOrigin.province} ${shippingOrigin.postalCode}
        </p>
        <p>Estimasi berat termasuk kemasan <strong>${packageWeight(orderSummary.items)}</strong>.</p>
        <div class="payment-summary-note">
          <small>Admin akan mengonfirmasi stok, minimum pembelian, harga, dan ongkir melalui WhatsApp.</small>
        </div>
      </div>

      <div class="payment-methods order-summary-action">
        <div class="payment-section-header">
          <span>Informasi Pelanggan</span>
          <small>Lengkapi data penerima untuk meminta ongkir melalui WhatsApp.</small>
        </div>
        <div class="checkout-form-group">
          <label for="customerFullName">Nama Lengkap</label>
          <input id="customerFullName" type="text" placeholder="Masukkan nama lengkap" />
        </div>

        <div class="checkout-form-group">
          <label for="checkoutPhone">Nomor WhatsApp</label>
          <input id="checkoutPhone" type="tel" autocomplete="tel" placeholder="Contoh 081234567890" />
        </div>
        <div class="checkout-form-group">
          <label for="checkoutSizes">Ukuran yang dipilih</label>
          <output id="checkoutSizes">${orderSummary.items.map(item =>
            `<span>${orderSummary.items.length > 1 ? item.name + " · " : ""}<b>${item.variant}</b> × ${item.qty}</span>`
          ).join("")}</output>
        </div>
        <div class="checkout-form-group">
          <label for="checkoutVariant">Catatan tambahan (opsional)</label>
          <input id="checkoutVariant" placeholder="Contoh, bungkus terpisah" />
        </div>
        <div class="checkout-form-group">
          <label for="customerAddress">Alamat Lengkap Penerima</label>
          <textarea id="customerAddress" rows="3" placeholder="Jalan, nomor rumah, kelurahan, kecamatan, kabupaten/kota, provinsi, dan kode pos"></textarea>
        </div>

        <div class="payment-note">
          <i class="bi bi-whatsapp"></i>
          <p>Kirim pesanan untuk mengetahui total termasuk ongkir. Tunggu konfirmasi admin sebelum membayar.</p>
        </div>

        <button class="payment-confirm-btn" type="button" onclick="sendOrderToWhatsApp()">
          <i class="bi bi-whatsapp"></i> Hubungi Admin Pertiwi Fashion
        </button>

        <details class="mt-3 border-top pt-3">
          <summary class="fw-bold">Sudah dapat total? Lihat cara bayar</summary>
          <p class="my-3">Bayar sesuai total termasuk ongkir yang dikonfirmasi admin ya, Kak.</p>
          <label for="checkoutMethod" class="fw-bold">Metode pembayaran</label>
          <select id="checkoutMethod" class="form-select my-2" onchange="showPaymentMethod(this.value)">
            <option value="Mandiri">Transfer Bank Mandiri</option>
            <option value="QRIS">QRIS</option>
          </select>
          <div id="mandiriInfo" class="bg-light rounded p-3">
            Silakan transfer ke rekening Bank Mandiri<br>
            <strong class="fs-5" id="mandiriNumber">134-00-0002575-8</strong><br>
            Atas nama Maya Priyadi<br>
            <button type="button" class="btn btn-outline-dark btn-sm mt-2" onclick="copyMandiriNumber(this)">Salin nomor rekening</button>
          </div>
          <div id="qrisInfo" hidden>
            Pindai QRIS dan pastikan penerimanya PERTIWI FASHION. Masukkan nominal secara manual.
            <a href="img/qris-pertiwi.jpeg" target="_blank" rel="noopener">
              <img class="img-fluid d-block" src="img/qris-pertiwi.jpeg" alt="QRIS Pertiwi Fashion, buka ukuran penuh">
            </a>
            <a href="img/qris-pertiwi.jpeg" download>Unduh gambar QRIS</a>
          </div>
          <p class="mt-3 mb-0">Setelah membayar, lampirkan foto bukti pembayaran di chat WhatsApp agar pesanan bisa segera kami proses. Terima kasih! ❤️</p>
          <button class="payment-confirm-btn" type="button" onclick="sendOrderToWhatsApp(true)">
            <i class="bi bi-whatsapp"></i> Konfirmasi Pembayaran
          </button>
        </details>
      </div>
    </div>
  `;
}

function showPaymentMethod(method) {
  document.getElementById("mandiriInfo").hidden = method !== "Mandiri";
  document.getElementById("qrisInfo").hidden = method !== "QRIS";
}

async function copyMandiriNumber(button) {
  const number = document.getElementById("mandiriNumber").textContent.replaceAll("-", "");
  try {
    await navigator.clipboard.writeText(number);
    button.textContent = "Nomor tersalin";
  } catch {
    window.prompt("Salin nomor rekening Mandiri", number);
  }
}

function sendOrderToWhatsApp(confirmPayment = false) {
  const orderSummary = getCheckoutSummary();
  if (!orderSummary) return;

  const customerName = document
    .getElementById("customerFullName")
    ?.value.trim();
  const customerAddress = document
    .getElementById("customerAddress")
    ?.value.trim();

  if (!customerName) {
    alert("Nama lengkap wajib diisi.");
    document.getElementById("customerFullName")?.focus();
    return;
  }

  const phone = document.getElementById("checkoutPhone");
  const number = phone.value.replace(/[\s()-]/g, "");
  if (!/^\+?[0-9]{9,15}$/.test(number)) {
    alert("Masukkan nomor WhatsApp yang valid.");
    phone.focus();
    return;
  }

  if (!customerAddress) {
    alert("Alamat lengkap wajib diisi.");
    document.getElementById("customerAddress")?.focus();
    return;
  }

  const lines = [
    "Halo Admin Pertiwi Fashion,",
    `Nama: ${customerName}`,
    `Alamat lengkap: ${customerAddress}`,
    `WhatsApp: ${number}`,
    confirmPayment ? "Konfirmasi pembayaran pesanan:" : "Saya ingin memesan:",
    "",
  ];

  orderSummary.items.forEach((item, index) => {
    lines.push(`${index + 1}. ${item.name}`);
    if (item.variant) {
      lines.push(`   Ukuran: ${item.variant}`);
    }
    lines.push(`   Qty: ${item.qty}`);
    lines.push(`   Satuan: ${item.unit}`);
    lines.push(`   Harga: ${priceLabel(item.price)}`);
    lines.push("");
  });

  if (orderSummary.items.every(item => item.price > 0)) {
    lines.push(`Subtotal tanpa ongkir: ${formatRupiah(orderSummary.total)}`);
  }
  lines.push(`Estimasi berat termasuk kemasan: ${packageWeight(orderSummary.items)}`);
  const notes = document.getElementById("checkoutVariant").value.trim();
  if (notes) lines.push(`Catatan: ${notes}`);
  lines.push(
    confirmPayment
      ? `Metode pembayaran: ${document.getElementById("checkoutMethod").value}. Mohon periksa bukti pembayaran saya. Terima kasih!`
      : "Mohon cek stok dan informasikan ongkir serta total pembayaran ke alamat di atas. Terima kasih!",
  );

  window.open(
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`,
    "_blank",
  );
}

function getCheckoutSummary() {
  if (checkoutMode === "cart") {
    if (cart.length === 0) return null;

    const qty = cart.reduce((sum, item) => sum + item.qty, 0);

    return {
      title: "Ringkasan Permintaan",
      subtitle: `${cart.length} produk | ${qty} item`,
      items: cart,
      qty,
      total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    };
  }

  if (!detailProduct) return null;

  const selectedVariant = getSelectedDetailVariant();
  return {
    title: detailProduct.name,
    subtitle: detailProduct.unit,
    items: [
      {
        ...detailProduct,
        qty: detailQty,
        variant: selectedVariant,
      },
    ],
    qty: detailQty,
    total: detailProduct.price * detailQty,
  };
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  if (product.options.sizes.length > 1) return openProductDetail(productId);

  const variant = product.options.sizes[0];
  const existingItem = cart.find(item => item.id === productId && item.variant === variant);
  if (existingItem) existingItem.qty += 1;
  else cart.push({ ...product, variant, qty: 1 });

  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

  const subtotal = document.getElementById("cartSubtotal");
  subtotal.hidden = !cart.length;
  subtotal.textContent = cart.every(item => item.price > 0)
    ? "Subtotal tanpa ongkir " + formatRupiah(cart.reduce((sum, item) => sum + item.price * item.qty, 0))
    : "Subtotal dikonfirmasi admin";
  cartCount.innerText = totalQty;
  cartTotal.innerText = `${totalQty} item`;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="text-center text-muted py-4">
        <i class="bi bi-cart-x fs-1"></i>
        <p class="mt-2">Daftar permintaan masih kosong.</p>
      </div>
    `;
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item, index) => `
    <div class="cart-item">
      <div>
        <h6>${item.name}</h6>
        <small>${item.variant ? `${item.variant} | ` : ""}${item.unit} x ${item.qty}</small>
      </div>

      <div class="text-end">
        <div class="mb-2">
          <button class="qty-btn" onclick="decreaseQty(${index})">-</button>
          <span class="mx-2">${item.qty}</span>
          <button class="qty-btn" onclick="increaseQty(${index})">+</button>
        </div>
        <strong>${priceLabel(item.price * item.qty)}</strong>
      </div>
    </div>
  `,
    )
    .join("");
}

function increaseQty(index) {
  if (cart[index]) cart[index].qty += 1;
  renderCart();
}

function decreaseQty(index) {
  if (!cart[index]) return;
  if (cart[index].qty > 1) cart[index].qty -= 1;
  else cart.splice(index, 1);
  renderCart();
}

function clearCart() {
  cart = [];
  renderCart();
}

function checkoutWhatsApp() {
  if (cart.length === 0) {
    alert("Keranjang masih kosong.");
    return;
  }

  checkoutMode = "cart";
  renderOrderSummaryModal();

  const cartCanvasElement = document.getElementById("cartCanvas");
  const cartCanvas = bootstrap.Offcanvas.getInstance(cartCanvasElement);
  if (cartCanvas) {
    cartCanvas.hide();
  }

  const paymentModalElement = document.getElementById("paymentMethodModal");
  const paymentModal = bootstrap.Modal.getOrCreateInstance(paymentModalElement);
  paymentModal.show();
}

function sendQuickMessage() {
  const form = document.getElementById("contactForm");
  if (!form.reportValidity()) return;
  const name = document.getElementById("customerName");
  const message = document.getElementById("customerMessage");
  for (const field of [name, message]) {
    if (!field.value.trim()) {
      field.setCustomValidity("Mohon isi bagian ini.");
      field.reportValidity();
      field.addEventListener("input", () => field.setCustomValidity(""), { once: true });
      return;
    }
  }
  const text = `Halo Pertiwi Fashion, saya ${name.value.trim()}.\n\n${message.value.trim()}`;
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}

document.getElementById("contactForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  sendQuickMessage();
});

document.querySelectorAll("#navbarMenu a[href^='#']").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("navbarMenu");
    if (menu.classList.contains("show")) {
      menu.addEventListener("hidden.bs.collapse", () => {
        document.querySelector(link.getAttribute("href"))?.scrollIntoView();
      }, { once: true });
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

function initProductSearch() {
  const form = document.getElementById("productSearchForm");
  const input = document.getElementById("productSearch");
  if (!form || !input) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    productPage = 1;
    productCategoryFilter = "";
    productSearchQuery = input.value;
    renderProducts();
    document.getElementById("produk")?.scrollIntoView({ behavior: "smooth" });
  });

  input.addEventListener("input", () => {
    productPage = 1;
    productCategoryFilter = "";
    productSearchQuery = input.value;
    renderProducts();
  });
}

function initCategoryFilters() {
  document.querySelectorAll("[data-category-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      productCategoryFilter = link.dataset.categoryFilter || "";
      productSearchQuery = "";
      productPage = 1;
      const searchInput = document.getElementById("productSearch");
      if (searchInput) searchInput.value = "";
      renderProducts();
    });
  });

  document
    .getElementById("productFilterStatus")
    ?.addEventListener("click", (event) => {
      if (!event.target.closest(".clear-product-filter")) return;
      productCategoryFilter = "";
      productPage = 1;
      renderProducts();
    });
}

document.getElementById("productDetailModal")?.addEventListener("keydown", event => {
  if (!detailProduct || detailProduct.gallery.length < 2 || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    moveSlide(event.key === "ArrowLeft" ? -1 : 1);
  }
});

renderCategoryPrices();
initProductSearch();
initCategoryFilters();
renderProducts();
renderCart();
