/* ==========================================================================
   LUXURY WATCHES — 180 UNIQUE WATCHES ACROSS 22 COUNTRIES + FULL E-COMMERCE
   ========================================================================== */

// 1. High-resolution verified watch imagery pool
const WATCH_IMAGES = [
  "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1548169874-53e85f753f1e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=800&q=80"
];

// 2. 22 Countries & Authentic Watch Brands / Models
const BRAND_CATALOG_DATA = [
  {
    country: "Shveytsariya",
    brands: [
      { name: "Rolex", models: ["Submariner Date 41", "Cosmograph Daytona", "Datejust 36 Gold", "Day-Date President", "GMT-Master II Pepsi", "Oyster Perpetual 41", "Lady-Datejust Diamond", "Yacht-Master 40"] },
      { name: "Omega", models: ["Speedmaster Moonwatch", "Seamaster Diver 300M", "Constellation Co-Axial", "De Ville Prestige", "Aqua Terra 150M", "Ladymatic Pearl"] },
      { name: "Tissot", models: ["PRX Powermatic 80", "Gentleman Silicium", "Le Locle Automatic", "Seastar 1000", "Bellissima Small Lady", "Chemin des Tourelles"] },
      { name: "TAG Heuer", models: ["Carrera Chronograph", "Monaco Calibre 11", "Aquaracer Professional", "Formula 1 Quartz", "Link Lady Steel"] }
    ]
  },
  {
    country: "Yaponiya",
    brands: [
      { name: "Seiko", models: ["Prospex Alpinist", "Presage Cocktail Time", "Astron GPS Solar", "Seiko 5 Sports GMT", "Lukia Diamond Lady", "King Seiko KSK"] },
      { name: "Casio", models: ["G-Shock MR-G Titanium", "Edifice EQS-900", "Oceanus Manta S5000", "Sheen Crystal Lady", "Pro Trek PRW-61"] },
      { name: "Citizen", models: ["Eco-Drive Promaster", "Tsuyosa Automatic", "Series 8 Mechanical", "Satellite Wave GPS", "L Ambiluna Diamond"] },
      { name: "Orient", models: ["Bambino Version 7", "Kamasu Diver Automatic", "Orient Star Classic", "Sun & Moon Petite", "Mako III 40mm"] }
    ]
  },
  {
    country: "AQSH",
    brands: [
      { name: "Hamilton", models: ["Khaki Field Murph", "Ventura Elvis80", "Jazzmaster Open Heart", "Intra-Matic Auto Chrono", "Ardmore Quartz Lady"] },
      { name: "Timex", models: ["Marlin Automatic 1960", "Q Timex Reissue", "Waterbury Traditional", "Expedition North Titanium", "Transcend Rose Gold"] }
    ]
  },
  {
    country: "Germaniya",
    brands: [
      { name: "A. Lange & Söhne", models: ["Lange 1 Moon Phase", "Saxonia Thin Gold", "Zeitwerk Mechanical", "1815 Up/Down", "Little Lange 1"] },
      { name: "Junghans", models: ["Max Bill Chronoscope", "Meister Classic", "Form A Automatic", "Max Bill Damen"] }
    ]
  },
  {
    country: "Fransiya",
    brands: [
      { name: "Cartier", models: ["Tank Must Large", "Santos de Cartier", "Ballon Bleu 33mm", "Panthère de Cartier", "Pasha de Cartier"] },
      { name: "Bell & Ross", models: ["BR 03-92 Black Matte", "BR 05 Skeleton Gold", "BR V2-92 Garde-Côtes", "BR S Diamond Eagle"] }
    ]
  },
  {
    country: "Italiya",
    brands: [
      { name: "Panerai", models: ["Luminor Marina 44", "Submersible QuarantaQuattro", "Radiomir Otto Giorni", "Luminor Due Piccolo"] }
    ]
  },
  {
    country: "Buyuk Britaniya",
    brands: [
      { name: "Bremont", models: ["Supermarine S302", "ALT1-C Classic", "Solo 37 Lady", "MBII Martin-Baker"] }
    ]
  },
  {
    country: "Janubiy Koreya",
    brands: [
      { name: "Romanson", models: ["Premier Swiss Quartz", "Adel Classic Gold", "Gisell Lady Pearl", "Trofish Chronograph"] }
    ]
  },
  {
    country: "Xitoy",
    brands: [
      { name: "Sea-Gull", models: ["1963 Chronograph", "Tourbillon Master", "Ocean Star Diver", "Bauhaus Small Seconds"] }
    ]
  },
  {
    country: "Rossiya",
    brands: [
      { name: "Raketa", models: ["Big Zero Classic", "Polar 24-Hour", "Copernicus Moon", "Avant-Garde Lady"] }
    ]
  },
  {
    country: "Hindiston",
    brands: [
      { name: "Titan", models: ["Edge Ceramic Ultra-Slim", "Raga Masaba Couture", "Octane Chronograph", "Grandmaster Mechanical"] }
    ]
  },
  {
    country: "Daniya",
    brands: [
      { name: "Skagen", models: ["Signatur Slim Titanium", "Aaren Kulor Minimal", "Freja Rose Gold Lady", "Hagen Rectangular"] }
    ]
  },
  {
    country: "Shvetsiya",
    brands: [
      { name: "Daniel Wellington", models: ["Classic Sheffield 40", "Petite Melrose Gold", "Quadro Pressed Sterling", "Iconic Link Emerald"] }
    ]
  },
  {
    country: "Norvegiya",
    brands: [
      { name: "Bruvik", models: ["Fjord Automatic", "Svalbard Arctic", "Senja Midnight Sun", "Lady Fjord Mother-of-Pearl"] }
    ]
  },
  {
    country: "Finlandiya",
    brands: [
      { name: "Suunto", models: ["9 Peak Pro Titanium", "Vertical Solar Steel", "Elementum Terra", "5 Peak Nordic"] }
    ]
  },
  {
    country: "Ispaniya",
    brands: [
      { name: "Festina", models: ["Chrono Bike Special", "Swiss Made Sapphire", "Mademoiselle Swarovski", "Automatic Skeleton"] }
    ]
  },
  {
    country: "Portugaliya",
    brands: [
      { name: "Borealis", models: ["Sea Storm Mk2", "Cascais Diver 300M", "Estoril 300 Vintage", "Lusitano Dress"] }
    ]
  },
  {
    country: "Avstriya",
    brands: [
      { name: "Jacques Lemans", models: ["Vienna Classic", "Liverpool Chrono", "La Passion Gold", "rome Ceramic Lady"] }
    ]
  },
  {
    country: "Niderlandiya",
    brands: [
      { name: "TW Steel", models: ["Canteen Chronograph", "Maverick Vintage", "Volante Racing", "CEO Tech Rose"] }
    ]
  },
  {
    country: "Kanada",
    brands: [
      { name: "Marathon", models: ["GSAR Government Diver", "Navigator Pilot", "Officer's Mechanical", "MSAR Medium Lady"] }
    ]
  },
  {
    country: "Avstraliya",
    brands: [
      { name: "Bausele", models: ["Terra Australis", "OceanMoon IV", "Sydney Diver", "Kimberley Rose"] }
    ]
  },
  {
    country: "Belgiya",
    brands: [
      { name: "Ressence", models: ["Type 1 Slim", "Type 3 Oil-Filled", "Type 8 Cobalt Blue", "Type 5 Diver"] }
    ]
  }
];

