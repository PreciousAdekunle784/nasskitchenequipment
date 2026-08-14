/* =============================================================================
   NASS KITCHEN EQUIPMENT — Supabase integration layer
   Loaded on every page AFTER the supabase-js CDN and BEFORE app.js.

   1) Create a project at https://supabase.com
   2) Run supabase-schema.sql in the SQL editor
   3) Project Settings → API → paste your Project URL + anon public key below
   Until you do, the site runs on its built-in placeholder catalog (fallback),
   and account/checkout/admin features show a "connect Supabase" notice.
   ============================================================================= */

const SUPABASE_URL      = "https://nfdjqwnzbxajyjpohdro.supabase.co";        // e.g. https://abcdxyz.supabase.co
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5mZGpxd256YnhhanlqcG9oZHJvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY2NTcwNDMsImV4cCI6MjEwMjIzMzA0M30.O89sGPk9Mvd0PmbqySmQZvlWqph2vEHKKcpOe9upopg";   // the long public anon key

const NASS_DB = (function () {
  const configured =
    SUPABASE_URL && SUPABASE_ANON_KEY &&
    !SUPABASE_URL.startsWith("YOUR_") && !SUPABASE_ANON_KEY.startsWith("YOUR_");

  let sb = null;
  if (configured && window.supabase && window.supabase.createClient) {
    sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }

  // Map a DB product row → the shape the front-end engine already expects
  function mapProduct(r) {
    return {
      id: r.id, slug: r.slug, name: r.name, cat: r.category_key,
      type: r.type, brand: r.brand || "—", glyph: r.glyph || "generic",
      price: r.price == null ? null : Number(r.price),
      avail: r.availability || "in",
      featured: !!r.featured,
      badges: r.badges || [],
      short: r.short || "",
      specs: r.specs || {},
      features: r.features || [],
      image: r.image_url || null,
    };
  }

  const api = {
    enabled: !!sb,
    client: sb,

    /* ---- Catalog: replace the fallback arrays in place ---- */
    async hydrateCatalog() {
      if (!sb) return false;
      const [{ data: cats }, { data: prods }] = await Promise.all([
        sb.from("categories").select("*").order("sort"),
        sb.from("products").select("*").eq("active", true).order("sort"),
      ]);
      if (cats && typeof CATEGORIES !== "undefined") {
        CATEGORIES.length = 0;
        cats.forEach(c => CATEGORIES.push({
          key: c.key, name: c.name, glyph: c.glyph || "generic",
          href: `shop.html?cat=${c.key}`,
        }));
      }
      if (prods && typeof PRODUCTS !== "undefined") {
        PRODUCTS.length = 0;
        prods.forEach(p => PRODUCTS.push(mapProduct(p)));
      }
      return true;
    },

    /* ---- Auth ---- */
    async signUp({ email, password, full_name, phone, business_name }) {
      if (!sb) throw new Error("Supabase not configured");
      return sb.auth.signUp({
        email, password,
        options: { data: { full_name, phone, business_name } },
      });
    },
    async signIn({ email, password }) {
      if (!sb) throw new Error("Supabase not configured");
      return sb.auth.signInWithPassword({ email, password });
    },
    async signOut() { if (sb) await sb.auth.signOut(); },
    async resetPassword(email) {
      if (!sb) throw new Error("Supabase not configured");
      return sb.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + "/account.html",
      });
    },
    async getUser() {
      if (!sb) return null;
      const { data } = await sb.auth.getUser();
      return data ? data.user : null;
    },
    onAuth(cb) { if (sb) sb.auth.onAuthStateChange((_e, session) => cb(session ? session.user : null)); },

    /* ---- Profile ---- */
    async getProfile() {
      if (!sb) return null;
      const u = await this.getUser(); if (!u) return null;
      const { data } = await sb.from("profiles").select("*").eq("id", u.id).single();
      return data;
    },
    async updateProfile(patch) {
      if (!sb) throw new Error("Supabase not configured");
      const u = await this.getUser(); if (!u) throw new Error("Not signed in");
      return sb.from("profiles").update(patch).eq("id", u.id);
    },

    /* ---- Quote requests ---- */
    async createQuote(payload) {
      if (!sb) throw new Error("Supabase not configured");
      const u = await this.getUser();
      return sb.from("quote_requests").insert({ ...payload, user_id: u ? u.id : null });
    },
    async myQuotes() {
      if (!sb) return [];
      const { data } = await sb.from("quote_requests").select("*").order("created_at", { ascending: false });
      return data || [];
    },

    /* ---- Orders (via price-safe RPC) ---- */
    async placeOrder(items, customer) {
      if (!sb) throw new Error("Supabase not configured");
      const { data, error } = await sb.rpc("place_order", { p_items: items, p_customer: customer });
      if (error) throw error;
      return Array.isArray(data) ? data[0] : data;   // { order_id, order_ref, subtotal }
    },
    async myOrders() {
      if (!sb) return [];
      const { data } = await sb
        .from("orders")
        .select("*, order_items(*)")
        .order("created_at", { ascending: false });
      return data || [];
    },

    /* ---- Wishlist sync (logged-in users) ---- */
    async pullWishlist() {
      if (!sb) return null;
      const u = await this.getUser(); if (!u) return null;
      const { data } = await sb.from("wishlists").select("product_slug");
      return (data || []).map(r => r.product_slug);
    },
    async addWish(slug) {
      if (!sb) return;
      const u = await this.getUser(); if (!u) return;
      await sb.from("wishlists").upsert({ user_id: u.id, product_slug: slug });
    },
    async removeWish(slug) {
      if (!sb) return;
      const u = await this.getUser(); if (!u) return;
      await sb.from("wishlists").delete().eq("product_slug", slug);
    },

    /* ---- Site settings (editable hero, etc.) ---- */
    async getSetting(key) {
      if (!sb) return null;
      const { data } = await sb.from("site_settings").select("value").eq("key", key).single();
      return data ? data.value : null;
    },
    async setSetting(key, value) {
      if (!sb) throw new Error("Supabase not configured");
      return sb.from("site_settings").upsert({ key, value, updated_at: new Date().toISOString() });
    },
    async uploadSiteImage(file) {
      if (!sb) throw new Error("Supabase not configured");
      const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
      const path = `hero/${Date.now()}.${ext}`;
      const { error } = await sb.storage.from("site-images").upload(path, file, { upsert: true, cacheControl: "3600" });
      if (error) throw error;
      const { data } = sb.storage.from("site-images").getPublicUrl(path);
      return data.publicUrl;
    },

    /* ---- Admin ---- */
    async isAdmin() {
      const p = await this.getProfile();
      return !!(p && p.is_admin);
    },
    async adminQuotes() {
      if (!sb) return [];
      const { data } = await sb.from("quote_requests").select("*").order("created_at", { ascending: false });
      return data || [];
    },
    async adminOrders() {
      if (!sb) return [];
      const { data } = await sb.from("orders").select("*, order_items(*)").order("created_at", { ascending: false });
      return data || [];
    },
    async setQuoteStatus(id, status) {
      if (!sb) return; return sb.from("quote_requests").update({ status }).eq("id", id);
    },
    async setOrderStatus(id, status) {
      if (!sb) return; return sb.from("orders").update({ status }).eq("id", id);
    },
  };

  return api;
})();

window.NASS_DB = NASS_DB;
