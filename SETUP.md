# NASS Kitchen Equipment — Supabase setup

The site works out of the box on a built-in placeholder catalog. To turn on the
backend (accounts, saved orders, quote requests, admin dashboard, live catalog),
connect a Supabase project — about 10 minutes.

## 1. Create the project
1. Go to https://supabase.com → **New project**. Pick a name and a strong database password.
2. Wait for it to finish provisioning.

## 2. Create the database
1. In the project, open **SQL Editor → New query**.
2. Paste the entire contents of `supabase-schema.sql` and click **Run**.
   This creates every table, security policy, the order function, and seeds the
   6 categories + 18 placeholder products. It's safe to re-run.

## 3. Connect the front-end
1. In Supabase go to **Project Settings → API**.
2. Copy the **Project URL** and the **anon public** key.
3. Open `supabase.js` and paste them into the two lines at the top:
   ```js
   const SUPABASE_URL      = "https://YOURPROJECT.supabase.co";
   const SUPABASE_ANON_KEY = "eyJhbGciOiJI...";   // the long anon public key
   ```
That's it — reload the site. The catalog now loads from the database, and
login / register / account / checkout / admin all go live.

> The anon key is meant to be public and safe in the browser. All protection is
> enforced by Row-Level Security in the database, not by hiding the key.

## 4. Turn on auth
- **Authentication → Providers → Email** is enabled by default.
- For a smooth demo you can turn **off** "Confirm email" so new sign-ups can log
  in immediately without checking their inbox.

## 5. Make yourself an admin
1. Register an account on the site (`register.html`).
2. In **SQL Editor**, run (use your email):
   ```sql
   update public.profiles set is_admin = true
   where id = (select id from auth.users where email = 'you@example.com');
   ```
3. Reload `admin.html` — you'll see quote requests and orders, with status controls.

## 6. Load the real catalog
Two options:
- **Quick:** edit rows directly in **Table Editor → products** (set real `name`,
  `price`, `specs`, `availability`, and `image_url`). Set `price` to empty for
  quote-only items.
- **Bulk:** replace the seed `insert` block in `supabase-schema.sql` with the real
  products and re-run, or import a CSV via the Table Editor.

For photos: **Storage → New bucket** named `product-images` (public), upload
images, then paste each public URL into the product's `image_url`.

## What's live vs. what needs more
| Feature | Status |
|---|---|
| Catalog from DB (categories, products) | ✅ Live |
| Register / login / password reset | ✅ Live (Supabase Auth) |
| Customer account (profile, orders, quotes, wishlist) | ✅ Live |
| Request-a-Quote saved to DB | ✅ Live |
| Checkout → order recorded (status *pending*) | ✅ Live |
| Admin dashboard (quotes + orders, status updates) | ✅ Live |
| Online card capture (Paystack / Flutterwave) | ⏳ Needs your payment keys + a Supabase Edge Function webhook to verify payments. The current checkout records the order and hands off to WhatsApp to arrange payment. |

## Files
- `supabase-schema.sql` — the whole backend (run once).
- `supabase.js` — connection + all data access. **Your keys go here.**
- `app.js` — front-end engine; loads the catalog from Supabase with a built-in fallback.
- everything else — the pages.

## How the security works (quick notes)
- **Prices can't be forged.** Orders are placed through the `place_order` database
  function, which recomputes every line total from the `products` table server-side.
- **Row-Level Security** means customers only ever read their own orders, quotes and
  wishlist; only accounts flagged `is_admin` can read everyone's.
- **The catalog** is world-readable (that's the storefront); only admins can change it.
