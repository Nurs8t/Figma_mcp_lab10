/* Brew — final version (v3). Plain JavaScript, no build step.
   Data is stored in localStorage so the cart works across pages. */
(function () {
  "use strict";

  /* ---------- Icons (paths exported from the Figma Icon/* components) ---------- */
  const ICONS = {
    home: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    menu: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    cart: '<path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
    profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    chevron: '<path d="M9 5l7 7-7 7"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    coffee: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 3v3M12 3v3"/>',
    cold: '<path d="M7 4h10l-1.5 16h-7L7 4z"/><path d="M7.5 9h9"/><path d="M14 2l-2 7"/>',
    cake: '<path d="M4 20h16"/><path d="M5 20v-6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6"/><path d="M5 16c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0"/><path d="M12 12V8"/><path d="M12 5v.01"/>'
  };
  const icon = (name, cls = "") => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

  /* ---------- Data ---------- */
  const CATEGORIES = ["All", "Coffee", "Cold drinks", "Desserts"];
  const PRODUCTS = [
    { id: "cappuccino", name: "Cappuccino", short: "With oat milk", cat: "Coffee", icon: "coffee", price: 1450, rating: 4.8, reviews: 230, popular: true,
      desc: "Espresso with steamed oat milk and a thick layer of foam. Soft, creamy and not too sweet." },
    { id: "latte", name: "Latte", short: "Classic, smooth", cat: "Coffee", icon: "coffee", price: 1600, rating: 4.7, reviews: 189, popular: true,
      desc: "A double shot of espresso with plenty of steamed milk and a thin layer of foam." },
    { id: "espresso", name: "Espresso", short: "Double shot", cat: "Coffee", icon: "coffee", price: 1100, rating: 4.9, reviews: 145, popular: true,
      desc: "A strong double shot of our house blend with notes of dark chocolate and roasted nuts." },
    { id: "flat-white", name: "Flat white", short: "Double ristretto, silky milk", cat: "Coffee", icon: "coffee", price: 1500, rating: 4.8, reviews: 98,
      desc: "Two short ristretto shots with velvety micro-foam. Stronger and smaller than a latte." },
    { id: "cold-brew", name: "Cold brew", short: "Brewed 12 hours", cat: "Cold drinks", icon: "cold", price: 1900, rating: 4.6, reviews: 120, popular: true,
      desc: "Coffee steeped in cold water for 12 hours. Smooth, low in acidity, served over ice." },
    { id: "iced-latte", name: "Iced latte", short: "Espresso, milk and ice", cat: "Cold drinks", icon: "cold", price: 1700, rating: 4.5, reviews: 76,
      desc: "Espresso poured over cold milk and ice. Refreshing and easy to drink." },
    { id: "cheesecake", name: "Cheesecake", short: "Basque style", cat: "Desserts", icon: "cake", price: 1300, rating: 4.9, reviews: 64, noSize: true,
      desc: "Creamy Basque cheesecake with a caramelised top. Baked every morning." },
    { id: "croissant", name: "Croissant", short: "Butter, baked today", cat: "Desserts", icon: "cake", price: 900, rating: 4.7, reviews: 88, noSize: true,
      desc: "Flaky butter croissant, baked fresh in our kitchen every day." }
  ];
  const SIZES = [
    { id: "S", label: "Small", extra: -100 },
    { id: "M", label: "Medium", extra: 0 },
    { id: "L", label: "Large", extra: 200 }
  ];
  const DELIVERY = 500;
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const priceOf = (p, size) => p.price + (p.noSize ? 0 : (SIZES.find((s) => s.id === size) || SIZES[1]).extra);
  const money = (n) => n.toLocaleString("ru-RU").replace(/ /g, " ") + " ₸";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- Storage ---------- */
  const store = {
    get(key, fallback) { try { const v = localStorage.getItem("brew." + key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
    set(key, value) { try { localStorage.setItem("brew." + key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ } }
  };
  if (!store.get("seeded", false)) {
    // Same items as the Cart screen in Figma.
    store.set("cart", [{ id: "latte", size: "M", qty: 1 }, { id: "cappuccino", size: "M", qty: 2 }, { id: "cold-brew", size: "M", qty: 1 }]);
    store.set("orders", []);
    store.set("fav", ["cappuccino"]);
    store.set("seeded", true);
  }
  const cart = {
    items() { return store.get("cart", []).filter((i) => byId(i.id)); },
    save(items) { store.set("cart", items); updateBadge(); },
    add(id, size, qty = 1) {
      const items = cart.items();
      const s = byId(id).noSize ? "-" : (size || "M");
      const found = items.find((i) => i.id === id && i.size === s);
      if (found) found.qty += qty; else items.push({ id, size: s, qty });
      cart.save(items);
    },
    change(index, delta) {
      const items = cart.items();
      items[index].qty += delta;
      if (items[index].qty <= 0) items.splice(index, 1);
      cart.save(items);
    },
    count() { return cart.items().reduce((n, i) => n + i.qty, 0); },
    subtotal() { return cart.items().reduce((n, i) => n + priceOf(byId(i.id), i.size) * i.qty, 0); }
  };

  /* ---------- Shared UI ---------- */
  function renderTabBar() {
    const nav = document.getElementById("tabbar");
    if (!nav) return;
    const active = nav.dataset.active;
    const tabs = [["home", "Home", "index.html"], ["menu", "Menu", "menu.html"], ["cart", "Cart", "cart.html"], ["profile", "Profile", "profile.html"]];
    nav.className = "TabBar";
    nav.setAttribute("aria-label", "Main navigation");
    nav.innerHTML = tabs.map(([key, label, href]) =>
      `<a class="TabItem" href="${href}" ${key === active ? 'aria-current="page"' : ""}>${icon(key)}<span>${label}</span>${key === "cart" ? '<span class="badge" id="cart-badge" hidden></span>' : ""}</a>`
    ).join("");
    updateBadge();
  }
  function updateBadge() {
    const b = document.getElementById("cart-badge");
    if (!b) return;
    const n = cart.count();
    b.textContent = n;
    b.hidden = n === 0;
  }
  let toastTimer;
  function toast(html) {
    let t = document.getElementById("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.innerHTML = html;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
  }
  const addedToast = (p) => toast(`<span>${esc(p.name)} added to cart</span><a href="cart.html">View cart</a>`);

  function chipsHTML(selected) {
    return CATEGORIES.map((c) => `<button class="Chip" type="button" data-cat="${c}" aria-pressed="${c === selected}">${c}</button>`).join("");
  }
  function bindChips(container, onChange) {
    container.addEventListener("click", (e) => {
      const chip = e.target.closest(".Chip");
      if (!chip) return;
      container.querySelectorAll(".Chip").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      onChange(chip.dataset.cat);
    });
  }
  const matches = (p, cat, q) => (cat === "All" || p.cat === cat) && (!q || (p.name + " " + p.short).toLowerCase().includes(q.toLowerCase()));

  function bindAddButtons(root) {
    root.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add]");
      if (!btn) return;
      e.preventDefault();
      const p = byId(btn.dataset.add);
      cart.add(p.id, "M");
      addedToast(p);
    });
  }

  /* ---------- Pages ---------- */
  const pages = {
    home() {
      const grid = document.getElementById("grid");
      const chips = document.getElementById("chips");
      const search = document.getElementById("search");
      const title = document.getElementById("grid-title");
      const empty = document.getElementById("empty");
      let cat = "All";
      chips.innerHTML = chipsHTML(cat);
      const hour = new Date().getHours();
      document.getElementById("greeting").textContent = (hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening") + ", Aruzhan";
      function render() {
        const q = search.value.trim();
        const list = PRODUCTS.filter((p) => (cat === "All" && !q ? p.popular : matches(p, cat, q)));
        title.textContent = cat === "All" && !q ? "Popular" : q ? `Results for “${q}”` : cat;
        grid.innerHTML = list.map((p) => `
          <article class="ProductCard">
            <div class="thumb thumb--card">${icon(p.icon)}</div>
            <a class="card-link t-body-medium" href="product.html?id=${p.id}">${esc(p.name)}</a>
            <p class="t-caption muted">${esc(p.short)}</p>
            <div class="row-between"><p class="t-price">${money(p.price)}</p>
              <button class="IconButton" type="button" data-add="${p.id}" aria-label="Add ${esc(p.name)} to cart">${icon("plus", "icon-18")}</button></div>
          </article>`).join("");
        empty.hidden = list.length > 0;
      }
      bindChips(chips, (c) => { cat = c; render(); });
      search.addEventListener("input", render);
      bindAddButtons(grid);
      render();
    },

    menu() {
      const wrap = document.getElementById("sections");
      const chips = document.getElementById("chips");
      const search = document.getElementById("search");
      const empty = document.getElementById("empty");
      let cat = new URLSearchParams(location.search).get("cat") || "All";
      if (!CATEGORIES.includes(cat)) cat = "All";
      chips.innerHTML = chipsHTML(cat);
      function render() {
        const q = search.value.trim();
        const groups = CATEGORIES.slice(1).map((c) => [c, PRODUCTS.filter((p) => p.cat === c && matches(p, cat, q))]).filter(([, l]) => l.length);
        wrap.innerHTML = groups.map(([c, list]) => `
          <section class="stack-md" aria-label="${c}">
            <h2 class="t-h2">${c}</h2>
            ${list.map((p) => `
              <article class="MenuItem">
                <div class="thumb thumb--md">${icon(p.icon)}</div>
                <div class="info">
                  <a class="card-link t-body-medium" href="product.html?id=${p.id}">${esc(p.name)}</a>
                  <p class="t-caption muted">${esc(p.short)}</p>
                  <p class="t-price">${money(p.price)}</p>
                </div>
                <button class="IconButton" type="button" data-add="${p.id}" aria-label="Add ${esc(p.name)} to cart">${icon("plus", "icon-18")}</button>
              </article>`).join("")}
          </section>`).join("");
        empty.hidden = groups.length > 0;
      }
      bindChips(chips, (c) => { cat = c; render(); });
      search.addEventListener("input", render);
      bindAddButtons(wrap);
      render();
    },

    product() {
      const p = byId(new URLSearchParams(location.search).get("id")) || PRODUCTS[0];
      let size = "M";
      document.title = p.name + " – Brew";
      document.getElementById("hero").innerHTML = icon(p.icon);
      document.getElementById("name").textContent = p.name;
      document.getElementById("rating").textContent = `★ ${p.rating} · ${p.reviews} reviews`;
      document.getElementById("desc").textContent = p.desc;
      const sizeBox = document.getElementById("size-box");
      const sizes = document.getElementById("sizes");
      const price = document.getElementById("price");
      const showPrice = () => { price.textContent = money(priceOf(p, size)); };
      if (p.noSize) sizeBox.hidden = true;
      else {
        sizes.innerHTML = SIZES.map((s) => `<button class="Chip" type="button" data-size="${s.id}" aria-pressed="${s.id === size}">${s.label}</button>`).join("");
        sizes.addEventListener("click", (e) => {
          const c = e.target.closest(".Chip"); if (!c) return;
          size = c.dataset.size;
          sizes.querySelectorAll(".Chip").forEach((x) => x.setAttribute("aria-pressed", String(x === c)));
          showPrice();
        });
      }
      showPrice();
      const fav = document.getElementById("fav");
      const favs = () => store.get("fav", []);
      const paintFav = () => fav.setAttribute("aria-pressed", String(favs().includes(p.id)));
      fav.addEventListener("click", () => {
        const f = favs();
        const on = f.includes(p.id);
        store.set("fav", on ? f.filter((x) => x !== p.id) : f.concat(p.id));
        paintFav();
        toast(on ? "Removed from favorites" : "Saved to favorites");
      });
      paintFav();
      document.getElementById("back").addEventListener("click", () => {
        if (history.length > 1 && document.referrer) history.back(); else location.href = "index.html";
      });
      document.getElementById("add").addEventListener("click", () => { cart.add(p.id, size); addedToast(p); });
    },

    cart() {
      const list = document.getElementById("cart-list");
      const filled = document.getElementById("cart-filled");
      const empty = document.getElementById("cart-empty");
      const count = document.getElementById("count");
      const sheet = document.getElementById("sheet");
      function render() {
        const items = cart.items();
        const n = cart.count();
        count.textContent = n === 1 ? "1 item" : `${n} items`;
        filled.hidden = items.length === 0;
        empty.hidden = items.length > 0;
        list.innerHTML = items.map((i, idx) => {
          const p = byId(i.id);
          const sizeLabel = i.size === "-" ? "One size" : "Size " + i.size;
          return `
          <article class="CartItem">
            <div class="thumb thumb--sm">${icon(p.icon)}</div>
            <div class="info">
              <a class="t-body-medium" href="product.html?id=${p.id}">${esc(p.name)}</a>
              <p class="t-caption muted">${sizeLabel}</p>
              <p class="t-price">${money(priceOf(p, i.size))}</p>
            </div>
            <div class="Stepper" role="group" aria-label="Quantity of ${esc(p.name)}">
              <button type="button" data-step="-1" data-i="${idx}" aria-label="Decrease">−</button>
              <output>${i.qty}</output>
              <button type="button" data-step="1" data-i="${idx}" aria-label="Increase">+</button>
            </div>
          </article>`;
        }).join("");
        const sub = cart.subtotal();
        const del = items.length ? DELIVERY : 0;
        document.getElementById("subtotal").textContent = money(sub);
        document.getElementById("delivery").textContent = money(del);
        document.getElementById("total").textContent = money(sub + del);
        document.getElementById("checkout").textContent = `Checkout · ${money(sub + del)}`;
      }
      list.addEventListener("click", (e) => {
        const b = e.target.closest("[data-step]"); if (!b) return;
        cart.change(Number(b.dataset.i), Number(b.dataset.step));
        render();
      });
      document.getElementById("checkout").addEventListener("click", () => {
        const items = cart.items();
        if (!items.length) return;
        const total = cart.subtotal() + DELIVERY;
        const orders = store.get("orders", []);
        const no = 1000 + orders.length + 1;
        orders.unshift({ no, date: new Date().toLocaleDateString("en-GB"), total, items: items.map((i) => ({ name: byId(i.id).name, qty: i.qty })) });
        store.set("orders", orders);
        cart.save([]);
        document.getElementById("order-no").textContent = "#" + no;
        sheet.hidden = false;
        render();
      });
      document.getElementById("sheet-close").addEventListener("click", () => { sheet.hidden = true; });
      render();
    },

    profile() {
      const orders = store.get("orders", []);
      const favs = store.get("fav", []).map(byId).filter(Boolean);
      const spent = orders.reduce((n, o) => n + o.total, 0);
      document.getElementById("stat-orders").textContent = orders.length;
      document.getElementById("stat-bonus").textContent = Math.round(spent * 0.05);
      document.getElementById("stat-fav").textContent = favs.length;
      document.getElementById("panel-orders").innerHTML = orders.length
        ? orders.map((o) => `<div class="order-line"><span class="t-caption">${o.date} · Order #${o.no}<br><span class="muted">${o.items.map((i) => i.qty + "× " + esc(i.name)).join(", ")}</span></span><span class="t-body-medium">${money(o.total)}</span></div>`).join("")
        : '<p class="t-caption muted">No orders yet. Place one from the cart.</p>';
      document.getElementById("panel-fav").innerHTML = favs.length
        ? favs.map((p) => `<div class="order-line"><a class="t-body" href="product.html?id=${p.id}">${esc(p.name)}</a><span class="t-caption muted">${money(p.price)}</span></div>`).join("")
        : '<p class="t-caption muted">Tap ♡ on a product to save it here.</p>';
      document.querySelectorAll(".ListRow").forEach((row) => {
        row.insertAdjacentHTML("beforeend", icon("chevron", "icon-20"));
        row.addEventListener("click", () => {
          const panel = row.getAttribute("aria-controls");
          if (panel) {
            const el = document.getElementById(panel);
            const open = row.getAttribute("aria-expanded") === "true";
            row.setAttribute("aria-expanded", String(!open));
            el.hidden = open;
          } else {
            toast(row.textContent.trim() + " – coming soon (demo)");
          }
        });
      });
      document.getElementById("logout").addEventListener("click", () => toast("Signed out (demo)"));
      document.getElementById("reset").addEventListener("click", () => {
        ["cart", "orders", "fav", "seeded"].forEach((k) => { try { localStorage.removeItem("brew." + k); } catch (e) {} });
        location.reload();
      });
    }
  };

  /* ---------- Boot ---------- */
  document.querySelectorAll("[data-icon]").forEach((el) => { el.innerHTML = icon(el.dataset.icon, el.dataset.iconClass || ""); });
  renderTabBar();
  const page = document.body.dataset.page;
  if (pages[page]) pages[page]();
})();