const MOVEMENTS = ["Shveytsariya Avtomatik", "Mexanik (Hand-Wound)", "Yaponiya Kvars", "Kronograf Avtomatik", "Eco-Drive Solar"];
const MATERIALS = ["316L Zanglamaydigan Po‘lat", "18K Oltin Qoplama", "Grade 5 Titan", "Keramika va Sapfir", "Platina Korpus"];

// 3. Generate 180+ Unique Watches Deterministically (Zero Duplicates)
function generateWatchesDatabase() {
  const watches = [];
  let idCounter = 1;

  BRAND_CATALOG_DATA.forEach((countryObj) => {
    countryObj.brands.forEach((brandObj) => {
      brandObj.models.forEach((modelName, mIdx) => {
        // Create 2 distinct editions per model to reach ~184 unique watches
        const editions = ["Classic Edition", "Limited Gold"];
        editions.forEach((edition, eIdx) => {
          if (watches.length >= 184) return;

          const fullName = `${brandObj.name} ${modelName} (${edition})`;
          const isWomen =
            modelName.toLowerCase().includes("lady") ||
            modelName.toLowerCase().includes("petite") ||
            modelName.toLowerCase().includes("damen") ||
            modelName.toLowerCase().includes("raga") ||
            modelName.toLowerCase().includes("freja") ||
            modelName.toLowerCase().includes("mademoiselle") ||
            modelName.toLowerCase().includes("bellissima") ||
            (idCounter % 4 === 0);

          const gender = isWomen ? "Ayollar" : (idCounter % 7 === 0 ? "Unisex" : "Erkaklar");
          const basePrice = 450 + ((idCounter * 173) % 14500) + (eIdx * 350);
          const hasDiscount = idCounter % 3 === 0;
          const discountPrice = hasDiscount ? Math.round(basePrice * 0.82) : null;
          const rating = (4.5 + ((idCounter % 5) * 0.1)).toFixed(1);
          const reviewsCount = 18 + ((idCounter * 13) % 240);
          const isNew = idCounter % 4 === 1;
          const isBestseller = idCounter % 3 === 1;
          const image = WATCH_IMAGES[(idCounter + mIdx) % WATCH_IMAGES.length];
          const movement = MOVEMENTS[idCounter % MOVEMENTS.length];
          const material = MATERIALS[(idCounter + eIdx) % MATERIALS.length];
          const waterResist = `${(idCounter % 3 === 0 ? 300 : idCounter % 2 === 0 ? 100 : 50)}m (WR)`;

          watches.push({
            id: idCounter,
            name: fullName,
            brand: brandObj.name,
            country: countryObj.country,
            gender,
            price: basePrice,
            discountPrice,
            rating: parseFloat(rating),
            reviews: reviewsCount,
            isNew,
            isBestseller,
            image,
            movement,
            material,
            waterResist,
            description: `${countryObj.country}ning mashhur ${brandObj.name} brendi tomonidan yaratilgan ${modelName}. Sapfir shisha, ${material.toLowerCase()} va yuqori aniqlikdagi ${movement.toLowerCase()} mexanizmi bilan jihozlangan.`
          });

          idCounter++;
        });
      });
    });
  });

  return watches;
}

