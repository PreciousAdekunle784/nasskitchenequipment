/* ==========================================================================
   NASS KITCHEN EQUIPMENT — app.js
   Product engine · cart · wishlist · search · UI chrome
   NOTE: All products, prices, images and specifications below are PLACEHOLDERS
   for wiring/demo only. Replace with the real Instagram/catalog data.
   ========================================================================== */

const BUSINESS = {
  name: "NASS KITCHEN EQUIPMENT",
  short: "NASS",
  // TODO: replace with the real numbers/handles before launch
  whatsapp: "2340000000000",           // full intl format, no + or spaces
  phone: "+234 000 000 0000",
  email: "hello@nasskitchen.ng",
  instagram: "nasskitchenequipment",
  currency: "₦",
};

/* -------------------------------------------------------------------------
   Equipment line-glyphs (stand-in for catalog photos, per category)
   ------------------------------------------------------------------------- */
const GLYPHS = {
  oven: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="12" width="32" height="30" rx="2"/><rect x="12" y="20" width="24" height="18" rx="1"/><line x1="12" y1="26" x2="36" y2="26"/><circle cx="14" cy="16" r="1.3"/><circle cx="19" cy="16" r="1.3"/><line x1="30" y1="16" x2="36" y2="16"/><line x1="24" y1="20" x2="24" y2="38"/></svg>`,
  mixer: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 40h20"/><path d="M12 40V22a4 4 0 0 1 4-4h8"/><rect x="22" y="8" width="16" height="9" rx="2"/><path d="M28 17v6"/><path d="M26 23h4l-1 9h-2z"/><path d="M18 40v-6h14v6"/></svg>`,
  fryer: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="16" width="28" height="24" rx="2"/><path d="M14 20h20v14a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2z"/><path d="M30 16l6-6"/><path d="M18 24h12"/><path d="M20 28h8"/></svg>`,
  fridge: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="6" width="20" height="36" rx="2"/><line x1="14" y1="18" x2="34" y2="18"/><line x1="19" y1="10" x2="19" y2="14"/><line x1="19" y1="22" x2="19" y2="30"/></svg>`,
  table: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="16" width="36" height="4" rx="1"/><line x1="10" y1="20" x2="10" y2="40"/><line x1="38" y1="20" x2="38" y2="40"/><line x1="10" y1="33" x2="38" y2="33"/></svg>`,
  grill: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="14" width="32" height="12" rx="2"/><line x1="14" y1="14" x2="14" y2="26"/><line x1="20" y1="14" x2="20" y2="26"/><line x1="28" y1="14" x2="28" y2="26"/><line x1="34" y1="14" x2="34" y2="26"/><line x1="14" y1="26" x2="12" y2="40"/><line x1="34" y1="26" x2="36" y2="40"/></svg>`,
  sheeter: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="20" r="6"/><path d="M6 26h12"/><path d="M30 26h12"/><path d="M6 26l-2 8h12l1-8"/><path d="M42 26l2 8H32l-1-8"/></svg>`,
  proofer: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="6" width="24" height="36" rx="2"/><line x1="16" y1="14" x2="32" y2="14"/><line x1="16" y1="22" x2="32" y2="22"/><line x1="16" y1="30" x2="32" y2="30"/><line x1="30" y1="9" x2="30" y2="11"/></svg>`,
  slicer: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="22" r="10"/><circle cx="20" cy="22" r="2"/><path d="M30 30l8 8"/><path d="M8 36h20"/></svg>`,
  cooker: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="14" width="32" height="26" rx="2"/><circle cx="17" cy="23" r="3"/><circle cx="31" cy="23" r="3"/><circle cx="17" cy="33" r="3"/><circle cx="31" cy="33" r="3"/></svg>`,
  generic: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="10" width="28" height="28" rx="2"/><path d="M18 18h12v12H18z"/></svg>`,
};
function glyph(key) { return GLYPHS[key] || GLYPHS.generic; }

/* -------------------------------------------------------------------------
   Categories (only ones the placeholder catalog uses — trim to real catalog)
   ------------------------------------------------------------------------- */
const CATEGORIES = [
  { key: "bakery",     name: "Bakery Equipment",      glyph: "oven",    href: "shop.html?cat=bakery" },
  { key: "kitchen",    name: "Commercial Kitchen",    glyph: "cooker",  href: "shop.html?cat=kitchen" },
  { key: "stainless",  name: "Stainless Steel",       glyph: "table",   href: "shop.html?cat=stainless" },
  { key: "processing", name: "Food Processing",       glyph: "slicer",  href: "shop.html?cat=processing" },
  { key: "refrigeration", name: "Refrigeration",      glyph: "fridge",  href: "shop.html?cat=refrigeration" },
  { key: "catering",   name: "Catering & Display",    glyph: "grill",   href: "shop.html?cat=catering" },
];
function catName(key) { const c = CATEGORIES.find(c => c.key === key); return c ? c.name : key; }

/* -------------------------------------------------------------------------
   Placeholder catalog  (replace prices/specs/images with real catalog data)
   price: number = shown as price · null = "Request a Quote"
   avail: "in" | "low" | "out"
   ------------------------------------------------------------------------- */
const PRODUCTS = [
  { id:"p01", slug:"deck-oven-3-deck", name:"Commercial Deck Oven — 3 Deck", cat:"bakery", type:"Bakery Ovens", brand:"—", glyph:"oven",
    price:null, avail:"in", featured:true, badges:["best"],
    short:"3-deck · 9-tray bakery oven",
    specs:{ Capacity:"9 trays (3×3)", Power:"—", Dimensions:"—", Material:"Stainless steel", Weight:"—", Controls:"Independent deck thermostats" },
    features:["Three independently controlled baking decks","Stainless-steel chamber and facade","Steam injection ready","Built for continuous commercial output"] },

  { id:"p02", slug:"spiral-dough-mixer-50l", name:"Spiral Dough Mixer — 50L", cat:"bakery", type:"Dough Mixers", brand:"—", glyph:"mixer",
    price:null, avail:"in", featured:true, badges:["new"],
    short:"50L spiral · heavy dough",
    specs:{ Capacity:"50 L bowl", Power:"—", Dimensions:"—", Material:"Stainless steel bowl", Weight:"—", Speed:"2-speed" },
    features:["Spiral hook for bread and heavy dough","Removable stainless bowl","Two-speed operation","Timer control"] },

  { id:"p03", slug:"planetary-cake-mixer-20l", name:"Planetary Cake Mixer — 20L", cat:"bakery", type:"Cake Mixers", brand:"—", glyph:"mixer",
    price:340000, avail:"in", featured:true, badges:[],
    short:"20L · whisk, beater, hook",
    specs:{ Capacity:"20 L bowl", Power:"—", Dimensions:"—", Material:"Stainless steel", Weight:"—", Attachments:"Whisk · Beater · Hook" },
    features:["Three included attachments","Planetary mixing action","Variable speed","For cakes, cream and light dough"] },

  { id:"p04", slug:"dough-sheeter-520", name:"Reversible Dough Sheeter", cat:"bakery", type:"Dough Sheeters", brand:"—", glyph:"sheeter",
    price:null, avail:"low", featured:false, badges:[],
    short:"Bench · reversible rollers",
    specs:{ "Belt width":"—", Power:"—", Dimensions:"—", Material:"Stainless steel", Weight:"—" },
    features:["Reversible belt operation","Adjustable roller gap","Foldable belts for storage"] },

  { id:"p05", slug:"bread-slicer-31", name:"Commercial Bread Slicer", cat:"bakery", type:"Bread Slicers", brand:"—", glyph:"slicer",
    price:210000, avail:"in", featured:false, badges:[],
    short:"31-blade loaf slicer",
    specs:{ Slices:"—", Power:"—", Dimensions:"—", Material:"Stainless steel", Weight:"—" },
    features:["Uniform loaf slicing","Crumb tray","Safety guard"] },

  { id:"p06", slug:"proofer-16-tray", name:"Dough Proofer — 16 Tray", cat:"bakery", type:"Proofers", brand:"—", glyph:"proofer",
    price:null, avail:"in", featured:false, badges:[],
    short:"16-tray humidity proofer",
    specs:{ Capacity:"16 trays", Power:"—", Dimensions:"—", Material:"Stainless steel", "Humidity":"Adjustable" },
    features:["Temperature and humidity control","Glass door","Castor wheels"] },

  { id:"p07", slug:"gas-cooker-4-burner", name:"4-Burner Gas Range + Oven", cat:"kitchen", type:"Gas Cookers", brand:"—", glyph:"cooker",
    price:null, avail:"in", featured:true, badges:[],
    short:"4 burners · under-oven",
    specs:{ Burners:"4", "Gas type":"—", Dimensions:"—", Material:"Stainless steel", Weight:"—" },
    features:["Heavy cast-iron burners","Under-mounted oven","Stainless work surface"] },

  { id:"p08", slug:"deep-fryer-double", name:"Double-Basket Deep Fryer", cat:"kitchen", type:"Fryers", brand:"—", glyph:"fryer",
    price:180000, avail:"in", featured:true, badges:["best"],
    short:"2× tank · gas",
    specs:{ Capacity:"—", "Gas type":"—", Dimensions:"—", Material:"Stainless steel", Weight:"—" },
    features:["Twin frying tanks","Removable baskets","Drain valve","Temperature control"] },

  { id:"p09", slug:"shawarma-machine-2-burner", name:"Shawarma Grill — 2 Burner", cat:"kitchen", type:"Shawarma Machines", brand:"—", glyph:"grill",
    price:145000, avail:"low", featured:false, badges:["new"],
    short:"Vertical · 2-burner",
    specs:{ Burners:"2", "Gas type":"—", Dimensions:"—", Material:"Stainless steel", Weight:"—" },
    features:["Vertical rotating spit","Adjustable burners","Grease collection tray"] },

  { id:"p10", slug:"gas-griddle-flat", name:"Flat-Top Gas Griddle", cat:"kitchen", type:"Grills", brand:"—", glyph:"grill",
    price:130000, avail:"in", featured:false, badges:[],
    short:"Flat plancha · gas",
    specs:{ "Plate size":"—", "Gas type":"—", Dimensions:"—", Material:"Steel plate", Weight:"—" },
    features:["Thick flat cooking plate","Grease channel and tray","Even heat distribution"] },

  { id:"p11", slug:"work-table-stainless", name:"Stainless Work Table + Shelf", cat:"stainless", type:"Work Tables", brand:"—", glyph:"table",
    price:95000, avail:"in", featured:true, badges:[],
    short:"Prep table · under-shelf",
    specs:{ Length:"—", Material:"304 stainless steel", "Under-shelf":"Yes", Weight:"—" },
    features:["Food-grade stainless surface","Reinforced under-shelf","Adjustable feet"] },

  { id:"p12", slug:"double-bowl-sink", name:"Double-Bowl Wash Sink", cat:"stainless", type:"Sinks", brand:"—", glyph:"table",
    price:110000, avail:"in", featured:false, badges:[],
    short:"2-bowl · with drainer",
    specs:{ Bowls:"2", Material:"Stainless steel", "Drainer":"Yes", Weight:"—" },
    features:["Deep twin bowls","Integrated drainboard","Splash back"] },

  { id:"p13", slug:"meat-grinder-tc22", name:"Commercial Meat Grinder", cat:"processing", type:"Grinders", brand:"—", glyph:"slicer",
    price:165000, avail:"in", featured:false, badges:[],
    short:"Bench grinder · steel head",
    specs:{ "Throughput":"—", Power:"—", Dimensions:"—", Material:"Stainless steel", Weight:"—" },
    features:["Reverse function","Included cutting plates","Stainless mincing head"] },

  { id:"p14", slug:"food-processor-bowl", name:"Bowl-Cut Food Processor", cat:"processing", type:"Processing Machines", brand:"—", glyph:"slicer",
    price:null, avail:"low", featured:false, badges:[],
    short:"High-speed bowl cutter",
    specs:{ Capacity:"—", Power:"—", Dimensions:"—", Material:"Stainless steel", Weight:"—" },
    features:["High-speed cutting bowl","Multiple blade options","Safety-interlocked lid"] },

  { id:"p15", slug:"display-chiller-2door", name:"2-Door Display Chiller", cat:"refrigeration", type:"Display Refrigerators", brand:"—", glyph:"fridge",
    price:null, avail:"in", featured:true, badges:[],
    short:"Upright glass · 2 door",
    specs:{ Capacity:"—", Power:"—", Dimensions:"—", "Temp range":"—", Material:"Stainless / glass" },
    features:["Glass merchandising doors","LED-lit shelves","Digital temperature display"] },

  { id:"p16", slug:"chest-freezer-large", name:"Commercial Chest Freezer", cat:"refrigeration", type:"Freezers", brand:"—", glyph:"fridge",
    price:220000, avail:"in", featured:false, badges:[],
    short:"Large chest · fast freeze",
    specs:{ Capacity:"—", Power:"—", Dimensions:"—", "Temp range":"—", Material:"Steel" },
    features:["Fast-freeze mode","Interior basket","Lock and lid"] },

  { id:"p17", slug:"food-warmer-display", name:"Hot Food Display Warmer", cat:"catering", type:"Food Display Equipment", brand:"—", glyph:"grill",
    price:125000, avail:"in", featured:false, badges:[],
    short:"Heated glass display",
    specs:{ "Pans":"—", Power:"—", Dimensions:"—", Material:"Stainless / glass" },
    features:["Heated display cabinet","Curved glass front","Adjustable thermostat"] },

  { id:"p18", slug:"beverage-dispenser-2", name:"Twin Beverage Dispenser", cat:"catering", type:"Catering Equipment", brand:"—", glyph:"generic",
    price:88000, avail:"low", featured:false, badges:[],
    short:"2× tank juice dispenser",
    specs:{ Tanks:"2", Power:"—", Dimensions:"—", Material:"Stainless / poly" },
    features:["Twin cooled tanks","Circulating spray","Tap dispensing"] },
];

function productBySlug(slug){ return PRODUCTS.find(p => p.slug === slug); }

/* -------------------------------------------------------------------------
   Formatting
   ------------------------------------------------------------------------- */
function money(n){
  if (n == null) return null;
  return BUSINESS.currency + n.toLocaleString("en-NG");
}
function priceHTML(p){
  if (p.price == null) return `<span class="price price--quote">Request a Quote</span>`;
  return `<span class="price">${money(p.price)}<small>Placeholder price</small></span>`;
}
function stockHTML(avail){
  const map = { in:["in","In stock"], low:["low","Low stock"], out:["out","Out of stock"] };
  const [cls,label] = map[avail] || map.in;
  return `<span class="stock stock--${cls}">${label}</span>`;
}

/* -------------------------------------------------------------------------
   Persistent state (cart + wishlist)
   ------------------------------------------------------------------------- */
const store = {
  get(k, fb){ try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
let cart = store.get("nass_cart", []);       // [{slug, qty}]
let wishlist = store.get("nass_wish", []);   // [slug]

function saveCart(){ store.set("nass_cart", cart); syncBadges(); }
function saveWish(){ store.set("nass_wish", wishlist); syncBadges(); }

function cartCount(){ return cart.reduce((s,l)=>s+l.qty,0); }
function cartSubtotal(){
  return cart.reduce((s,l)=>{ const p = productBySlug(l.slug); return s + ((p && p.price ? p.price : 0) * l.qty); },0);
}
function hasQuoteItems(){ return cart.some(l => { const p = productBySlug(l.slug); return p && p.price == null; }); }

function addToCart(slug, qty=1){
  const p = productBySlug(slug); if(!p) return;
  if (p.price == null){ // quote-only items route to the quote page
    window.location.href = `quote.html?product=${encodeURIComponent(p.slug)}`;
    return;
  }
  const line = cart.find(l => l.slug === slug);
  if (line) line.qty += qty; else cart.push({ slug, qty });
  saveCart(); renderCart(); openDrawer();
  toast(`Added — ${p.name}`);
}
function setQty(slug, qty){
  const line = cart.find(l => l.slug === slug); if(!line) return;
  line.qty = Math.max(1, qty);
  saveCart(); renderCart();
}
function removeLine(slug){ cart = cart.filter(l => l.slug !== slug); saveCart(); renderCart(); }

function toggleWish(slug, btn){
  const i = wishlist.indexOf(slug);
  if (i > -1){ wishlist.splice(i,1); toast("Removed from wishlist"); if(window.NASS_DB?.enabled) NASS_DB.removeWish(slug).catch(()=>{}); }
  else { wishlist.push(slug); toast("Saved to wishlist"); if(window.NASS_DB?.enabled) NASS_DB.addWish(slug).catch(()=>{}); }
  saveWish();
  document.querySelectorAll(`[data-wish="${slug}"]`).forEach(b => b.classList.toggle("is-active", wishlist.includes(slug)));
}

function syncBadges(){
  document.querySelectorAll("[data-cart-count]").forEach(el => {
    const c = cartCount(); el.textContent = c; el.dataset.count = c;
  });
  document.querySelectorAll("[data-wish-count]").forEach(el => {
    const c = wishlist.length; el.textContent = c; el.dataset.count = c;
  });
}

/* -------------------------------------------------------------------------
   Product card markup
   ------------------------------------------------------------------------- */
function productCard(p){
  const badges = (p.badges||[]).map(b =>
    b==="new" ? `<span class="badge badge--new">New</span>` :
    b==="best" ? `<span class="badge badge--best">Best seller</span>` : "").join("");
  const chips = Object.entries(p.specs).slice(0,2)
    .filter(([,v]) => v && v !== "—")
    .map(([k,v]) => `<span class="spec-chip">${v}</span>`).join("");
  const wished = wishlist.includes(p.slug) ? " is-active" : "";
  const action = p.price == null
    ? `<a class="btn btn--dark btn--sm" href="quote.html?product=${p.slug}">Request Quote</a>`
    : `<button class="btn btn--sm" onclick="addToCart('${p.slug}')">Add to Cart</button>`;
  return `
  <article class="pcard reveal">
    <a class="pcard__media" href="product.html?p=${p.slug}" aria-label="${p.name}">
      <span class="pcard__glyph">${glyph(p.glyph)}</span>
      <span class="pcard__photo-tag">Photo: catalog</span>
      <span class="pcard__badges">${badges}</span>
      <span class="pcard__quick">Quick view</span>
    </a>
    <button class="pcard__wish${wished}" data-wish="${p.slug}" onclick="toggleWish('${p.slug}', this)" aria-label="Save to wishlist" aria-pressed="${!!wished}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
    </button>
    <div class="pcard__body">
      <span class="pcard__cat">${p.type}</span>
      <h3 class="pcard__name"><a href="product.html?p=${p.slug}">${p.name}</a></h3>
      <div class="pcard__spec">${chips}</div>
      <div class="pcard__foot">
        ${priceHTML(p)}
        ${stockHTML(p.avail)}
      </div>
    </div>
    <div class="pcard__actions">${action}</div>
  </article>`;
}
function renderProducts(list, mountSel){
  const mount = document.querySelector(mountSel); if(!mount) return;
  mount.innerHTML = list.length ? list.map(productCard).join("") : "";
  observeReveal();
}

/* -------------------------------------------------------------------------
   Cart drawer + WhatsApp float + toast — injected once per page
   ------------------------------------------------------------------------- */
function injectChrome(){
  if (document.getElementById("nass-chrome")) return;
  const waMsg = encodeURIComponent(`Hello ${BUSINESS.name}, I'd like some help choosing equipment.`);
  const el = document.createElement("div");
  el.id = "nass-chrome";
  el.innerHTML = `
    <div class="drawer-overlay" data-close-drawer></div>
    <aside class="drawer" role="dialog" aria-label="Your cart" aria-modal="true">
      <div class="drawer__head">
        <h2>Your cart</h2>
        <button class="drawer__close" data-close-drawer aria-label="Close cart">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="drawer__body" id="cart-body"></div>
      <div class="drawer__foot" id="cart-foot"></div>
    </aside>
    <a class="wa-float" href="https://wa.me/${BUSINESS.whatsapp}?text=${waMsg}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <svg class="wa-float__icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.5A10 10 0 1 0 12 2zm5.9 14.2c-.2.6-1.2 1.1-1.7 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.5-.6-2.7-1.2-4.4-3.9-4.5-4.1-.1-.2-1.1-1.4-1.1-2.7s.7-1.9 .9-2.2c.2-.2 .5-.3 .7-.3h.5c.2 0 .4 0 .6 .5 .2 .5 .7 1.7 .8 1.8 .1 .2 .1 .3 0 .5-.3 .6-.7 .8-.9 1-.1 .2-.3 .3-.1 .6 .2 .3 .8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5 .3 .1 .4 .1 .6-.1 .2-.2 .7-.8 .9-1.1 .2-.3 .4-.2 .6-.1 .3 .1 1.5 .7 1.7 .9 .3 .1 .4 .2 .5 .3 .1 .2 .1 .8-.1 1.5z"/></svg>
      <span class="wa-float__label">Chat with us<small>Equipment help</small></span>
    </a>
    <div class="toast-wrap" id="toast-wrap"></div>`;
  document.body.appendChild(el);
  el.querySelectorAll("[data-close-drawer]").forEach(b => b.addEventListener("click", closeDrawer));
  document.addEventListener("keydown", e => { if(e.key === "Escape") closeDrawer(); });
  renderCart();
}
function openDrawer(){ document.querySelector(".drawer-overlay")?.classList.add("is-open"); document.querySelector(".drawer")?.classList.add("is-open"); }
function closeDrawer(){ document.querySelector(".drawer-overlay")?.classList.remove("is-open"); document.querySelector(".drawer")?.classList.remove("is-open"); }

