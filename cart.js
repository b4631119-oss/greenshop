const dialog = document.querySelector(".auth-dialog");
const openBtn = document.querySelector(".header__login-btn");
const closeBtn = document.querySelector(".auth-dialog__close-btn");

const tabs = document.querySelectorAll(".auth-dialog__tab");
const sections = document.querySelectorAll(".auth-dialog__section");

if (openBtn) openBtn.addEventListener("click", () => dialog.showModal());
if (closeBtn) closeBtn.addEventListener("click", () => dialog.close());

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("auth-dialog__tab--active"));
    sections.forEach((s) => (s.style.display = "none"));

    tab.classList.add("auth-dialog__tab--active");
    sections[index].style.display = "block";
  });
});

const CART_KEY = "cart";
const SHIPPING_PRICE = 16;

const getCart = () => JSON.parse(localStorage.getItem(CART_KEY)) || [];

const setCart = (cart) => localStorage.setItem(CART_KEY, JSON.stringify(cart));

const formatPrice = (num) => {
  if (typeof num !== "number" || isNaN(num)) {
    return "$0.00";
  }
  return "$" + num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const rows = () => document.querySelectorAll(".cart-row");

function calcSubtotal() {
  let sum = 0;
  rows().forEach((row) => {
    const price = +row.dataset.price;
    const qty = +row.querySelector(".qty-value").textContent;
    sum += price * qty;
  });
  return sum;
}

function updateTotals() {
  const subtotal = calcSubtotal();
  const discount = +(document.getElementById("discount")?.dataset.value || 0);
  const total = subtotal - discount + SHIPPING_PRICE;

  document.getElementById("subtotal").textContent = formatPrice(subtotal);
  document.getElementById("total").textContent = formatPrice(total);

  document.getElementById("cartBadge").textContent = [...rows()].reduce(
    (sum, r) => sum + +r.querySelector(".qty-value").textContent,
    0
  );
}

function createRow(item) {
  const row = document.createElement("div");
  row.className = "cart-row";
  row.dataset.price = item.price;
  row.dataset.sku = item.sku;

  row.innerHTML = `
    <div class="cart-row-product">
      <img src="${item.image}">
      <div>
        <p class="cart-row-name">${item.title}</p>
        <small class="cart-row-sku">SKU: ${item.sku}</small>
      </div>
    </div>
    <span class="cart-row-price">${formatPrice(item.price)}</span>
    <div class="cart-row-qty">
      <button class="qty-btn minus">−</button>
      <span class="qty-value">${item.qty}</span>
      <button class="qty-btn plus">+</button>
    </div>
    <span class="cart-row-total">${formatPrice(item.price * item.qty)}</span>
    <button class="cart-row-delete">🗑</button>
  `;

  const qtyEl = row.querySelector(".qty-value");
  const totalEl = row.querySelector(".cart-row-total");

  const refresh = () => {
    totalEl.textContent = formatPrice(item.price * item.qty);
    qtyEl.textContent = item.qty;
    updateTotals();
  };

  row.querySelector(".plus").onclick = () => {
    item.qty++;
    setCart(getCart().map((i) => (i.sku === item.sku ? item : i)));
    refresh();
  };

  row.querySelector(".minus").onclick = () => {
    if (item.qty > 1) {
      item.qty--;
      setCart(getCart().map((i) => (i.sku === item.sku ? item : i)));
      refresh();
    }
  };

  row.querySelector(".cart-row-delete").onclick = () => {
    setCart(getCart().filter((i) => i.sku !== item.sku));
    row.remove();
    updateTotals();
  };

  return row;
}

function renderCart() {
  const table = document.querySelector(".cart-table");
  table.innerHTML = "";
  getCart().forEach((item) => table.appendChild(createRow(item)));
  updateTotals();
}

renderCart();