const ALL_WATCHES = generateWatchesDatabase();

/* ==========================================================================
   STATE & LOCALSTORAGE MANAGEMENT
   ========================================================================== */
let cart = JSON.parse(localStorage.getItem("lw_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("lw_wishlist")) || [];
let currentUser = JSON.parse(localStorage.getItem("lw_user")) || null;
let savedTheme = localStorage.getItem("lw_theme") || "dark";

let filteredWatches = [...ALL_WATCHES];
let currentPage = 1;
const ITEMS_PER_PAGE = 12;
let activeFeaturedTab = "bestseller";

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(savedTheme);
  initCarousel();
  populateBrandsSection();
  populateFilterDropdowns();
  renderFeaturedProducts();
  applyFiltersAndRender();
  updateCartUI();
  updateWishlistUI();
  updateAuthUI();
  setupEventListeners();
  lucide.createIcons();
});

/* ==========================================================================
   THEME (DARK / LIGHT MODE)
   ========================================================================== */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("lw_theme", theme);
  const icon = document.getElementById("themeIcon");
  if (icon) {
    icon.setAttribute("data-lucide", theme === "dark" ? "sun" : "moon");
    lucide.createIcons();
  }
}

document.getElementById("themeToggle").addEventListener("click", () => {
  savedTheme = savedTheme === "dark" ? "light" : "dark";
  applyTheme(savedTheme);
  showToast(savedTheme === "dark" ? "Tun rejimi (Dark Mode) yoqildi" : "Kun rejimi (Light Mode) yoqildi");
});

/* ==========================================================================
   HERO CAROUSEL (AUTO + ARROWS + TOUCH SWIPE)
   ========================================================================== */
let carouselIndex = 0;
let carouselTimer = null;
const CAROUSEL_ITEMS = ALL_WATCHES.filter((w) => w.price > 4500).slice(0, 6);