function renderCart(){
  const body = document.getElementById("cart-body");
  const foot = document.getElementById("cart-foot");
  if (!body || !foot) return;
  if (!cart.length){
    body.innerHTML = `<div class="cart-empty">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
      <p>Your cart is empty.</p>
      <a class="btn btn--sm" href="shop.html" style="margin-top:16px">Shop Equipment</a>
    </div>`;
    foot.innerHTML = "";
    return;
  }
  body.innerHTML = cart.map(l => {
    const p = productBySlug(l.slug); if(!p) return "";
    return `<div class="cart-line">
      <div class="cart-line__media">${glyph(p.glyph)}</div>
      <div>
        <div class="cart-line__name">${p.name}</div>
        <div class="cart-line__price">${money(p.price)}</div>
        <div class="cart-line__qty">
          <button onclick="setQty('${p.slug}', ${l.qty-1})" aria-label="Decrease">−</button>
          <span>${l.qty}</span>
          <button onclick="setQty('${p.slug}', ${l.qty+1})" aria-label="Increase">+</button>
        </div>
      </div>
      <button class="cart-line__remove" onclick="removeLine('${p.slug}')">Remove</button>
    </div>`;
  }).join("");
  foot.innerHTML = `
    <div class="drawer__row"><span>Subtotal</span><span>${money(cartSubtotal())}</span></div>
    <div class="drawer__row"><span>Delivery</span><span>Quoted at checkout</span></div>
    <div class="drawer__row drawer__row--total"><span>Total</span><span>${money(cartSubtotal())}</span></div>
    ${hasQuoteItems() ? `<p class="drawer__note">Some items are quote-only and are handled separately.</p>` : ``}
    <a class="btn btn--block" href="checkout.html" style="margin-top:14px">Proceed to Checkout</a>
    <a class="btn btn--ghost btn--block" href="cart.html" style="margin-top:8px">View full cart</a>`;
}

