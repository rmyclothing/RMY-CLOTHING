/* =====================================
   RMY CLOTHING - COMPLETE APP.JS
   ===================================== */

const SUPABASE_URL = "https://dwtcyuhyuqribiabeeuu.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_HStU95mHJ7r5n3pTIBJVDw_FlCt1nYG";

const WHATSAPP_NUMBER = "2347040378599";
const STORAGE_BUCKET = "rmy-products";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

let products = [];
let editingProductId = null;

const $ = id => document.getElementById(id);

function message(id, text) {
  const element = $(id);
  if (element) element.textContent = text;
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]);
}

/* =====================================
   MODALS
   ===================================== */

function openLogin() {
  $("loginModal").style.display = "flex";
}

function closeLogin() {
  $("loginModal").style.display = "none";
}

function openAdmin() {
  $("adminModal").style.display = "flex";
}

function closeAdmin() {
  $("adminModal").style.display = "none";
}

/* =====================================
   AUTHENTICATION
   ===================================== */

async function verifyAdmin() {
  const { data: { user }, error } = await db.auth.getUser();

  if (error || !user) return false;

  const { data, error: adminError } = await db
    .from("admins")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (adminError) {
    console.error(adminError);
    return false;
  }

  return Boolean(data);
}

async function loginAdmin(event) {
  event.preventDefault();

  const email = $("adminEmail").value.trim();
  const password = $("adminPassword").value;
  const button = $("loginForm").querySelector('button[type="submit"]');

  button.disabled = true;
  message("loginMessage", "Checking login...");

  try {
    const { error } = await db.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;

    const isAdmin = await verifyAdmin();

    if (!isAdmin) {
      await db.auth.signOut();
      throw new Error("This account is not registered as an admin.");
    }

    $("loginForm").reset();
    closeLogin();
    openAdmin();

    await loadProducts();
    await loadAdminProducts();

    message("loginMessage", "");
    showToast("Welcome to RMY CLOTHING!");

  } catch (error) {
    message("loginMessage", error.message);
  } finally {
    button.disabled = false;
  }
}

async function logoutAdmin() {
  const { error } = await db.auth.signOut();

  if (error) {
    showToast(error.message);
    return;
  }

  closeAdmin();
  showToast("You have logged out.");
}

/* =====================================
   TOAST
   ===================================== */

function showToast(text) {
  const toast = $("toast");
  if (!toast) {
    alert(text);
    return;
  }

  toast.textContent = text;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/* =====================================
   LOAD PRODUCTS
   ===================================== */

async function loadProducts() {
  const grid = $("productGrid");

  grid.innerHTML = "<p>Loading collection...</p>";

  const { data, error } = await db
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    grid.innerHTML = "<p>Unable to load products.</p>";
    console.error(error);
    return;
  }

  products = data || [];
  displayProducts(products);

  const count = $("productCount");
  if (count) {
    count.textContent = `${products.length} Products Available`;
  }
}

/* =====================================
   DISPLAY PRODUCTS
   ===================================== */

function displayProducts(items) {
  const grid = $("productGrid");

  if (!items.length) {
    grid.innerHTML = "<p>No products available yet.</p>";
    return;
  }

  grid.innerHTML = items.map(product => `
    <article class="product-card">
      <img
        src="${escapeHTML(product.image_url)}"
        alt="${escapeHTML(product.name)}"
        loading="lazy"
      >

      <div class="product-info">
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.category)}</p>
        <strong>₦${Number(product.price).toLocaleString()}</strong>

        <a class="whatsapp-order"
          href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            "Hello RMY CLOTHING, I want to order " + product.name
          )}"
          target="_blank"
          rel="noopener">
          ORDER ON WHATSAPP
        </a>
      </div>
    </article>
  `).join("");
}

/* =====================================
   SEARCH AND FILTER
   ===================================== */

function searchProducts() {
  const search = $("searchInput").value.toLowerCase();

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(search) ||
    product.category.toLowerCase().includes(search)
  );

  displayProducts(filtered);
}

function filterCategory(category) {
  const filtered = category === "All"
    ? products
    : products.filter(product => product.category === category);

  displayProducts(filtered);
}

/* =====================================
   ADMIN PRODUCT LIST
   ===================================== */

async function loadAdminProducts() {
  const list = $("adminProductList");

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

  if (!products.length) {
    list.innerHTML = "<p>No products added yet.</p>";
    return;
  }

  list.innerHTML = products.map(product => `
    <div class="admin-product">
      <img src="${escapeHTML(product.image_url)}" alt="">

      <div>
        <strong>${escapeHTML(product.name)}</strong>
        <p>₦${Number(product.price).toLocaleString()}</p>
        <small>${escapeHTML(product.category)}</small>
      </div>

      <button type="button"
        onclick="editProduct('${product.id}')">
        Edit
      </button>

      <button type="button"
        onclick="deleteProduct('${product.id}')">
        Delete
      </button>
    </div>
  `).join("");
}