function initCarousel() {
  const track = document.getElementById("carouselTrack");
  const dotsContainer = document.getElementById("carouselDots");

  track.innerHTML = CAROUSEL_ITEMS.map(
    (item) => `
    <div class="carousel-slide">
      <span class="carousel-badge">${item.country} • ${item.brand}</span>
      <img src="${item.image}" alt="${item.name}" loading="lazy" />
      <div class="carousel-info">
        <h3>${item.name}</h3>
        <p>${item.movement} • ${item.material}</p>
        <div class="carousel-price">$${(item.discountPrice || item.price).toLocaleString()}</div>
      </div>
    </div>
  `
  ).join("");

  dotsContainer.innerHTML = CAROUSEL_ITEMS.map(
    (_, idx) => `<button class="carousel-dot ${idx === 0 ? "active" : ""}" data-slide="${idx}" aria-label="Slayd ${idx + 1}"></button>`
  ).join("");

  dotsContainer.querySelectorAll(".carousel-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(parseInt(dot.dataset.slide));
      restartCarouselTimer();
    });
  });

  document.getElementById("carouselPrev").addEventListener("click", () => {
    goToSlide(carouselIndex - 1);
    restartCarouselTimer();
  });

  document.getElementById("carouselNext").addEventListener("click", () => {
    goToSlide(carouselIndex + 1);
    restartCarouselTimer();
  });

  // Mobile Swipe Support
  let touchStartX = 0;
  const carouselEl = document.getElementById("heroCarousel");
  carouselEl.addEventListener("touchstart", (e) => (touchStartX = e.changedTouches[0].screenX), { passive: true });
  carouselEl.addEventListener("touchend", (e) => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 45) {
      goToSlide(diff > 0 ? carouselIndex + 1 : carouselIndex - 1);
      restartCarouselTimer();
    }
  });

  startCarouselTimer();
}

function goToSlide(index) {
  const total = CAROUSEL_ITEMS.length;
  carouselIndex = (index + total) % total;
  document.getElementById("carouselTrack").style.transform = `translateX(-${carouselIndex * 100}%)`;
  document.querySelectorAll(".carousel-dot").forEach((d, idx) => {
    d.classList.toggle("active", idx === carouselIndex);
  });
}

function startCarouselTimer() {
  carouselTimer = setInterval(() => goToSlide(carouselIndex + 1), 4200);
}

function restartCarouselTimer() {
  clearInterval(carouselTimer);
  startCarouselTimer();
}

/* ==========================================================================
   BRANDS & FILTER DROPDOWNS
   ========================================================================== */
function populateBrandsSection() {
  const brandsGrid = document.getElementById("brandsGrid");
  const allBrands = [];
  BRAND_CATALOG_DATA.forEach((c) => {
    c.brands.forEach((b) => allBrands.push({ name: b.name, country: c.country }));
  });

  brandsGrid.innerHTML = allBrands
    .map(
      (b) => `
    <div class="brand-pill" onclick="selectBrandFromGrid('${b.name}')">
      <strong>${b.name}</strong>
      <span>${b.country}</span>
    </div>
  `
    )
    .join("");
}

function selectBrandFromGrid(brandName) {
  document.getElementById("brandFilter").value = brandName;
  applyFiltersAndRender();
  document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
}

function populateFilterDropdowns() {
  const countrySelect = document.getElementById("countryFilter");
  const brandSelect = document.getElementById("brandFilter");

  const countries = [...new Set(ALL_WATCHES.map((w) => w.country))];
  countries.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    countrySelect.appendChild(opt);
  });

  const brands = [...new Set(ALL_WATCHES.map((w) => w.brand))].sort();
  brands.forEach((b) => {
    const opt = document.createElement("option");
    opt.value = b;
    opt.textContent = b;
    brandSelect.appendChild(opt);
  });

  document.getElementById("totalCatalogCount").textContent = ALL_WATCHES.length;
}

/* ==========================================================================
   PRODUCT CARD TEMPLATE & RENDERING
   ========================================================================== */
