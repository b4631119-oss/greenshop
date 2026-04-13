

const dialog = document.querySelector(".auth-dialog");
const openBtn = document.querySelector(".header__login-btn");
const closeBtn = document.querySelector(".auth-dialog__close-btn");

const tabs = document.querySelectorAll(".auth-dialog__tab");
const sections = document.querySelectorAll(".auth-dialog__section");

if (openBtn) openBtn.addEventListener("click", () => dialog.showModal());
if (closeBtn) closeBtn.addEventListener("click", () => dialog.close());

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("auth-dialog__tab--active"));
    sections.forEach(s => (s.style.display = "none"));

    tab.classList.add("auth-dialog__tab--active");
    sections[index].style.display = "block";
  });
});
document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});


let allProducts = [];

const grid = document.getElementById("productsGrid");

/* загрузка категорий */
fetch("https://6982417fc9a606f5d44988c8.mockapi.io/categories")
  .then(res => res.json())
  .then(categories => renderCategories(categories))
  .catch(() => console.log("Ошибка категорий"));

function renderCategories(categories) {
  const list = document.getElementById("categoriesList");
  if (!list) return;

  list.innerHTML = "";

  categories.forEach(cat => {
    const li = document.createElement("li");
    li.textContent = cat.name;
    li.addEventListener("click", () => filterByCategory(cat.name));
    list.appendChild(li);
  });
}

/* загрузка продуктов */
fetch("https://6982417fc9a606f5d44988c8.mockapi.io/products?limit=1000")
  .then(res => res.json())
  .then(products => {
    allProducts = products;
    renderProducts(allProducts);
  })
  .catch(() => console.log("Ошибка продуктов"));

function renderProducts(products) {
  if (!grid) return;

  grid.innerHTML = "";

  products.forEach(prod => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${prod.image}" class="card__img" alt="${prod.title}">
      <div class="card__actions">
        <button class="icon-btn add-cart">
          <img src="./assets/svg/shopping 1.svg">
        </button>
        <button class="icon-btn add-fav">
          <img src="./assets/svg/heart 1.svg">
        </button>
        <button class="icon-btn view">
          <img src="./assets/svg/sourche.svg">
        </button>
      </div>
      <h3 class="card__title">${prod.title}</h3>
      <p class="card__price">${prod.price} ₴</p>
    `;

    grid.appendChild(card);

    card.querySelector(".add-cart").addEventListener("click", () => {
      addToCart(prod);
      alert(`${prod.title} добавлен в корзину`);
    });

    card.querySelector(".add-fav").addEventListener("click", () => {
      alert(`${prod.title} добавлен в избранное`);
    });

    card.querySelector(".view").addEventListener("click", () => {
      alert(`Подробнее о ${prod.title}`);
    });
  });
}


function filterByCategory(name) {
  const filtered = allProducts.filter(p => p.category === name);
  renderProducts(filtered);
}

/* поиск */
const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();
    renderProducts(
      allProducts.filter(p => p.title.toLowerCase().includes(value))
    );
  });
}

/* сортировка */
const sortSelect = document.getElementById("sortSelect");
if (sortSelect) {
  sortSelect.addEventListener("change", () => {
    const sorted = [...allProducts];

    if (sortSelect.value === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    }
    if (sortSelect.value === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    }

    renderProducts(sorted);
  });
}


const rangeMin = document.getElementById("rangeMin");
const rangeMax = document.getElementById("rangeMax");
const minLabel = document.getElementById("priceMinLabel");
const maxLabel = document.getElementById("priceMaxLabel");
const filterBtn = document.getElementById("filterBtn");

if (rangeMin && rangeMax) {
  rangeMin.oninput = () => {
    if (+rangeMin.value > +rangeMax.value) rangeMin.value = rangeMax.value;
    minLabel.textContent = rangeMin.value + " ₴";
  };

  rangeMax.oninput = () => {
    if (+rangeMax.value < +rangeMin.value) rangeMax.value = rangeMin.value;
    maxLabel.textContent = rangeMax.value + " ₴";
  };
}

if (filterBtn) {
  filterBtn.addEventListener("click", () => {
    renderProducts(
      allProducts.filter(
        p => p.price >= rangeMin.value && p.price <= rangeMax.value
      )
    );
  });
}



function addToCart(product) {
  const raw = localStorage.getItem("cart");
  const cart = raw ? JSON.parse(raw) : [];

  const found = cart.find(i => i.id === product.id);

  if (found) {
    found.qty += 1;
  } else {
    cart.push({ id: product.id, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  if (!badge) return;

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const total = cart.reduce((sum, i) => sum + i.qty, 0);

  badge.textContent = total;
}

updateCartBadge();
