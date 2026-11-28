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
const deliveryFeeEl = document.getElementById("deliveryFee");
const cartCount = document.getElementById("cartCount");
const cartBtn = document.getElementById("cartBtn");
const deliveryNote = document.getElementById("deliveryNote");
const checkoutModal = document.getElementById("checkoutModal");
const checkoutForm = document.getElementById("checkoutForm");
const placeOrderBtn = document.getElementById("placeOrderBtn");
const toast = document.getElementById("toast");

const FREE_DELIVERY = 500;
const DELIVERY_FEE = 30;
const MAX_QTY = 20;
const state = { q: "", cat: "All", sort: "featured" };

const BY_ID = new Map(PRODUCTS.map(p => [p.id, p]));

function loadCart() {
  try {
    const data = JSON.parse(localStorage.getItem("freshmart-cart"));
    if (!data || typeof data !== "object") return {};
    // keep only products that still exist, with a sane quantity
    return Object.fromEntries(Object.entries(data)
      .filter(([id, qty]) => BY_ID.has(id) && Number.isInteger(qty) && qty > 0));
  } catch {
    return {};
  }
}
let cart = loadCart();

// escape user-facing strings before injecting them into innerHTML
const esc = s => String(s).replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const fmt = n => n.toLocaleString("en-EG") + " EGP";
const cartList = () => Object.entries(cart)
  .map(([id, qty]) => ({ ...BY_ID.get(id), qty }))
  .filter(p => p.name);
const cartSum = () => cartList().reduce((s, p) => s + p.price * p.qty, 0);
const deliveryFor = sum => (sum === 0 || sum >= FREE_DELIVERY) ? 0 : DELIVERY_FEE;

function saveCart() {
  try {
    localStorage.setItem("freshmart-cart", JSON.stringify(cart));
  } catch { /* storage full or blocked */ }
  const n = cartList().reduce((s, p) => s + p.qty, 0);
  cartCount.textContent = n;
  cartCount.hidden = n === 0;
  cartBtn.setAttribute("aria-label", n ? `Open cart, ${n} items` : "Open cart");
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
    if (state.q && !p.name.toLowerCase().includes(state.q) && !p.cat.toLowerCase().includes(state.q)) return false;
    return true;
  });
  if (state.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
  if (state.sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name, "en"));
  return list;
}

let firstRender = true;
function render() {
  const list = filtered();
  // animate cards only on the first paint; re-renders stay put (no flicker)
  const anim = firstRender ? "reveal" : "reveal visible";
  grid.innerHTML = list.map(p => {
    const inCart = cart[p.id] ? " in" : "";
    const label = cart[p.id] ? "In cart ✓" : "Add";
    return `<div class="card ${anim}" data-id="${p.id}">
      ${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ""}
      <div class="pic"><img src="img/${p.id}.jpg" alt="${esc(p.name)}" width="360" height="360" loading="lazy"></div>
      <h3>${esc(p.name)}</h3>
      <p class="unit">${esc(p.unit)}</p>
      <div class="row">
        <span class="price">${fmt(p.price)}</span>
        <button class="add-btn${inCart}" data-add="${p.id}" aria-label="Add ${esc(p.name)} to cart">${label}</button>
      </div>
    </div>`;
  }).join("");
  emptyState.hidden = list.length > 0;
  resultCount.textContent = list.length + " products";
  observeReveals();
  firstRender = false;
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
    cartItems.innerHTML = '<p class="cart-empty">Your cart is empty.<br>Add something fresh</p>';
  } else {
    cartItems.innerHTML = list.map(p => `
      <div class="cart-line">
        <div class="pic"><img src="img/${p.id}.jpg" alt="" width="52" height="52" loading="lazy"></div>
        <div>
          <h4>${esc(p.name)}</h4>
          <p class="line-price">${fmt(p.price)} · ${esc(p.unit)}</p>
        </div>
        <div class="qty">
          <button data-dec="${p.id}" aria-label="One less ${esc(p.name)}">−</button>
          <span>${p.qty}</span>
          <button data-inc="${p.id}" aria-label="One more ${esc(p.name)}">+</button>
        </div>
      </div>`).join("");
  }
  const sum = cartSum();
  const fee = deliveryFor(sum);
  cartTotal.textContent = fmt(sum);
  deliveryFeeEl.textContent = fee === 0 ? (sum > 0 ? "Free" : "—") : fmt(fee);
  deliveryNote.textContent = sum >= FREE_DELIVERY
    ? "You unlocked free delivery"
    : sum > 0 ? "Add " + fmt(FREE_DELIVERY - sum) + " more for free delivery" : "";
  document.getElementById("checkoutBtn").disabled = !list.length;
}
let lastFocus = null;
function openDrawer() {
  lastFocus = document.activeElement;
  renderCart();
  drawer.classList.add("open");
  drawer.inert = false;
  overlay.hidden = false;
  document.body.classList.add("locked");
  document.getElementById("closeDrawer").focus();
}
function closeDrawer() {
  drawer.classList.remove("open");
  drawer.inert = true;
  overlay.hidden = true;
  document.body.classList.remove("locked");
  if (lastFocus) lastFocus.focus();
}

