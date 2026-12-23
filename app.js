
// ============================================
// RMY CLOTHING - COMPLETE APP.JS
// FASHION MEETS QUALITY
// ============================================

// 1. SUPABASE SETTINGS
const SUPABASE_URL = "https://dwtcyuhyuqribiabeeuu.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_HStU95mHJ7r5n3pTIBJVDw_FlCt1nYG";

const WHATSAPP_NUMBER = "2347040378599";
const STORAGE_BUCKET = "rmy-products";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

// ============================================
// 2. ORIGINAL PRODUCT CATALOGUE - 64 ITEMS
// ============================================

const PRODUCTS = [

  // LUXURY SHIRTS & TROUSERS

  {id:"LST-01",name:"Luxury Shirt & Trousers 01",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/HfsHmwff/IMG-20261222-WA0063.jpg",price:null},
  {id:"LST-02",name:"Luxury Shirt & Trousers 02",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/JFQ2kxNv/IMG-20261222-WA0077.jpg",price:null},
  {id:"LST-03",name:"Luxury Shirt & Trousers 03",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/tMDN81cb/IMG-20261222-WA0079.jpg",price:null},
  {id:"LST-04",name:"Luxury Shirt & Trousers 04",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/PvWtbYb3/IMG-20261222-WA0073.jpg",price:null},
  {id:"LST-05",name:"Luxury Shirt & Trousers 05",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/QvvtmT0n/IMG-20261222-WA0069.jpg",price:null},
  {id:"LST-06",name:"Luxury Shirt & Trousers 06",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/pjFJH2J4/IMG-20261222-WA0062.jpg",price:null},
  {id:"LST-07",name:"Luxury Shirt & Trousers 07",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/bYhZdqg/IMG-20261222-WA0075.jpg",price:null},
  {id:"LST-08",name:"Luxury Shirt & Trousers 08",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/QFt5674F/IMG-20261222-WA0074.jpg",price:null},
  {id:"LST-09",name:"Luxury Shirt & Trousers 09",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/GrJzhSx/IMG-20261222-WA0072.jpg",price:null},
  {id:"LST-10",name:"Luxury Shirt & Trousers 10",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/602QtRy8/IMG-20261222-WA0078.jpg",price:null},
  {id:"LST-11",name:"Luxury Shirt & Trousers 11",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/bRrnzCJV/IMG-20261222-WA0066.jpg",price:null},
  {id:"LST-12",name:"Luxury Shirt & Trousers 12",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/4wLD8hPw/IMG-20261222-WA0061.jpg",price:null},
  {id:"LST-13",name:"Luxury Shirt & Trousers 13",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/LDjcKRd8/IMG-20261222-WA0076.jpg",price:null},
  {id:"LST-14",name:"Luxury Shirt & Trousers 14",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/W44C2bk5/IMG-20261222-WA0050.jpg",price:null},
  {id:"LST-15",name:"Luxury Shirt & Trousers 15",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/7NpyJVfQ/IMG-20261222-WA0059.jpg",price:null},
  {id:"LST-16",name:"Luxury Shirt & Trousers 16",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/9kmh3SPQ/IMG-20261222-WA0067.jpg",price:null},
  {id:"LST-17",name:"Luxury Shirt & Trousers 17",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/ymf06wwt/IMG-20261222-WA0052.jpg",price:null},
  {id:"LST-18",name:"Luxury Shirt & Trousers 18",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/qMT9TvTf/IMG-20261222-WA0051.jpg",price:null},
  {id:"LST-19",name:"Luxury Shirt & Trousers 19",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/HpkxpWW7/IMG-20261222-WA0049.jpg",price:null},
  {id:"LST-20",name:"Luxury Shirt & Trousers 20",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/PsGPgKXL/IMG-20261222-WA0065.jpg",price:null},
  {id:"LST-21",name:"Luxury Shirt & Trousers 21",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/CTcc0B4/IMG-20261222-WA0056.jpg",price:null},
  {id:"LST-22",name:"Luxury Shirt & Trousers 22",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/C5zF8p64/IMG-20261222-WA0068.jpg",price:null},
  {id:"LST-23",name:"Luxury Shirt & Trousers 23",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/gbZryhDj/IMG-20261222-WA0054.jpg",price:null},
  {id:"LST-24",name:"Luxury Shirt & Trousers 24",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/4ZfbGrmT/IMG-20261222-WA0053.jpg",price:null},
  {id:"LST-25",name:"Luxury Shirt & Trousers 25",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/QjXvghR0/IMG-20261222-WA0060.jpg",price:null},
  {id:"LST-26",name:"Luxury Shirt & Trousers 26",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/tMc0PYCB/IMG-20261222-WA0058.jpg",price:null},
  {id:"LST-27",name:"Luxury Shirt & Trousers 27",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/QsjGnhs/IMG-20261222-WA0048.jpg",price:null},
  {id:"LST-28",name:"Luxury Shirt & Trousers 28",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/BKtm7QbK/IMG-20261222-WA0064.jpg",price:null},
  {id:"LST-29",name:"Luxury Shirt & Trousers 29",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/q4Z7Fn4/IMG-20261222-WA0045.jpg",price:null},
  {id:"LST-30",name:"Luxury Shirt & Trousers 30",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/dwhX2tGr/IMG-20261222-WA0057.jpg",price:null},
  {id:"LST-31",name:"Luxury Shirt & Trousers 31",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/XZZ8CB3L/IMG-20261222-WA0047.jpg",price:null},
  {id:"LST-32",name:"Luxury Shirt & Trousers 32",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/HD35SdrV/IMG-20261222-WA0070.jpg",price:null},
  {id:"LST-33",name:"Luxury Shirt & Trousers 33",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/G3RYHJRj/IMG-20261222-WA0043.jpg",price:null},
  {id:"LST-34",name:"Luxury Shirt & Trousers 34",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/1tRw3tLd/IMG-20261222-WA0044.jpg",price:null},
  {id:"LST-35",name:"Luxury Shirt & Trousers 35",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/mCw424Vv/IMG-20261222-WA0042.jpg",price:null},
  {id:"LST-36",name:"Luxury Shirt & Trousers 36",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/65XKtLK/IMG-20261222-WA0046.jpg",price:null},
  {id:"LST-37",name:"Luxury Shirt & Trousers 37",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/gZSfQHsR/IMG-20261222-WA0041.jpg",price:null},
  {id:"LST-38",name:"Luxury Shirt & Trousers 38",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/zWH1xnvn/IMG-20261222-WA0040.jpg",price:null},
  {id:"LST-39",name:"Luxury Shirt & Trousers 39",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/gMWgV16d/IMG-20261222-WA0039.jpg",price:null},
  {id:"LST-40",name:"Luxury Shirt & Trousers 40",category:"Luxury Shirts & Trousers",image:"https://i.ibb.co/1VGV2nS/IMG-20261222-WA0038.jpg",price:null},

  // BABBAR RIGA

  {id:"BR-01",name:"Babbar Riga 01",category:"Babbar Riga",image:"https://i.ibb.co/Vcg84xqT/IMG-20261223-WA0038.jpg",price:null},
  {id:"BR-02",name:"Babbar Riga 02",category:"Babbar Riga",image:"https://i.ibb.co/qSpj3kb/IMG-20261223-WA0033.jpg",price:null},
  {id:"BR-03",name:"Babbar Riga 03",category:"Babbar Riga",image:"https://i.ibb.co/cXY8x9Ls/IMG-20261223-WA0034.jpg",price:null},
  {id:"BR-04",name:"Babbar Riga 04",category:"Babbar Riga",image:"https://i.ibb.co/0VjFbTyJ/IMG-20261223-WA0037.jpg",price:null},
  {id:"BR-05",name:"Babbar Riga 05",category:"Babbar Riga",image:"https://i.ibb.co/R42M9zcn/IMG-20261223-WA0031.jpg",price:null},
  {id:"BR-06",name:"Babbar Riga 06",category:"Babbar Riga",image:"https://i.ibb.co/4CRyzDz/IMG-20261223-WA0036.jpg",price:null},
  {id:"BR-07",name:"Babbar Riga 07",category:"Babbar Riga",image:"https://i.ibb.co/KpfVvN4y/IMG-20261223-WA0029.jpg",price:null},
  {id:"BR-08",name:"Babbar Riga 08",category:"Babbar Riga",image:"https://i.ibb.co/Cpy8GQVX/IMG-20261223-WA0028.jpg",price:null},
  {id:"BR-09",name:"Babbar Riga 09",category:"Babbar Riga",image:"https://i.ibb.co/20tNPqQ6/IMG-20261223-WA0035.jpg",price:null},
  {id:"BR-10",name:"Babbar Riga 10",category:"Babbar Riga",image:"https://i.ibb.co/1GHgCwbr/IMG-20261223-WA0030.jpg",price:null},
  {id:"BR-11",name:"Babbar Riga 11",category:"Babbar Riga",image:"https://i.ibb.co/27y66VX9/IMG-20261223-WA0032.jpg",price:null},
  {id:"BR-12",name:"Babbar Riga 12",category:"Babbar Riga",image:"https://i.ibb.co/Z6KKsWdJ/IMG-20261223-WA0027.jpg",price:null},
  {id:"BR-13",name:"Babbar Riga 13",category:"Babbar Riga",image:"https://i.ibb.co/F4hxCNFn/IMG-20261223-WA0024.jpg",price:null},
  {id:"BR-14",name:"Babbar Riga 14",category:"Babbar Riga",image:"https://i.ibb.co/HTsJKXxX/IMG-20261223-WA0022.jpg",price:null},
  {id:"BR-15",name:"Babbar Riga 15",category:"Babbar Riga",image:"https://i.ibb.co/8DtVtyhD/IMG-20261223-WA0023.jpg",price:null},
  {id:"BR-16",name:"Babbar Riga 16",category:"Babbar Riga",image:"https://i.ibb.co/PZLw19nH/IMG-20261223-WA0026.jpg",price:null},
  {id:"BR-17",name:"Babbar Riga 17",category:"Babbar Riga",image:"https://i.ibb.co/V0XCdJ4P/IMG-20261223-WA0021.jpg",price:null},
  {id:"BR-18",name:"Babbar Riga 18",category:"Babbar Riga",image:"https://i.ibb.co/ym8kLBmz/IMG-20261223-WA0025.jpg",price:null},
  {id:"BR-19",name:"Babbar Riga 19",category:"Babbar Riga",image:"https://i.ibb.co/0p11GZ9B/IMG-20261223-WA0018.jpg",price:null},
  {id:"BR-20",name:"Babbar Riga 20",category:"Babbar Riga",image:"https://i.ibb.co/FL4PmHtN/IMG-20261223-WA0019.jpg",price:null},
  {id:"BR-21",name:"Babbar Riga 21",category:"Babbar Riga",image:"https://i.ibb.co/67zh7BgD/IMG-20261223-WA0017.jpg",price:null},
  {id:"BR-22",name:"Babbar Riga 22",category:"Babbar Riga",image:"https://i.ibb.co/vvLh0r9z/IMG-20261223-WA0020.jpg",price:null},

  // JALLABIYA

  {id:"JAL-01",name:"Jallabiya 01",category:"Jallabiya",image:"https://i.ibb.co/8g8ZyF5g/IMG-20261223-WA0044.jpg",price:null},
  {id:"JAL-02",name:"Jallabiya 02",category:"Jallabiya",image:"https://i.ibb.co/RTzMvq52/IMG-20261223-WA0043.jpg",price:null}
];

// ============================================
// 3. APP STATE AND ELEMENTS
// ============================================

let products = [];
let cart = [];
let editingProductId = null;
let activeCategory = "All";

const $ = id => document.getElementById(id);

const productGrid = $("productGrid");
const searchInput = $("searchInput");
const categoryFilter = $("categoryFilter");
const categoryTabs = $("categoryTabs");
const productCount = $("productCount");
const productTotal = $("productTotal");
const collectionTitle = $("collectionTitle");
const emptyState = $("emptyState");

const loginModal = $("loginModal");
const adminModal = $("adminModal");
const loginForm = $("loginForm");
const productForm = $("productForm");

// ============================================
// 4. HELPERS
// ============================================

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function showMessage(message) {
  const toast = $("toast");

  if (toast) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showMessage.timer);

    showMessage.timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  } else {
    alert(message);
  }
}

function imageOf(product) {
  return product.image_url || product.image || "";
}

function formatPrice(price) {
  if (price === null || price === undefined || price === "") {
    return "Contact for Price";
  }

  return "₦" + Number(price).toLocaleString("en-NG");
}

// ============================================
// 5. LOAD PRODUCTS FROM SUPABASE
// ============================================

async function loadProducts() {
  if (!productGrid) return;

  productGrid.innerHTML = "<p>Loading collection...</p>";

  const { data, error } = await db
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase load error:", error);

    // Show original catalogue if database cannot be reached.
    products = PRODUCTS.map(p => ({
      ...p,
      image_url: p.image
    }));

    renderProducts();
    showMessage("Showing saved catalogue. Database connection needs checking.");
    return;
  }

  if (data && data.length > 0) {
    products = data.map(p => ({
      ...p,
      image: p.image_url
    }));
  } else {
    // Show catalogue before the first admin import.
    products = PRODUCTS.map(p => ({
      ...p,
      image_url: p.image
    }));
  }

  renderProducts();
}

// ============================================
// 6. IMPORT THE 64 ORIGINAL PRODUCTS
// ============================================

async function importOriginalProducts() {
  showMessage("Checking original catalogue...");

  const { data: existing, error: readError } = await db
    .from("products")
    .select("image_url");

  if (readError) {
    console.error(readError);
    showMessage("Could not read products: " + readError.message);
    return;
  }

  const existingImages = new Set(
    (existing || []).map(item => item.image_url)
  );

  const missing = PRODUCTS.filter(
    item => !existingImages.has(item.image)
  );

  if (missing.length === 0) {
    showMessage("All original products are already in Supabase.");
    await loadProducts();
    await loadAdminProducts();
    return;
  }

  const rows = missing.map(item => ({
    name: item.name,
    category: item.category,
    price: item.price,
    image_url: item.image
  }));

  const { error: insertError } = await db
    .from("products")
    .insert(rows);

  if (insertError) {
    console.error(insertError);
    showMessage("Import failed: " + insertError.message);
    return;
  }

  showMessage(missing.length + " products imported successfully!");

  await loadProducts();
  await loadAdminProducts();
}

// ============================================
// 7. DISPLAY PRODUCTS
// ============================================

function renderProducts() {
  if (!productGrid) return;

  const term = searchInput
    ? searchInput.value.trim().toLowerCase()
    : "";

  const selectedCategory = categoryFilter
    ? categoryFilter.value
    : activeCategory;

  const filtered = products.filter(product => {
    const categoryMatch =
      !selectedCategory ||
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const searchMatch =
      `${product.name} ${product.category}`
        .toLowerCase()
        .includes(term);

    return categoryMatch && searchMatch;
  });

  if (collectionTitle) {
    collectionTitle.textContent =
      selectedCategory === "All"
        ? "All Collections"
        : selectedCategory;
  }

  if (productCount) {
    productCount.textContent = filtered.length + " products";
  }

  if (productTotal) {
    productTotal.textContent = filtered.length + " pieces";
  }

  if (emptyState) {
    emptyState.hidden = filtered.length !== 0;
  }

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">

      <div class="product-image-wrap">
        <img
          class="product-image"
          src="${escapeHTML(imageOf(product))}"
          alt="${escapeHTML(product.name)}"
          loading="lazy"
          onerror="this.onerror=null;this.src='https://placehold.co/600x800/171613/c9a96e?text=RMY+CLOTHING';"
        >

        <span class="product-badge">
          ${escapeHTML(product.category)}
        </span>
      </div>

      <div class="product-info">
        <span class="product-category">
          RMY SIGNATURE COLLECTION
        </span>

        <h3 class="product-name">
          ${escapeHTML(product.name)}
        </h3>

        <p class="product-price">
          ${formatPrice(product.price)}
        </p>

        <div class="product-actions">
          <button type="button"
            data-add="${escapeHTML(product.id)}">
            ADD TO BAG
          </button>

          <button type="button"
            data-order="${escapeHTML(product.id)}">
            ORDER
          </button>
        </div>
      </div>

    </article>
  `).join("");
}

// ============================================
// 8. SEARCH AND CATEGORY
// ============================================

if (searchInput) {
  searchInput.addEventListener("input", renderProducts);
}

if (categoryFilter) {
  categoryFilter.addEventListener("change", renderProducts);
}

if (categoryTabs) {
  categoryTabs.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;

    activeCategory = button.dataset.category;

    categoryTabs.querySelectorAll("[data-category]")
      .forEach(tab => {
        tab.classList.toggle("active", tab === button);
      });

    if (categoryFilter) {
      categoryFilter.value = activeCategory;
    }

    renderProducts();
  });
}

// ============================================
// 9. SHOPPING CART
// ============================================

function renderCart() {
  const cartItems = $("cartItems");
  const cartCount = $("cartCount");

  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  if (cartCount) cartCount.textContent = count;

  if (!cartItems) return;

  if (!cart.length) {
    cartItems.innerHTML =
      '<p class="cart-empty">Your bag is currently empty.</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-row">
      <img src="${escapeHTML(imageOf(item))}"
        alt="${escapeHTML(item.name)}">

      <div>
        <strong>${escapeHTML(item.name)}</strong>
        <small>${escapeHTML(item.category)} · Qty: ${item.quantity}</small>
      </div>

      <button type="button"
        data-remove="${escapeHTML(item.id)}">
        Remove
      </button>
    </div>
  `).join("");
}

function addToCart(id) {
  const product = products.find(p => String(p.id) === String(id));
  if (!product) return;

  const existing = cart.find(p => String(p.id) === String(id));

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
  showMessage(product.name + " added to your bag.");
}

function openCart() {
  const drawer = $("cartDrawer");
  const overlay = $("cartOverlay");

  if (drawer) {
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }

  if (overlay) overlay.hidden = false;

  document.body.style.overflow = "hidden";
}

function closeCart() {
  const drawer = $("cartDrawer");
  const overlay = $("cartOverlay");

  if (drawer) {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  }

  if (overlay) overlay.hidden = true;

  document.body.style.overflow = "";
}

function orderOnWhatsApp(items) {
  if (!items.length) {
    showMessage("Your shopping bag is empty.");
    return;
  }

  const lines = items.map(item =>
    `• ${item.name} (${item.category}) - Qty: ${item.quantity || 1}`
  ).join("\n");

  const message =
    "Hello RMY CLOTHING, I would like to enquire/order:\n\n" +
    lines +
    "\n\nPlease confirm the prices, sizes and availability. Thank you.";

  window.open(
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(message),
    "_blank"
  );
}

if (productGrid) {
  productGrid.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");
    const orderButton = event.target.closest("[data-order]");

    if (addButton) addToCart(addButton.dataset.add);

    if (orderButton) {
      const product = products.find(
        p => String(p.id) === String(orderButton.dataset.order)
      );

      if (product) {
        orderOnWhatsApp([{ ...product, quantity: 1 }]);
      }
    }
  });
}

if ($("cartButton")) {
  $("cartButton").addEventListener("click", openCart);
}

if ($("closeCart")) {
  $("closeCart").addEventListener("click", closeCart);
}

if ($("cartOverlay")) {
  $("cartOverlay").addEventListener("click", closeCart);
}

if ($("cartItems")) {
  $("cartItems").addEventListener("click", event => {
    const button = event.target.closest("[data-remove]");
    if (!button) return;

    cart = cart.filter(
      item => String(item.id) !== String(button.dataset.remove)
    );

    renderCart();
  });
}

if ($("checkoutButton")) {
  $("checkoutButton").addEventListener("click", () => {
    orderOnWhatsApp(cart);
  });
}

// ============================================
// 10. ADMIN MODALS
// ============================================

function openLogin() {
  if (loginModal) loginModal.style.display = "flex";
}

function closeLogin() {
  if (loginModal) loginModal.style.display = "none";
}

function openAdmin() {
  if (adminModal) adminModal.style.display = "flex";
}

function closeAdmin() {
  if (adminModal) adminModal.style.display = "none";
}

// Make functions available to HTML onclick.
window.openLogin = openLogin;
window.closeLogin = closeLogin;
window.openAdmin = openAdmin;
window.closeAdmin = closeAdmin;

// ============================================
// 11. VERIFY ADMIN ACCOUNT
// ============================================

async function verifyAdmin() {
  const { data: { user }, error: authError } =
    await db.auth.getUser();

  if (authError || !user) return false;

  const { data, error } = await db
    .from("admins")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    console.error("Admin verification:", error);
    return false;
  }

  return !!data;
}

// ============================================
// 12. ADMIN LOGIN
// ============================================

if (loginForm) {
  loginForm.addEventListener("submit", async event => {
    event.preventDefault();

    const email = $("adminEmail")?.value.trim();
    const password = $("adminPassword")?.value;
    const button = loginForm.querySelector('[type="submit"]');

    if (button) button.disabled = true;

    const { error } = await db.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      showMessage("Login failed: " + error.message);
      if (button) button.disabled = false;
      return;
    }

    const allowed = await verifyAdmin();

    if (!allowed) {
      await db.auth.signOut();
      showMessage("This account is not registered as an admin.");
      if (button) button.disabled = false;
      return;
    }

    closeLogin();

    // Import the 64 original products after admin login.
    await importOriginalProducts();

    openAdmin();

    if (button) button.disabled = false;
    showMessage("Welcome to RMY CLOTHING Admin!");
  });
}

// ============================================
// 13. LOAD ADMIN PRODUCTS
// ============================================

async function loadAdminProducts() {
  const list = $("adminProductList");
  if (!list) return;

  list.innerHTML = "<p>Loading products...</p>";

  const { data, error } = await db
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    list.innerHTML = "<p>Unable to load products.</p>";
    console.error(error);
    return;
  }

  products = data || [];

  list.innerHTML = products.map(product => `
    <div class="admin-product-row">

      <img src="${escapeHTML(imageOf(product))}"
        alt="${escapeHTML(product.name)}">

      <div class="admin-product-details">
        <strong>${escapeHTML(product.name)}</strong>
        <p>${escapeHTML(product.category)}</p>
        <p>${formatPrice(product.price)}</p>
      </div>

      <div class="admin-product-actions">
        <button type="button"
          data-edit="${product.id}">
          Edit
        </button>

        <button type="button"
          data-delete="${product.id}">
          Delete
        </button>
      </div>

    </div>
  `).join("");

  list.onclick = event => {
    const editButton = event.target.closest("[data-edit]");
    const deleteButton = event.target.closest("[data-delete]");

    if (editButton) editProduct(editButton.dataset.edit);

    if (deleteButton) deleteProduct(deleteButton.dataset.delete);
  };
}

// ============================================
// 14. PRODUCT IMAGE PREVIEW
// ============================================

if ($("productImage")) {
  $("productImage").addEventListener("change", event => {
    const file = event.target.files[0];
    const preview = $("imagePreview");

    if (!file || !preview) return;

    if (!file.type.startsWith("image/")) {
      showMessage("Please select an image file.");
      event.target.value = "";
      return;
    }

    preview.src = URL.createObjectURL(file);
    preview.style.display = "block";
  });
}

// ============================================
// 15. ADD OR UPDATE PRODUCT
// ============================================

if (productForm) {
  productForm.addEventListener("submit", async event => {
    event.preventDefault();

    if (!(await verifyAdmin())) {
      showMessage("Please login as admin first.");
      return;
    }

    const name = $("productName")?.value.trim();
    const category = $("productCategory")?.value;
    const priceText = $("productPrice")?.value;
    const price = priceText === "" ? null : Number(priceText);
    const imageFile = $("productImage")?.files[0];

    if (!name || !category ||
        (price !== null && (!Number.isFinite(price) || price < 0))) {
      showMessage("Please enter valid product details.");
      return;
    }

    const saveButton = $("saveProductButton");

    if (saveButton) saveButton.disabled = true;

    let imageURL = "";

    if (editingProductId) {
      const oldProduct = products.find(
        p => String(p.id) === String(editingProductId)
      );

      imageURL = oldProduct ? imageOf(oldProduct) : "";
    }

    if (imageFile) {
      if (!imageFile.type.startsWith("image/")) {
        showMessage("Please choose a valid image.");
        if (saveButton) saveButton.disabled = false;
        return;
      }

      const extension = imageFile.name.split(".").pop().toLowerCase();
      const filePath =
        Date.now() + "-" + Math.random().toString(36).slice(2) +
        "." + extension;

      const { error: uploadError } = await db.storage
        .from(STORAGE_BUCKET)
        .upload(filePath, imageFile);

      if (uploadError) {
        showMessage("Image upload failed: " + uploadError.message);
        if (saveButton) saveButton.disabled = false;
        return;
      }

      const { data: urlData } = db.storage
        .from(STORAGE_BUCKET)
        .getPublicUrl(filePath);

      imageURL = urlData.publicUrl;
    }

    if (!imageURL) {
      showMessage("Please choose a product image.");
      if (saveButton) saveButton.disabled = false;
      return;
    }

    const productData = {
      name,
      category,
      price,
      image_url: imageURL
    };

    let result;

    if (editingProductId) {
      result = await db
        .from("products")
        .update(productData)
        .eq("id", editingProductId);
    } else {
      result = await db
        .from("products")
        .insert([productData]);
    }

    if (result.error) {
      showMessage("Save failed: " + result.error.message);
      console.error(result.error);
      if (saveButton) saveButton.disabled = false;
      return;
    }

    showMessage("Product saved successfully!");

    resetProductForm();

    await loadProducts();
    await loadAdminProducts();

    if (saveButton) saveButton.disabled = false;
  });
}

// ============================================
// 16. EDIT PRODUCT
// ============================================

function editProduct(id) {
  const product = products.find(
    p => String(p.id) === String(id)
  );

  if (!product) return;

  editingProductId = product.id;

  if ($("productName")) $("productName").value = product.name;
  if ($("productCategory")) $("productCategory").value = product.category;
  if ($("productPrice")) $("productPrice").value = product.price ?? "";

  const preview = $("imagePreview");

  if (preview) {
    preview.src = imageOf(product);
    preview.style.display = "block";
  }

  if ($("formTitle")) $("formTitle").textContent = "Edit Product";

  if ($("saveProductButton")) {
    $("saveProductButton").textContent = "Update Product";
  }

  if ($("cancelEdit")) $("cancelEdit").style.display = "inline-block";
}

window.editProduct = editProduct;

// ============================================
// 17. DELETE PRODUCT
// ============================================

async function deleteProduct(id) {
  if (!confirm("Are you sure you want to delete this product?")) {
    return;
  }

  if (!(await verifyAdmin())) {
    showMessage("Admin access required.");
    return;
  }

  const { error } = await db
    .from("products")
    .delete()
    .eq("id", id);

  if (error) {
    showMessage("Delete failed: " + error.message);
    console.error(error);
    return;
  }

  showMessage("Product deleted.");

  await loadProducts();
  await loadAdminProducts();
}

window.deleteProduct = deleteProduct;

// ============================================
// 18. RESET PRODUCT FORM
// ============================================

function resetProductForm() {
  if (productForm) productForm.reset();

  editingProductId = null;

  if ($("formTitle")) $("formTitle").textContent = "Add New Product";

  if ($("saveProductButton")) {
    $("saveProductButton").textContent = "Save Product";
  }

  if ($("cancelEdit")) $("cancelEdit").style.display = "none";

  if ($("imagePreview")) {
    $("imagePreview").src = "";
    $("imagePreview").style.display = "none";
  }
}

if ($("cancelEdit")) {
  $("cancelEdit").addEventListener("click", resetProductForm);
}

// ============================================
// 19. LOGOUT
// ============================================

async function adminLogout() {
  await db.auth.signOut();

  closeAdmin();
  closeLogin();

  showMessage("You have logged out.");
}

window.adminLogout = adminLogout;

if ($("logoutButton")) {
  $("logoutButton").addEventListener("click", adminLogout);
}

if ($("refreshProducts")) {
  $("refreshProducts").addEventListener("click", async () => {
    await loadProducts();
    await loadAdminProducts();
    showMessage("Products refreshed.");
  });
}

// ============================================
// 20. NAVIGATION AND CONTACT
// ============================================

const menuToggle = $("menuToggle");
const navMenu = $("navMenu") || $("mainNav");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(open));
  });

  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if ($("contactWhatsApp")) {
  $("contactWhatsApp").href =
    "https://wa.me/" + WHATSAPP_NUMBER;
}

if ($("year")) {
  $("year").textContent = new Date().getFullYear();
}

if ($("currentYear")) {
  $("currentYear").textContent = new Date().getFullYear();
}

// ============================================
// 21. START APP
// ============================================

document.addEventListener("DOMContentLoaded", async () => {
  await loadProducts();
  renderCart();

  // Open login from the navigation admin button.
  const adminButton = $("openAdmin");

  if (adminButton) {
    adminButton.addEventListener("click", openLogin);
  }

  const loginButton = $("adminLoginButton");

  if (loginButton) {
    loginButton.addEventListener("click", openLogin);
  }

  const closeLoginButton = $("closeLogin");

  if (closeLoginButton) {
    closeLoginButton.addEventListener("click", closeLogin);
  }

  const closeAdminButton = $("closeAdmin");

  if (closeAdminButton) {
    closeAdminButton.addEventListener("click", closeAdmin);
  }
});