function createProductCardHTML(watch) {
  const isWished = wishlist.includes(watch.id);
  const displayPrice = watch.discountPrice || watch.price;

  return `
    <article class="product-card">
      <div class="product-img-wrap">
        <img src="${watch.image}" alt="${watch.name}" loading="lazy" />
        <div class="card-badges">
          ${watch.discountPrice ? `<span class="badge-tag badge-sale">-18% Chegirma</span>` : ""}
          ${watch.isNew ? `<span class="badge-tag badge-new">Yangi</span>` : ""}
        </div>
        <button class="wishlist-card-btn ${isWished ? "active" : ""}" onclick="toggleWishlist(${watch.id})" title="Sevimlilarga qo‘shish">
          <i data-lucide="heart"></i>
        </button>
      </div>
      <div class="product-body">
        <div class="product-meta">
          <span>${watch.brand}</span>
          <span>${watch.country} • ${watch.gender}</span>
        </div>
        <h3 class="product-title">${watch.name}</h3>
        <div class="product-rating">
          ★★★★★ <span>(${watch.rating} • ${watch.reviews} sharh)</span>
        </div>
        <p class="product-desc">${watch.description}</p>
        <div class="product-footer">
          <div class="price-box">
            <span class="current-price">$${displayPrice.toLocaleString()}</span>
            ${watch.discountPrice ? `<span class="old-price">$${watch.price.toLocaleString()}</span>` : ""}
          </div>
          <div class="card-actions">
            <button class="btn-cart-add" onclick="addToCart(${watch.id})">
              <i data-lucide="shopping-bag"></i> Savatchaga
            </button>
            <button class="btn-detail" onclick="openProductModal(${watch.id})">Batafsil</button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderFeaturedProducts() {
  const grid = document.getElementById("featuredGrid");
  let list = [];
  if (activeFeaturedTab === "bestseller") {
    list = ALL_WATCHES.filter((w) => w.isBestseller).slice(0, 4);
  } else if (activeFeaturedTab === "new") {
    list = ALL_WATCHES.filter((w) => w.isNew).slice(0, 4);
  } else {
    list = ALL_WATCHES.filter((w) => w.discountPrice !== null).slice(0, 4);
  }
  grid.innerHTML = list.map(createProductCardHTML).join("");
  lucide.createIcons();
}

/* ==========================================================================
   SEARCH, FILTER, SORT & PAGINATION
   ========================================================================== */
function applyFiltersAndRender() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const gender = document.getElementById("genderFilter").value;
  const country = document.getElementById("countryFilter").value;
  const brand = document.getElementById("brandFilter").value;
  const sort = document.getElementById("sortFilter").value;

  filteredWatches = ALL_WATCHES.filter((w) => {
    const matchesSearch =
      w.name.toLowerCase().includes(query) ||
      w.brand.toLowerCase().includes(query) ||
      w.country.toLowerCase().includes(query);
    const matchesGender = gender === "all" || w.gender === gender;
    const matchesCountry = country === "all" || w.country === country;
    const matchesBrand = brand === "all" || w.brand === brand;
    return matchesSearch && matchesGender && matchesCountry && matchesBrand;
  });

  if (sort === "price-asc") {
    filteredWatches.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
  } else if (sort === "price-desc") {
    filteredWatches.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
  } else if (sort === "rating-desc") {
    filteredWatches.sort((a, b) => b.rating - a.rating);
  } else if (sort === "newest") {
    filteredWatches.sort((a, b) => Number(b.isNew) - Number(a.isNew));
  }

  currentPage = 1;
  renderCatalogPage();
}

function renderCatalogPage() {
  const grid = document.getElementById("catalogGrid");
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageItems = filteredWatches.slice(start, start + ITEMS_PER_PAGE);

  document.getElementById("showingCount").textContent = filteredWatches.length;

  if (pageItems.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <i data-lucide="search-x"></i>
        <h3>Hech qanday soat topilmadi</h3>
        <p>Qidiruv so‘zini yoki filtrlarni o‘zgartirib ko‘ring.</p>
      </div>
    `;
  } else {
    grid.innerHTML = pageItems.map(createProductCardHTML).join("");
  }

  renderPagination();
  lucide.createIcons();
}

function renderPagination() {
  const totalPages = Math.ceil(filteredWatches.length / ITEMS_PER_PAGE);
  const pagination = document.getElementById("pagination");
  if (totalPages <= 1) {
    pagination.innerHTML = "";
    return;
  }

  let html = "";
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
      html += `<button class="page-btn ${i === currentPage ? "active" : ""}" onclick="changePage(${i})">${i}</button>`;
    } else if (i === currentPage - 3 || i === currentPage + 3) {
      html += `<span style="padding: 8px; color: var(--text-secondary);">...</span>`;
    }
  }
  pagination.innerHTML = html;
}

function changePage(page) {
  currentPage = page;
  renderCatalogPage();
  document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
}

function filterByGender(gender) {
  document.getElementById("genderFilter").value = gender;
  applyFiltersAndRender();
  closeMobileMenu();
}

/* ==========================================================================
   SHOPPING CART (LOCALSTORAGE)
   ========================================================================== */