/* =====================================
   IMAGE PREVIEW
   ===================================== */

$("productImage").addEventListener("change", event => {
  const file = event.target.files[0];
  const preview = $("imagePreview");

  preview.innerHTML = "";

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    showToast("Please select an image.");
    event.target.value = "";
    return;
  }

  const image = document.createElement("img");
  image.src = URL.createObjectURL(file);
  image.style.maxWidth = "180px";
  image.style.borderRadius = "10px";

  preview.appendChild(image);
});

/* =====================================
   SAVE PRODUCT
   ===================================== */

async function saveProduct(event) {
  event.preventDefault();

  const button = $("saveProductButton");
  button.disabled = true;

  try {
    if (!(await verifyAdmin())) {
      throw new Error("Please login as an admin.");
    }

    const name = $("productName").value.trim();
    const category = $("productCategory").value;
    const price = Number($("productPrice").value);
    const file = $("productImage").files[0];

    if (!name || !category || !Number.isFinite(price) || price < 0) {
      throw new Error("Enter valid product details.");
    }

    let imageURL = "";

    if (editingProductId) {
      const existing = products.find(
        product => product.id === editingProductId
      );
      imageURL = existing?.image_url || "";
    }

    if (file) {
      if (!file.type.startsWith("image/")) {
        throw new Error("Select a valid image.");
      }

      const extension = file.name.split(".").pop();
      const filePath =
        `${crypto.randomUUID()}.${extension}`;

      const { error: uploadError } = await db.storage
        .from(STORAGE_BUCKET)
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = db.storage
        .from(STORAGE_BUCKET)
        .getPublicUrl(filePath);

      imageURL = data.publicUrl;
    }

    if (!imageURL) {
      throw new Error("Please choose a product image.");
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

    if (result.error) throw result.error;

    showToast("Product saved successfully!");

    resetProductForm();
    await loadProducts();
    await loadAdminProducts();

  } catch (error) {
    message("productMessage", error.message);
    console.error(error);
  } finally {
    button.disabled = false;
  }
}

/* =====================================
   EDIT PRODUCT
   ===================================== */

function editProduct(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  editingProductId = id;

  $("productId").value = id;
  $("productName").value = product.name;
  $("productCategory").value = product.category;
  $("productPrice").value = product.price;

  $("formTitle").textContent = "Edit Product";
  $("saveProductButton").textContent = "UPDATE PRODUCT";

  $("imagePreview").innerHTML = `
    <img src="${escapeHTML(product.image_url)}"
      alt="Current product image"
      style="max-width:180px;border-radius:10px">
  `;

  $("productMessage").textContent = "";
}

/* =====================================
   DELETE PRODUCT
   ===================================== */

async function deleteProduct(id) {
  if (!confirm("Are you sure you want to delete this product?")) {
    return;
  }

  if (!(await verifyAdmin())) {
    showToast("Admin access required.");
    return;
  }

  const { error } = await db
    .from("products")
    .delete()
    .eq("id", id);

  if (error) {
    showToast(error.message);
    return;
  }

  showToast("Product deleted.");

  await loadProducts();
  await loadAdminProducts();
}

/* =====================================
   RESET PRODUCT FORM
   ===================================== */

function resetProductForm() {
  $("productForm").reset();

  editingProductId = null;

  $("productId").value = "";
  $("formTitle").textContent = "Add New Product";
  $("saveProductButton").textContent = "SAVE PRODUCT";
  $("imagePreview").innerHTML = "";
  $("productMessage").textContent = "";
}

/* =====================================
   BUTTON CONNECTIONS
   ===================================== */

$("openAdmin").addEventListener("click", openLogin);
$("closeLogin").addEventListener("click", closeLogin);
$("closeAdmin").addEventListener("click", closeAdmin);

$("loginForm").addEventListener("submit", loginAdmin);
$("productForm").addEventListener("submit", saveProduct);

$("logoutButton").addEventListener("click", logoutAdmin);
$("cancelEdit").addEventListener("click", resetProductForm);
$("refreshProducts").addEventListener("click", async () => {
  await loadProducts();
  await loadAdminProducts();
});

$("searchInput").addEventListener("input", searchProducts);

$("categoryFilter").addEventListener("change", event => {
  filterCategory(event.target.value);
});

/* =====================================
   MOBILE MENU
   ===================================== */

$("menuToggle").addEventListener("click", () => {
  $("navMenu").classList.toggle("active");
});

/* =====================================
   FOOTER YEAR
   ===================================== */

$("year").textContent = new Date().getFullYear();

/* =====================================
   START APPLICATION
   ===================================== */

loadProducts();
