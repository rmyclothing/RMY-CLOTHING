// ======================================
// RMY CLOTHING - COMPLETE APP.JS
// ======================================

const SUPABASE_URL = "PASTE_YOUR_PROJECT_URL_HERE";
const SUPABASE_KEY = "PASTE_YOUR_PUBLISHABLE_KEY_HERE";

const WHATSAPP_NUMBER = "2347040378599";
const STORAGE_BUCKET = "rmy-products";

const db = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

let products = [];
let editingProductId = null;

// ======================================
// ELEMENTS
// ======================================

const productGrid = document.getElementById("productGrid");
const loginModal = document.getElementById("loginModal");
const adminModal = document.getElementById("adminModal");
const loginForm = document.getElementById("loginForm");
const productForm = document.getElementById("productForm");

// ======================================
// LOAD PRODUCTS
// ======================================

async function loadProducts() {
  if (!productGrid) return;

  productGrid.innerHTML = "<p>Loading collection...</p>";

  const { data, error } = await db
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    productGrid.innerHTML = "<p>Unable to load products.</p>";
    console.error(error);
    return;
  }

  products = data || [];
  displayProducts(products);
}

// ======================================
// DISPLAY PRODUCTS
// ======================================

function displayProducts(items) {
  if (!productGrid) return;

  if (!items.length) {
    productGrid.innerHTML = "<p>No products available yet.</p>";
    return;
  }

  productGrid.innerHTML = items.map(product => `
    <div class="product-card">
      <img src="${escapeHTML(product.image_url)}"
           alt="${escapeHTML(product.name)}"
           loading="lazy">

      <div class="product-info">
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.category)}</p>
        <strong>₦${Number(product.price).toLocaleString()}</strong>

        <a class="whatsapp-order"
           href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
             "Hello RMY CLOTHING, I want to order " + product.name
           )}"
           target="_blank">
           Order on WhatsApp
        </a>
      </div>
    </div>
  `).join("");
}

// ======================================
// SEARCH PRODUCTS
// ======================================

function searchProducts() {
  const search = document
    .getElementById("searchInput")
    ?.value.toLowerCase() || "";

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(search) ||
    product.category.toLowerCase().includes(search)
  );

  displayProducts(filtered);
}

// ======================================
// CATEGORY FILTER
// ======================================

function filterCategory(category) {
  if (!category || category === "All") {
    displayProducts(products);
    return;
  }

  displayProducts(
    products.filter(product => product.category === category)
  );
}

// ======================================
// ADMIN LOGIN MODAL
// ======================================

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

// ======================================
// ADMIN AUTHENTICATION
// ======================================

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
    console.error(error);
    return false;
  }

  return !!data;
}

// ======================================
// LOGIN
// ======================================

if (loginForm) {
  loginForm.addEventListener("submit", async event => {
    event.preventDefault();

    const email = document.getElementById("adminEmail").value.trim();
    const password = document.getElementById("adminPassword").value;

    const button = loginForm.querySelector('button[type="submit"]');
    if (button) button.disabled = true;

    const { error } = await db.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      alert("Login failed: " + error.message);
      if (button) button.disabled = false;
      return;
    }

    const isAdmin = await verifyAdmin();

    if (!isAdmin) {
      await db.auth.signOut();
      alert("This account is not registered as an admin.");
      if (button) button.disabled = false;
      return;
    }

    closeLogin();
    openAdmin();
    await loadProducts();
    await loadAdminProducts();

    if (button) button.disabled = false;
    alert("Welcome to RMY CLOTHING Admin Dashboard!");
  });
}

// ======================================
// ADMIN PRODUCTS
// ======================================

async function loadAdminProducts() {
  const adminList = document.getElementById("adminProductList");
  if (!adminList) return;

  const { data, error } = await db
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    adminList.innerHTML = "<p>Unable to load admin products.</p>";
    console.error(error);
    return;
  }

  products = data || [];

  adminList.innerHTML = products.map(product => `
    <div class="admin-product">
      <img src="${escapeHTML(product.image_url)}" alt="">
      <div>
        <strong>${escapeHTML(product.name)}</strong>
        <p>₦${Number(product.price).toLocaleString()}</p>
      </div>

      <button type="button"
        onclick="editProduct('${product.id}')">Edit</button>

      <button type="button"
        onclick="deleteProduct('${product.id}')">Delete</button>
    </div>
  `).join("");
}