function addToCart(id) {
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  updateCartUI();
  const watch = ALL_WATCHES.find((w) => w.id === id);
  showToast(`"${watch.name}" savatchaga qo‘shildi`);
}

function updateCartQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== id);
  }
  saveCart();
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter((i) => i.id !== id);
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem("lw_cart", JSON.stringify(cart));
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCount").textContent = totalQty;
  document.getElementById("drawerCartCount").textContent = totalQty;

  const container = document.getElementById("cartItemsContainer");
  const footer = document.getElementById("cartFooter");

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i data-lucide="shopping-bag"></i>
        <h4>Savatchangiz hozircha bo‘sh</h4>
        <p>Katalogdan o‘zingizga yoqqan hashamatli soatni tanlang.</p>
      </div>
    `;
    footer.style.display = "none";
  } else {
    footer.style.display = "block";
    let totalSum = 0;

    container.innerHTML = cart
      .map((item) => {
        const watch = ALL_WATCHES.find((w) => w.id === item.id);
        if (!watch) return "";
        const price = watch.discountPrice || watch.price;
        totalSum += price * item.qty;

        return `
        <div class="cart-item">
          <img src="${watch.image}" alt="${watch.name}" />
          <div class="cart-item-info">
            <h4>${watch.name}</h4>
            <div class="cart-item-price">$${price.toLocaleString()}</div>
            <div class="qty-controls">
              <button class="qty-btn" onclick="updateCartQty(${watch.id}, -1)">-</button>
              <span>${item.qty}</span>
              <button class="qty-btn" onclick="updateCartQty(${watch.id}, 1)">+</button>
              <button class="remove-item-btn" onclick="removeFromCart(${watch.id})" title="O‘chirish">
                <i data-lucide="trash-2"></i>
              </button>
            </div>
          </div>
        </div>
      `;
      })
      .join("");

    document.getElementById("cartTotalPrice").textContent = `$${totalSum.toLocaleString()}`;
  }

  lucide.createIcons();
}

/* ==========================================================================
   WISHLIST (LOCALSTORAGE)
   ========================================================================== */
function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter((wId) => wId !== id);
    showToast("Sevimlilardan olib tashlandi");
  } else {
    wishlist.push(id);
    showToast("Sevimlilar ro‘yxatiga qo‘shildi");
  }
  localStorage.setItem("lw_wishlist", JSON.stringify(wishlist));
  updateWishlistUI();
  renderFeaturedProducts();
  renderCatalogPage();
}

function updateWishlistUI() {
  document.getElementById("wishlistCount").textContent = wishlist.length;
  document.getElementById("drawerWishlistCount").textContent = wishlist.length;

  const container = document.getElementById("wishlistItemsContainer");
  if (wishlist.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i data-lucide="heart"></i>
        <h4>Sevimlilar ro‘yxati bo‘sh</h4>
        <p>Yoqtirgan modellaringizni yurakcha tugmasi orqali saqlang.</p>
      </div>
    `;
  } else {
    container.innerHTML = wishlist
      .map((id) => {
        const w = ALL_WATCHES.find((item) => item.id === id);
        if (!w) return "";
        const price = w.discountPrice || w.price;
        return `
        <div class="cart-item">
          <img src="${w.image}" alt="${w.name}" />
          <div class="cart-item-info">
            <h4>${w.name}</h4>
            <div class="cart-item-price">$${price.toLocaleString()}</div>
            <div class="qty-controls">
              <button class="btn-gold btn-sm" onclick="addToCart(${w.id})">Savatchaga</button>
              <button class="remove-item-btn" onclick="toggleWishlist(${w.id})">
                <i data-lucide="trash-2"></i>
              </button>
            </div>
          </div>
        </div>
      `;
      })
      .join("");
  }
  lucide.createIcons();
}

/* ==========================================================================
   PRODUCT DETAIL MODAL
   ========================================================================== */
