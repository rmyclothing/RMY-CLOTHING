// RMY CLOTHING
// Product catalogue and website functions

const WHATSAPP_NUMBER = "2347040378599";

const PRODUCTS = [

  // LUXURY SHIRTS & TROUSERS

  { id:"LST-01", name:"Luxury Shirt & Trousers 01", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/HfsHmwff/IMG-20261222-WA0063.jpg", price:null },
  { id:"LST-02", name:"Luxury Shirt & Trousers 02", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/JFQ2kxNv/IMG-20261222-WA0077.jpg", price:null },
  { id:"LST-03", name:"Luxury Shirt & Trousers 03", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/tMDN81cb/IMG-20261222-WA0079.jpg", price:null },
  { id:"LST-04", name:"Luxury Shirt & Trousers 04", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/PvWtbYb3/IMG-20261222-WA0073.jpg", price:null },
  { id:"LST-05", name:"Luxury Shirt & Trousers 05", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/QvvtmT0n/IMG-20261222-WA0069.jpg", price:null },
  { id:"LST-06", name:"Luxury Shirt & Trousers 06", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/pjFJH2J4/IMG-20261222-WA0062.jpg", price:null },
  { id:"LST-07", name:"Luxury Shirt & Trousers 07", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/bYhZdqg/IMG-20261222-WA0075.jpg", price:null },
  { id:"LST-08", name:"Luxury Shirt & Trousers 08", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/QFt5674F/IMG-20261222-WA0074.jpg", price:null },
  { id:"LST-09", name:"Luxury Shirt & Trousers 09", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/GrJzhSx/IMG-20261222-WA0072.jpg", price:null },
  { id:"LST-10", name:"Luxury Shirt & Trousers 10", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/602QtRy8/IMG-20261222-WA0078.jpg", price:null },
  { id:"LST-11", name:"Luxury Shirt & Trousers 11", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/bRrnzCJV/IMG-20261222-WA0066.jpg", price:null },
  { id:"LST-12", name:"Luxury Shirt & Trousers 12", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/4wLD8hPw/IMG-20261222-WA0061.jpg", price:null },
  { id:"LST-13", name:"Luxury Shirt & Trousers 13", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/LDjcKRd8/IMG-20261222-WA0076.jpg", price:null },
  { id:"LST-14", name:"Luxury Shirt & Trousers 14", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/W44C2bk5/IMG-20261222-WA0050.jpg", price:null },
  { id:"LST-15", name:"Luxury Shirt & Trousers 15", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/7NpyJVfQ/IMG-20261222-WA0059.jpg", price:null },
  { id:"LST-16", name:"Luxury Shirt & Trousers 16", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/9kmh3SPQ/IMG-20261222-WA0067.jpg", price:null },
  { id:"LST-17", name:"Luxury Shirt & Trousers 17", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/ymf06wwt/IMG-20261222-WA0052.jpg", price:null },
  { id:"LST-18", name:"Luxury Shirt & Trousers 18", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/qMT9TvTf/IMG-20261222-WA0051.jpg", price:null },
  { id:"LST-19", name:"Luxury Shirt & Trousers 19", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/HpkxpWW7/IMG-20261222-WA0049.jpg", price:null },
  { id:"LST-20", name:"Luxury Shirt & Trousers 20", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/PsGPgKXL/IMG-20261222-WA0065.jpg", price:null },
  { id:"LST-21", name:"Luxury Shirt & Trousers 21", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/CTcc0B4/IMG-20261222-WA0056.jpg", price:null },
  { id:"LST-22", name:"Luxury Shirt & Trousers 22", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/C5zF8p64/IMG-20261222-WA0068.jpg", price:null },
  { id:"LST-23", name:"Luxury Shirt & Trousers 23", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/gbZryhDj/IMG-20261222-WA0054.jpg", price:null },
  { id:"LST-24", name:"Luxury Shirt & Trousers 24", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/4ZfbGrmT/IMG-20261222-WA0053.jpg", price:null },
  { id:"LST-25", name:"Luxury Shirt & Trousers 25", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/QjXvghR0/IMG-20261222-WA0060.jpg", price:null },
  { id:"LST-26", name:"Luxury Shirt & Trousers 26", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/tMc0PYCB/IMG-20261222-WA0058.jpg", price:null },
  { id:"LST-27", name:"Luxury Shirt & Trousers 27", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/QsjGnhs/IMG-20261222-WA0048.jpg", price:null },
  { id:"LST-28", name:"Luxury Shirt & Trousers 28", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/BKtm7QbK/IMG-20261222-WA0064.jpg", price:null },
  { id:"LST-29", name:"Luxury Shirt & Trousers 29", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/q4Z7Fn4/IMG-20261222-WA0045.jpg", price:null },
  { id:"LST-30", name:"Luxury Shirt & Trousers 30", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/dwhX2tGr/IMG-20261222-WA0057.jpg", price:null },
  { id:"LST-31", name:"Luxury Shirt & Trousers 31", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/XZZ8CB3L/IMG-20261222-WA0047.jpg", price:null },
  { id:"LST-32", name:"Luxury Shirt & Trousers 32", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/HD35SdrV/IMG-20261222-WA0070.jpg", price:null },
  { id:"LST-33", name:"Luxury Shirt & Trousers 33", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/G3RYHJRj/IMG-20261222-WA0043.jpg", price:null },
  { id:"LST-34", name:"Luxury Shirt & Trousers 34", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/1tRw3tLd/IMG-20261222-WA0044.jpg", price:null },
  { id:"LST-35", name:"Luxury Shirt & Trousers 35", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/mCw424Vv/IMG-20261222-WA0042.jpg", price:null },
  { id:"LST-36", name:"Luxury Shirt & Trousers 36", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/65XKtLK/IMG-20261222-WA0046.jpg", price:null },
  { id:"LST-37", name:"Luxury Shirt & Trousers 37", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/gZSfQHsR/IMG-20261222-WA0041.jpg", price:null },
  { id:"LST-38", name:"Luxury Shirt & Trousers 38", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/zWH1xnvn/IMG-20261222-WA0040.jpg", price:null },
  { id:"LST-39", name:"Luxury Shirt & Trousers 39", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/gMWgV16d/IMG-20261222-WA0039.jpg", price:null },
  { id:"LST-40", name:"Luxury Shirt & Trousers 40", category:"Luxury Shirts & Trousers", image:"https://i.ibb.co/1VGV2nS/IMG-20261222-WA0038.jpg", price:null },

  // BABBAR RIGA

  { id:"BR-01", name:"Babbar Riga 01", category:"Babbar Riga", image:"https://i.ibb.co/Vcg84xqT/IMG-20261223-WA0038.jpg", price:null },
  { id:"BR-02", name:"Babbar Riga 02", category:"Babbar Riga", image:"https://i.ibb.co/qSpj3kb/IMG-20261223-WA0033.jpg", price:null },
  { id:"BR-03", name:"Babbar Riga 03", category:"Babbar Riga", image:"https://i.ibb.co/cXY8x9Ls/IMG-20261223-WA0034.jpg", price:null },
  { id:"BR-04", name:"Babbar Riga 04", category:"Babbar Riga", image:"https://i.ibb.co/0VjFbTyJ/IMG-20261223-WA0037.jpg", price:null },
  { id:"BR-05", name:"Babbar Riga 05", category:"Babbar Riga", image:"https://i.ibb.co/R42M9zcn/IMG-20261223-WA0031.jpg", price:null },
  { id:"BR-06", name:"Babbar Riga 06", category:"Babbar Riga", image:"https://i.ibb.co/4CRyzDz/IMG-20261223-WA0036.jpg", price:null },
  { id:"BR-07", name:"Babbar Riga 07", category:"Babbar Riga", image:"https://i.ibb.co/KpfVvN4y/IMG-20261223-WA0029.jpg", price:null },
  { id:"BR-08", name:"Babbar Riga 08", category:"Babbar Riga", image:"https://i.ibb.co/Cpy8GQVX/IMG-20261223-WA0028.jpg", price:null },
  { id:"BR-09", name:"Babbar Riga 09", category:"Babbar Riga", image:"https://i.ibb.co/20tNPqQ6/IMG-20261223-WA0035.jpg", price:null },
  { id:"BR-10", name:"Babbar Riga 10", category:"Babbar Riga", image:"https://i.ibb.co/1GHgCwbr/IMG-20261223-WA0030.jpg", price:null },
  { id:"BR-11", name:"Babbar Riga 11", category:"Babbar Riga", image:"https://i.ibb.co/27y66VX9/IMG-20261223-WA0032.jpg", price:null },
  { id:"BR-12", name:"Babbar Riga 12", category:"Babbar Riga", image:"https://i.ibb.co/Z6KKsWdJ/IMG-20261223-WA0027.jpg", price:null },
  { id:"BR-13", name:"Babbar Riga 13", category:"Babbar Riga", image:"https://i.ibb.co/F4hxCNFn/IMG-20261223-WA0024.jpg", price:null },
  { id:"BR-14", name:"Babbar Riga 14", category:"Babbar Riga", image:"https://i.ibb.co/HTsJKXxX/IMG-20261223-WA0022.jpg", price:null },
  { id:"BR-15", name:"Babbar Riga 15", category:"Babbar Riga", image:"https://i.ibb.co/8DtVtyhD/IMG-20261223-WA0023.jpg", price:null },
  { id:"BR-16", name:"Babbar Riga 16", category:"Babbar Riga", image:"https://i.ibb.co/PZLw19nH/IMG-20261223-WA0026.jpg", price:null },
  { id:"BR-17", name:"Babbar Riga 17", category:"Babbar Riga", image:"https://i.ibb.co/V0XCdJ4P/IMG-20261223-WA0021.jpg", price:null },
  { id:"BR-18", name:"Babbar Riga 18", category:"Babbar Riga", image:"https://i.ibb.co/ym8kLBmz/IMG-20261223-WA0025.jpg", price:null },
  { id:"BR-19", name:"Babbar Riga 19", category:"Babbar Riga", image:"https://i.ibb.co/0p11GZ9B/IMG-20261223-WA0018.jpg", price:null },
  { id:"BR-20", name:"Babbar Riga 20", category:"Babbar Riga", image:"https://i.ibb.co/FL4PmHtN/IMG-20261223-WA0019.jpg", price:null },
  { id:"BR-21", name:"Babbar Riga 21", category:"Babbar Riga", image:"https://i.ibb.co/67zh7BgD/IMG-20261223-WA0017.jpg", price:null },
  { id:"BR-22", name:"Babbar Riga 22", category:"Babbar Riga", image:"https://i.ibb.co/vvLh0r9z/IMG-20261223-WA0020.jpg", price:null },

  // JALLABIYA

  { id:"JAL-01", name:"Jallabiya 01", category:"Jallabiya", image:"https://i.ibb.co/8g8ZyF5g/IMG-20261223-WA0044.jpg", price:null },
  { id:"JAL-02", name:"Jallabiya 02", category:"Jallabiya", image:"https://i.ibb.co/RTzMvq52/IMG-20261223-WA0043.jpg", price:null }

];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryTabs = document.getElementById("categoryTabs");
const collectionTitle = document.getElementById("collectionTitle");
const productTotal = document.getElementById("productTotal");
const emptyState = document.getElementById("emptyState");

const cartButton = document.getElementById("cartButton");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const toast = document.getElementById("toast");

let activeCategory = "All";
let cart = [];

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function renderProducts() {

  const term = searchInput.value.trim().toLowerCase();

  const filtered = PRODUCTS.filter(product => {

    const categoryMatch =
      activeCategory === "All" ||
      product.category === activeCategory;

    const searchMatch =
      `${product.name} ${product.category}`
      .toLowerCase()
      .includes(term);

    return categoryMatch && searchMatch;

  });

  collectionTitle.textContent =
    activeCategory === "All" ? "All Collections" : activeCategory;

  productTotal.textContent =
    `${filtered.length} ${filtered.length === 1 ? "piece" : "pieces"}`;

  emptyState.hidden = filtered.length !== 0;

  productGrid.innerHTML = filtered.map(product => `

    <article class="product-card">

      <div class="product-image-wrap">

        <img
          class="product-image"
          src="${escapeHTML(product.image)}"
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

        <h4 class="product-name">
          ${escapeHTML(product.name)}
        </h4>

        <p class="product-price">
          ${product.price
            ? `₦${Number(product.price).toLocaleString("en-NG")}`
            : "Contact for Price"}
        </p>

        <div class="product-actions">

          <button
            type="button"
            class="primary"
            data-add="${escapeHTML(product.id)}"
          >
            ADD TO BAG
          </button>

          <button
            type="button"
            data-order="${escapeHTML(product.id)}"
          >
            ORDER
          </button>

        </div>

      </div>

    </article>

  `).join("");

}

function showToast(message) {

  toast.textContent = message;
  toast.classList.add("show");

  window.clearTimeout(showToast.timer);

  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);

}

function openCart() {

  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");

  cartOverlay.hidden = false;

  document.body.style.overflow = "hidden";

}

function closeCart() {

  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");

  cartOverlay.hidden = true;

  document.body.style.overflow = "";

}

function addToCart(productId) {

  const product = PRODUCTS.find(item => item.id === productId);

  if (!product) return;

  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();

  showToast(`${product.name} added to your bag`);

}

function renderCart() {

  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  cartCount.textContent = count;

  if (!cart.length) {

    cartItems.innerHTML =
      '<p class="cart-empty">Your bag is currently empty.</p>';

    return;

  }

  cartItems.innerHTML = cart.map(item => `

    <div class="cart-row">

      <img
        src="${escapeHTML(item.image)}"
        alt="${escapeHTML(item.name)}"
      >

      <div>
        <strong>${escapeHTML(item.name)}</strong>

        <small>
          ${escapeHTML(item.category)} · Qty: ${item.quantity}
        </small>
      </div>

      <button
        class="remove-item"
        type="button"
        data-remove="${escapeHTML(item.id)}"
      >
        Remove
      </button>

    </div>

  `).join("");

}

function orderOnWhatsApp(items) {

  if (!items.length) {
    showToast("Your shopping bag is empty");
    return;
  }

  const lines = items.map(item =>
    `• ${item.name} (${item.category}) — Qty: ${item.quantity || 1}`
  ).join("\n");

  const message =
    `Hello RMY Clothing, I would like to enquire/order:\n\n` +
    `${lines}\n\n` +
    `Please confirm the prices, sizes and availability. Thank you.`;

  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener");

}

productGrid.addEventListener("click", event => {

  const addButton = event.target.closest("[data-add]");
  const orderButton = event.target.closest("[data-order]");

  if (addButton) {
    addToCart(addButton.dataset.add);
  }

  if (orderButton) {

    const product = PRODUCTS.find(
      item => item.id === orderButton.dataset.order
    );

    if (product) {
      orderOnWhatsApp([
        { ...product, quantity: 1 }
      ]);
    }

  }

});

categoryTabs.addEventListener("click", event => {

  const button = event.target.closest("[data-category]");

  if (!button) return;

  activeCategory = button.dataset.category;

  categoryTabs.querySelectorAll(".category-tab")
    .forEach(tab => {
      tab.classList.toggle("active", tab === button);
    });

  renderProducts();

});

searchInput.addEventListener("input", renderProducts);

cartButton.addEventListener("click", openCart);

document.getElementById("closeCart")
  .addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);

cartItems.addEventListener("click", event => {

  const removeButton = event.target.closest("[data-remove]");

  if (!removeButton) return;

  cart = cart.filter(
    item => item.id !== removeButton.dataset.remove
  );

  renderCart();

});

document.getElementById("checkoutButton")
  .addEventListener("click", () => {
    orderOnWhatsApp(cart);
  });

document.getElementById("contactWhatsApp").href =
  `https://wa.me/${WHATSAPP_NUMBER}`;

document.getElementById("currentYear").textContent =
  new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {

  const isOpen = mainNav.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

});

mainNav.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    mainNav.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

  });

});

renderProducts();
renderCart();