// ======================================
// ADD / UPDATE PRODUCT
// ======================================

if (productForm) {
  productForm.addEventListener("submit", async event => {
    event.preventDefault();

    if (!(await verifyAdmin())) {
      alert("Please login as admin first.");
      return;
    }

    const name = document.getElementById("productName").value.trim();
    const category = document.getElementById("productCategory").value;
    const price = Number(document.getElementById("productPrice").value);
    const imageFile = document.getElementById("productImage").files[0];

    if (!name || !category || !Number.isFinite(price) || price < 0) {
      alert("Please enter valid product details.");
      return;
    }

    let imageURL = "";

    if (editingProductId) {
      const existing = products.find(p => p.id === editingProductId);
      imageURL = existing?.image_url || "";
    }

    if (imageFile) {
      if (!imageFile.type.startsWith("image/")) {
        alert("Please select an image.");
        return;
      }

      const extension = imageFile.name.split(".").pop();
      const filePath = `${crypto.randomUUID()}.${extension}`;

      const { error: uploadError } = await db.storage
        .from(STORAGE_BUCKET)
        .upload(filePath, imageFile);

      if (uploadError) {
        alert("Image upload failed: " + uploadError.message);
        return;
      }

      const { data: urlData } = db.storage
        .from(STORAGE_BUCKET)
        .getPublicUrl(filePath);

      imageURL = urlData.publicUrl;
    }

    if (!imageURL) {
      alert("Please choose a product image.");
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
      alert("Save failed: " + result.error.message);
      return;
    }

    alert("Product saved successfully!");

    resetProductForm();
    await loadProducts();
    await loadAdminProducts();
  });
}

// ======================================
// EDIT PRODUCT
// ======================================

function editProduct(id) {
  const product = products.find(p => p.id === id);

  if (!product) return;

  editingProductId = id;

  document.getElementById("productName").value = product.name;
  document.getElementById("productCategory").value = product.category;
  document.getElementById("productPrice").value = product.price;

  const submitButton = productForm?.querySelector('button[type="submit"]');

  if (submitButton) submitButton.textContent = "Update Product";
}

// ======================================
// DELETE PRODUCT
// ======================================

async function deleteProduct(id) {
  if (!confirm("Are you sure you want to delete this product?")) return;

  if (!(await verifyAdmin())) {
    alert("Admin access required.");
    return;
  }

  const { error } = await db
    .from("products")
    .delete()
    .eq("id", id);

  if (error) {
    alert("Delete failed: " + error.message);
    return;
  }

  alert("Product deleted.");
  await loadProducts();
  await loadAdminProducts();
}

// ======================================
// RESET FORM
// ======================================

function resetProductForm() {
  if (productForm) productForm.reset();

  editingProductId = null;

  const submitButton = productForm?.querySelector('button[type="submit"]');

  if (submitButton) submitButton.textContent = "Add Product";
}

// ======================================
// LOGOUT
// ======================================

async function adminLogout() {
  await db.auth.signOut();
  closeAdmin();
  closeLogin();
  alert("You have logged out.");
}

// ======================================
// BASIC HTML ESCAPING
// ======================================

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

// ======================================
// START APP
// ======================================

document.addEventListener("DOMContentLoaded", async () => {
  await loadProducts();

  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", searchProducts);
  }

  const categorySelect = document.getElementById("categoryFilter");
  if (categorySelect) {
    categorySelect.addEventListener("change", () => {
      filterCategory(categorySelect.value);
    });
  }

  const loginButton = document.getElementById("adminLoginButton");
  if (loginButton) loginButton.addEventListener("click", openLogin);

  const logoutButton = document.getElementById("adminLogoutButton");
  if (logoutButton) logoutButton.addEventListener("click", adminLogout);

  const cancelButton = document.getElementById("cancelProductButton");
  if (cancelButton) cancelButton.addEventListener("click", resetProductForm);
});