function openProductModal(id) {
  const w = ALL_WATCHES.find((item) => item.id === id);
  if (!w) return;
  const price = w.discountPrice || w.price;

  document.getElementById("productModalBody").innerHTML = `
    <div>
      <img src="${w.image}" alt="${w.name}" />
    </div>
    <div>
      <span class="eyebrow">${w.country} • ${w.brand}</span>
      <h2 style="font-size: 1.65rem; margin-bottom: 8px;">${w.name}</h2>
      <div class="product-rating">★★★★★ <span>(${w.rating} / 5.0 • ${w.reviews} ta mijoz bahosi)</span></div>
      <div class="price-box" style="margin: 14px 0;">
        <span class="current-price" style="font-size: 1.6rem;">$${price.toLocaleString()}</span>
        ${w.discountPrice ? `<span class="old-price">$${w.price.toLocaleString()}</span>` : ""}
      </div>
      <p style="color: var(--text-secondary); font-size: 0.94rem;">${w.description}</p>
      <ul class="specs-list">
        <li><span>Toifa:</span><strong>${w.gender}</strong></li>
        <li><span>Mexanizm:</span><strong>${w.movement}</strong></li>
        <li><span>Korpus materiali:</span><strong>${w.material}</strong></li>
        <li><span>Suvga chidamlilik:</span><strong>${w.waterResist}</strong></li>
        <li><span>Kafolat:</span><strong>5 Yil Xalqaro Kafolat</strong></li>
      </ul>
      <div style="display: flex; gap: 12px;">
        <button class="btn-gold" style="flex: 1;" onclick="addToCart(${w.id}); closeModal('productModal');">
          <i data-lucide="shopping-bag"></i> Savatchaga qo‘shish
        </button>
        <button class="btn-outline-gold" onclick="toggleWishlist(${w.id})">
          <i data-lucide="heart"></i>
        </button>
      </div>
    </div>
  `;
  openModal("productModal");
  lucide.createIcons();
}

/* ==========================================================================
   LOGIN & REGISTER WITH VALIDATION
   ========================================================================== */
function updateAuthUI() {
  const btnText = document.getElementById("authBtnText");
  if (currentUser) {
    btnText.textContent = currentUser.firstName;
  } else {
    btnText.textContent = "Kirish";
  }
}

document.getElementById("loginTabBtn").addEventListener("click", () => {
  document.getElementById("loginTabBtn").classList.add("active");
  document.getElementById("registerTabBtn").classList.remove("active");
  document.getElementById("loginForm").classList.remove("hidden");
  document.getElementById("registerForm").classList.add("hidden");
});

document.getElementById("registerTabBtn").addEventListener("click", () => {
  document.getElementById("registerTabBtn").classList.add("active");
  document.getElementById("loginTabBtn").classList.remove("active");
  document.getElementById("registerForm").classList.remove("hidden");
  document.getElementById("loginForm").classList.add("hidden");
});

// Toggle Password Visibility
document.querySelectorAll(".toggle-pass").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.target);
    const isPass = input.type === "password";
    input.type = isPass ? "text" : "password";
    btn.innerHTML = `<i data-lucide="${isPass ? "eye-off" : "eye"}"></i>`;
    lucide.createIcons();
  });
});

// Register Validation
document.getElementById("registerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const firstName = document.getElementById("regFirstName").value.trim();
  const lastName = document.getElementById("regLastName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const phone = document.getElementById("regPhone").value.trim();
  const password = document.getElementById("regPassword").value;
  const confirm = document.getElementById("regConfirmPassword").value;

  let valid = true;
  document.querySelectorAll("#registerForm .error-msg").forEach((el) => (el.textContent = ""));

  if (firstName.length < 2) {
    document.getElementById("regFirstErr").textContent = "Ism kamida 2 ta harf bo‘lsin";
    valid = false;
  }
  if (lastName.length < 2) {
    document.getElementById("regLastErr").textContent = "Familiya kamida 2 ta harf bo‘lsin";
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById("regEmailErr").textContent = "To‘g‘ri email kiriting";
    valid = false;
  }
  if (phone.length < 9) {
    document.getElementById("regPhoneErr").textContent = "Telefon raqamini to‘liq kiriting";
    valid = false;
  }
  if (password.length < 6) {
    document.getElementById("regPassErr").textContent = "Parol kamida 6 ta belgidan iborat bo‘lsin";
    valid = false;
  }
  if (password !== confirm) {
    document.getElementById("regConfirmErr").textContent = "Parollar mos kelmadi";
    valid = false;
  }

  if (valid) {
    currentUser = { firstName, lastName, email, phone };
    localStorage.setItem("lw_user", JSON.stringify(currentUser));
    updateAuthUI();
    closeModal("authModal");
    showToast(`Tabriklaymiz, ${firstName}! Muvaffaqiyatli ro‘yxatdan o‘tdingiz.`);
  }
});