function addToCart(id) {
  const q = (cart[id] || 0) + 1;
  if (q > MAX_QTY) { showToast("Max " + MAX_QTY + " per item"); return; }
  cart[id] = q;
  saveCart(); render();
  if (drawer.classList.contains("open")) renderCart();
  const p = BY_ID.get(id);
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
let searchT;
searchInput.addEventListener("input", () => {
  clearTimeout(searchT);
  searchT = setTimeout(() => { state.q = searchInput.value.trim().toLowerCase(); render(); }, 150);
});
document.getElementById("searchForm").addEventListener("submit", e => e.preventDefault());
cartBtn.addEventListener("click", openDrawer);
document.getElementById("closeDrawer").addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);
cartItems.addEventListener("click", e => {
  const inc = e.target.closest("[data-inc]");
  const dec = e.target.closest("[data-dec]");
  let changed = false;
  if (inc) {
    const id = inc.dataset.inc;
    const q = (cart[id] || 0) + 1;
    if (q > MAX_QTY) { showToast("Max " + MAX_QTY + " per item"); }
    else { cart[id] = q; changed = true; }
  }
  if (dec) {
    const id = dec.dataset.dec;
    if (cart[id]) {
      cart[id]--;
      if (cart[id] <= 0) delete cart[id];
      changed = true;
    }
  }
  if (changed) { saveCart(); renderCart(); render(); }
});
function openModal() {
  const sum = cartSum();
  const fee = deliveryFor(sum);
  document.getElementById("ckSubtotal").textContent = fmt(sum);
  document.getElementById("ckDelivery").textContent = fee === 0 ? "Free" : fmt(fee);
  document.getElementById("ckTotal").textContent = fmt(sum + fee);
  closeDrawer();
  checkoutModal.hidden = false;
  document.body.classList.add("locked");
  document.getElementById("ckName").focus();
}
function closeModal() {
  checkoutModal.hidden = true;
  if (!drawer.classList.contains("open")) document.body.classList.remove("locked");
  cartBtn.focus();
}
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cartList().length) return;
  openModal();
});
checkoutModal.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeModal(); });
checkoutForm.addEventListener("submit", e => {
  e.preventDefault();
  placeOrderBtn.disabled = true;
  const name = document.getElementById("ckName").value.trim();
  cart = {};
  saveCart(); render(); renderCart();
  closeModal();
  e.target.reset();
  placeOrderBtn.disabled = false;
  showToast("Order placed! Thanks " + name + ", delivery is on the way");
});
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (!checkoutModal.hidden) closeModal();
  else if (drawer.classList.contains("open")) closeDrawer();
});

/* ---------- reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
}), { threshold: 0.08 });
function observeReveals() { document.querySelectorAll(".reveal:not(.visible)").forEach(el => io.observe(el)); }

/* ---------- init ---------- */
renderCats();
document.getElementById("prodCount").textContent = PRODUCTS.length;
saveCart();
render();