/* Toast */
let toastTimer;
function toast(msg){
  const wrap = document.getElementById("toast-wrap"); if(!wrap) return;
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg><span>${msg}</span>`;
  wrap.appendChild(t);
  requestAnimationFrame(()=> t.classList.add("is-show"));
  setTimeout(()=>{ t.classList.remove("is-show"); setTimeout(()=>t.remove(), 300); }, 2400);
}

/* WhatsApp deep link for a specific product */
function waProduct(name){
  const msg = encodeURIComponent(`Hello ${BUSINESS.name}, I'd like to ask about the "${name}". Is it available and what are the specifications?`);
  return `https://wa.me/${BUSINESS.whatsapp}?text=${msg}`;
}

/* -------------------------------------------------------------------------
   Auth-aware header (account link target + admin link)
   ------------------------------------------------------------------------- */
function updateAccountUI(loggedIn, isAdmin){
  document.querySelectorAll("[data-account]").forEach(a => {
    a.href = loggedIn ? "account.html" : "login.html";
    a.setAttribute("aria-label", loggedIn ? "My account" : "Sign in");
  });
  if (isAdmin){
    document.querySelectorAll(".main-nav").forEach(nav => {
      if (nav.querySelector("[data-admin-link]")) return;
      const a = document.createElement("a");
      a.href = "admin.html"; a.textContent = "Admin"; a.dataset.adminLink = "1";
      a.style.color = "var(--ember)";
      nav.appendChild(a);
    });
  }
}

