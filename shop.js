

const CART_KEY = "cart";

function getCart() {
  const raw = localStorage.getItem(CART_KEY);
  return raw ? JSON.parse(raw) : [];
}

function setCart(arr) {
  localStorage.setItem(CART_KEY, JSON.stringify(arr));
  updateBadge();
}

function updateBadge() {
  const badge = document.getElementById("cartBadge");
  if (!badge) return;
  const cart = getCart();
  const total = cart.reduce((sum, it) => sum + (it.qty || 0), 0);
  badge.textContent = total;
}

function getProductFromPage() {
  const titleEl = document.querySelector(".product-title");
  const priceEl = document.querySelector(".product-price");
  const imgEl = document.getElementById("mainImg");
  const skuEl = document.querySelector(".product-meta p");
  const qtyEl = document.querySelector(".product-qty-row .qty-value");

  const title = titleEl ? titleEl.textContent.trim() : "";
  const priceText = priceEl ? priceEl.textContent.replace(/[^0-9.]/g, "") : "0";
  const price = parseFloat(priceText) || 0;
  const image = imgEl ? imgEl.src : "";
  let sku = "";
  if (skuEl && skuEl.textContent) {
    const m = skuEl.textContent.match(/SKU:\s*(\S+)/);
    sku = m ? m[1].trim() : title;
  } else {
    sku = title;
  }
  const qty = qtyEl ? parseInt(qtyEl.textContent, 10) || 1 : 1;

  return { sku, title, price, image, qty };
}

function addToCart() {
  const product = getProductFromPage();
  const cart = getCart();
  const found = cart.find((it) => it.sku === product.sku);
  if (found) {
    found.qty += product.qty;
  } else {
    cart.push({ ...product });
  }
  setCart(cart);
}

// Миниатюры
document.querySelectorAll(".product-thumbs .thumb").forEach((thumb) => {
  thumb.addEventListener("click", () => {
    const mainImg = document.getElementById("mainImg");
    if (mainImg) mainImg.src = thumb.src;
    document.querySelectorAll(".product-thumbs .thumb").forEach((t) => t.classList.remove("active"));
    thumb.classList.add("active");
  });
});

// Размер
document.querySelectorAll(".size-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".size-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

// Кол-во на странице товара
const qtyValue = document.querySelector(".product-qty-row .qty-value");
const qtyPlus = document.querySelector(".product-qty-row .qty-btn.plus");
const qtyMinus = document.querySelector(".product-qty-row .qty-btn.minus");
if (qtyPlus) {
  qtyPlus.addEventListener("click", () => {
    let n = parseInt(qtyValue.textContent, 10) || 1;
    qtyValue.textContent = n + 1;
  });
}
if (qtyMinus) {
  qtyMinus.addEventListener("click", () => {
    let n = parseInt(qtyValue.textContent, 10) || 1;
    if (n > 1) qtyValue.textContent = n - 1;
  });
}

// ADD TO CART
const btnAdd = document.querySelector(".btn-add");
if (btnAdd) {
  btnAdd.addEventListener("click", addToCart);
}

// Табы
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

// Логин-диалог
const dialog = document.querySelector(".auth-dialog");
const openBtn = document.querySelector(".header__login-btn");
const closeBtn = document.querySelector(".auth-dialog__close-btn");
const tabs = document.querySelectorAll(".auth-dialog__tab");
const sections = document.querySelectorAll(".auth-dialog__section");
if (openBtn) openBtn.addEventListener("click", () => dialog && dialog.showModal());
if (closeBtn) closeBtn.addEventListener("click", () => dialog && dialog.close());
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("auth-dialog__tab--active"));
    tab.classList.add("auth-dialog__tab--active");
    sections.forEach((s) => (s.style.display = "none"));
    if (sections[index]) sections[index].style.display = "block";
  });
});

updateBadge();