// Login Validation
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  document.getElementById("loginEmailErr").textContent = "";
  document.getElementById("loginPassErr").textContent = "";

  let valid = true;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById("loginEmailErr").textContent = "Email manzili noto‘g‘ri";
    valid = false;
  }
  if (password.length < 6) {
    document.getElementById("loginPassErr").textContent = "Parol kamida 6 ta belgi bo‘lishi kerak";
    valid = false;
  }

  if (valid) {
    const nameFromEmail = email.split("@")[0];
    currentUser = { firstName: nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1), email };
    localStorage.setItem("lw_user", JSON.stringify(currentUser));
    updateAuthUI();
    closeModal("authModal");
    showToast(`Xush kelibsiz, ${currentUser.firstName}!`);
  }
});

/* ==========================================================================
   HELPERS, MODALS, DRAWERS & EVENT LISTENERS
   ========================================================================== */
function openModal(id) {
  document.getElementById(id).classList.add("active");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
}

function openDrawer(drawerId, overlayId) {
  document.getElementById(drawerId).classList.add("active");
  document.getElementById(overlayId).classList.add("active");
}

function closeDrawer(drawerId, overlayId) {
  document.getElementById(drawerId).classList.remove("active");
  document.getElementById(overlayId).classList.remove("active");
}

function closeMobileMenu() {
  document.getElementById("navLinks").classList.remove("open");
}

function navigateSection(sectionId) {
  closeMobileMenu();
  document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
  const activeLink = document.querySelector(`.nav-link[data-nav="${sectionId}"]`);
  if (activeLink) activeLink.classList.add("active");
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3400);
}

function setupEventListeners() {
  // Sticky Navbar shadow on scroll
  window.addEventListener("scroll", () => {
    document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 30);
  });

  // Mobile Menu
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });

  // Featured Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFeaturedTab = btn.dataset.tab;
      renderFeaturedProducts();
    });
  });

  // Search & Filter inputs
  document.getElementById("searchInput").addEventListener("input", applyFiltersAndRender);
  document.getElementById("genderFilter").addEventListener("change", applyFiltersAndRender);
  document.getElementById("countryFilter").addEventListener("change", applyFiltersAndRender);
  document.getElementById("brandFilter").addEventListener("change", applyFiltersAndRender);
  document.getElementById("sortFilter").addEventListener("change", applyFiltersAndRender);

  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    document.getElementById("searchInput").value = "";
    document.getElementById("genderFilter").value = "all";
    document.getElementById("countryFilter").value = "all";
    document.getElementById("brandFilter").value = "all";
    document.getElementById("sortFilter").value = "featured";
    applyFiltersAndRender();
  });

  // Cart & Wishlist Drawers
  document.getElementById("cartOpenBtn").addEventListener("click", () => openDrawer("cartDrawer", "cartOverlay"));
  document.getElementById("cartCloseBtn").addEventListener("click", () => closeDrawer("cartDrawer", "cartOverlay"));
  document.getElementById("cartOverlay").addEventListener("click", () => closeDrawer("cartDrawer", "cartOverlay"));

  document.getElementById("wishlistOpenBtn").addEventListener("click", () => openDrawer("wishlistDrawer", "wishlistOverlay"));
  document.getElementById("wishlistCloseBtn").addEventListener("click", () => closeDrawer("wishlistDrawer", "wishlistOverlay"));
  document.getElementById("wishlistOverlay").addEventListener("click", () => closeDrawer("wishlistDrawer", "wishlistOverlay"));

  // Checkout button
  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) return;
    const orderNum = Math.floor(100000 + Math.random() * 900000);
    cart = [];
    saveCart();
    updateCartUI();
    closeDrawer("cartDrawer", "cartOverlay");
    showToast(`Buyurtma #${orderNum} qabul qilindi! Operatorimiz tez orada bog‘lanadi.`);
  });

  // Modals
  document.getElementById("productModalClose").addEventListener("click", () => closeModal("productModal"));
  document.getElementById("authOpenBtn").addEventListener("click", () => openModal("authModal"));
  document.getElementById("authModalClose").addEventListener("click", () => closeModal("authModal"));

  // Newsletter
  document.getElementById("newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("newsletterEmail").value = "";
    showToast("Obuna uchun rahmat! 10% chegirma kodi: LUXURY10");
  });
}