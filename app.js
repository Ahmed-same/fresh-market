// FreshMart — product grid, filters, cart with localStorage, demo checkout.
"use strict";

const grid = document.getElementById("grid");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");
const catChips = document.getElementById("catChips");
const sortSelect = document.getElementById("sortSelect");
const searchInput = document.getElementById("searchInput");
const drawer = document.getElementById("drawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const deliveryNote = document.getElementById("deliveryNote");
const checkoutModal = document.getElementById("checkoutModal");
const toast = document.getElementById("toast");

const FREE_DELIVERY = 500;
const state = { q: "", cat: "All", sort: "featured" };
let cart = JSON.parse(localStorage.getItem("freshmart-cart") || "{}");

const TW = "https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/72x72/";
const tw = e => TW + [...e].map(c => c.codePointAt(0).toString(16)).join("-") + ".png";
const twImg = (e, size) => `<img src="${tw(e)}" alt="" width="${size}" height="${size}" loading="lazy">`;
const fmt = n => n.toLocaleString("en-EG") + " EGP";
const cartList = () => Object.entries(cart)
  .map(([id, qty]) => ({ ...PRODUCTS.find(p => p.id === id), qty }))
  .filter(p => p.name);
const cartSum = () => cartList().reduce((s, p) => s + p.price * p.qty, 0);

function saveCart() {
  localStorage.setItem("freshmart-cart", JSON.stringify(cart));
  const n = cartList().reduce((s, p) => s + p.qty, 0);
  cartCount.textContent = n;
  cartCount.hidden = n === 0;
}
function showToast(msg) {
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(showToast.t);
  showToast.t = setTimeout(() => (toast.hidden = true), 2400);
}

function filtered() {
  let list = PRODUCTS.filter(p => {
    if (state.cat !== "All" && p.cat !== state.cat) return false;
    if (state.q && !p.name.toLowerCase().includes(state.q)) return false;
    return true;
  });
  if (state.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
  if (state.sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function render() {
  const list = filtered();
  grid.innerHTML = list.map(p => {
    const inCart = cart[p.id] ? " in" : "";
    const label = cart[p.id] ? "In cart ✓" : "Add";
    return `<div class="card reveal" data-id="${p.id}">
      ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
      <div class="pic">${twImg(p.emoji, 44)}</div>
      <h3>${p.name}</h3>
      <p class="unit">${p.unit}</p>
      <div class="row">
        <span class="price">${fmt(p.price)}</span>
        <button class="add-btn${inCart}" data-add="${p.id}">${label}</button>
      </div>
    </div>`;
  }).join("");
  emptyState.hidden = list.length > 0;
  resultCount.textContent = list.length + " products";
  observeReveals();
}

function renderCats() {
  const cats = ["All", ...CATEGORIES];
  catChips.innerHTML = cats.map(c =>
    `<button class="chip${c === state.cat ? " active" : ""}" data-cat="${c}">${c}</button>`).join("");
}

/* ---------- cart drawer ---------- */
function renderCart() {
  const list = cartList();
  if (!list.length) {
    cartItems.innerHTML = '<p class="cart-empty">Your cart is empty.<br>Add something fresh ' + twImg("🥬", 20) + '</p>';
  } else {
    cartItems.innerHTML = list.map(p => `
      <div class="cart-line">
        <div class="pic">${twImg(p.emoji, 30)}</div>
        <div>
          <h4>${p.name}</h4>
          <p class="line-price">${fmt(p.price)} · ${p.unit}</p>
        </div>
        <div class="qty">
          <button data-dec="${p.id}" aria-label="One less">−</button>
          <span>${p.qty}</span>
          <button data-inc="${p.id}" aria-label="One more">+</button>
        </div>
      </div>`).join("");
  }
  const sum = cartSum();
  cartTotal.textContent = fmt(sum);
  deliveryNote.textContent = sum >= FREE_DELIVERY
    ? "You unlocked free delivery " + twImg("🎉", 16)
    : sum > 0 ? "Add " + fmt(FREE_DELIVERY - sum) + " more for free delivery" : "";
  document.getElementById("checkoutBtn").disabled = !list.length;
}
function openDrawer() { renderCart(); drawer.classList.add("open"); overlay.hidden = false; }
function closeDrawer() { drawer.classList.remove("open"); overlay.hidden = true; }

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart(); render();
  const p = PRODUCTS.find(x => x.id === id);
  showToast(p.name + " added to cart");
}

/* ---------- events ---------- */
grid.addEventListener("click", e => {
  const b = e.target.closest("[data-add]");
  if (b) addToCart(b.dataset.add);
});
catChips.addEventListener("click", e => {
  const b = e.target.closest("[data-cat]"); if (!b) return;
  state.cat = b.dataset.cat;
  renderCats(); render();
});
sortSelect.addEventListener("change", () => { state.sort = sortSelect.value; render(); });
searchInput.addEventListener("input", () => { state.q = searchInput.value.trim().toLowerCase(); render(); });
document.getElementById("searchForm").addEventListener("submit", e => e.preventDefault());
document.getElementById("cartBtn").addEventListener("click", openDrawer);
document.getElementById("closeDrawer").addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);
cartItems.addEventListener("click", e => {
  const inc = e.target.closest("[data-inc]");
  const dec = e.target.closest("[data-dec]");
  if (inc) { cart[inc.dataset.inc]++; }
  if (dec) {
    const id = dec.dataset.dec;
    cart[id]--;
    if (cart[id] <= 0) delete cart[id];
  }
  if (inc || dec) { saveCart(); renderCart(); render(); }
});
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cartList().length) return;
  document.getElementById("ckTotal").textContent = fmt(cartSum());
  closeDrawer();
  checkoutModal.hidden = false;
});
checkoutModal.addEventListener("click", e => { if (e.target.closest("[data-close]")) checkoutModal.hidden = true; });
document.getElementById("checkoutForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("ckName").value.trim();
  cart = {};
  saveCart(); render(); renderCart();
  checkoutModal.hidden = true;
  e.target.reset();
  showToast("Order placed! Thanks " + name + ", delivery is on the way " + twImg("🚚", 16));
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeDrawer(); checkoutModal.hidden = true; }
});

/* ---------- reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
}), { threshold: 0.08 });
function observeReveals() { document.querySelectorAll(".reveal:not(.visible)").forEach(el => io.observe(el)); }

/* ---------- init ---------- */
renderCats();
saveCart();
render();
