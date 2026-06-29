# Deploying Clean Havens to a permanent URL

This guide takes you from the temporary preview link to a real, always-on
public website you can share with anyone. The whole thing takes about
10–15 minutes and uses free tiers.

You'll use two free services:

1. **Neon** – a hosted PostgreSQL database (free tier)
2. **Vercel** – hosting for the Next.js app (free hobby tier, made by the
   creators of Next.js)

---

## Step 1 — Create a free database (Neon)

1. Go to <https://neon.tech> and sign up (GitHub login is fastest).
2. Click **Create Project**. Give it a name like `clean-havens`.
3. After it's created, find the **Connection string** on the dashboard.
   It looks like:
   ```
   postgresql://USER:PASSWORD@ep-xxxx.region.aws.neon.tech/neondb?sslmode=require
   ```
4. **Copy this string** — you'll need it twice below.

---

## Step 2 — Push the database schema and seed data

You do this once, from your own computer, pointing at the new Neon database.

1. Download/clone this project to your computer.
2. In the project folder, create a file named `.env` containing your Neon
   string (use `.env.example` as a template):
   ```
   DATABASE_URL=postgresql://USER:PASSWORD@ep-xxxx.region.aws.neon.tech/neondb?sslmode=require
   ```
3. Install dependencies and create the tables:
   ```bash
   npm install
   npx drizzle-kit push
   ```
   This creates the `products`, `reviews`, and `orders` tables in Neon.

> You'll seed the demo products in Step 4 (one click after the site is live).

---

## Step 3 — Deploy the app (Vercel)

1. Push this project to a GitHub repository (or use the Vercel CLI).
2. Go to <https://vercel.com>, sign up, and click **Add New → Project**.
3. Import your GitHub repo.
4. Before clicking Deploy, open **Environment Variables** and add:

   | Name           | Value                                             |
   | -------------- | ------------------------------------------------- |
   | `DATABASE_URL` | *your full Neon connection string from Step 1*    |

5. Click **Deploy**. Vercel builds the app and gives you a permanent URL like
   `https://clean-havens.vercel.app`.

> Prefer the command line? Run `npm i -g vercel`, then `vercel` in the project
> folder and follow the prompts. Add the env var with
> `vercel env add DATABASE_URL`.

---

## Step 4 — Load the demo products (one time)

Your database is empty until you seed it. After the site is live, just visit
this URL once in your browser (replace with your real domain):

```
https://YOUR-DOMAIN.vercel.app/api/seed
```

You should see:

```json
{ "ok": true, "seeded": true, "products": 12, "reviews": 20 }
```

That's it — refresh the home page and the full shop is open for business. 🎉
The seed endpoint is safe to re-run; it won't duplicate data.

---

## Sharing your site

Send your friend the Vercel URL (e.g. `https://clean-havens.vercel.app`).
Unlike the preview link, this one stays online permanently and won't expire.

## Optional: a custom domain

In Vercel, open your project → **Settings → Domains** and add a domain you own
(e.g. `cleanhavens.com`). Vercel walks you through the DNS records.

---

## Troubleshooting

- **Build fails on Vercel** → confirm the `DATABASE_URL` env var is set in the
  Vercel project settings (Step 3.4).
- **Pages load but no products show** → you haven't run the seed yet (Step 4).
- **Database connection errors** → make sure your Neon string ends with
  `?sslmode=require`.