/* -------------------------------------------------------------------------
   Header interactions (mobile nav, cart open)
   ------------------------------------------------------------------------- */
function initHeader(){
  document.querySelectorAll("[data-open-cart]").forEach(b => b.addEventListener("click", () => { renderCart(); openDrawer(); }));
  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".main-nav");
  if (burger && nav){
    burger.addEventListener("click", () => nav.classList.toggle("is-open-mobile"));
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("is-open-mobile")));
  }
}

/* -------------------------------------------------------------------------
   Scroll reveal
   ------------------------------------------------------------------------- */
let revealObserver;
function observeReveal(){
  if (!("IntersectionObserver" in window)){ document.querySelectorAll(".reveal").forEach(e=>e.classList.add("is-in")); return; }
  revealObserver = revealObserver || new IntersectionObserver((entries)=>{
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add("is-in"); revealObserver.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal:not(.is-in)").forEach(e => revealObserver.observe(e));
}

/* -------------------------------------------------------------------------
   Boot
   ------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", async () => {
  injectChrome();
  initHeader();
  syncBadges();

  // Pull the live catalog from Supabase when it's configured.
  // If it isn't (or the request fails), the built-in placeholder catalog stands in.
  if (window.NASS_DB && NASS_DB.enabled) {
    try { await NASS_DB.hydrateCatalog(); }
    catch (e) { console.warn("Catalog load failed — using built-in catalog.", e); }
    try {
      const user = await NASS_DB.getUser();
      if (user) {
        const wl = await NASS_DB.pullWishlist();     // merge saved wishlist for signed-in users
        if (Array.isArray(wl)) { wishlist = Array.from(new Set([...wishlist, ...wl])); saveWish(); }
        const admin = await NASS_DB.isAdmin();
        updateAccountUI(true, admin);
      } else {
        updateAccountUI(false, false);
      }
    } catch (_) {}
  }

  observeReveal();
  if (typeof pageInit === "function") await pageInit();   // per-page hook
});
