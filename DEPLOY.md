# Deploying to GitHub Pages

GitHub Pages is **free** — no paid plan needed. This project is already set up to deploy automatically.

## One-time setup (5 minutes)

### 1. Create the repo on GitHub
- Go to github.com → New repository
- Name it anything (e.g. `sanwal-portfolio`) — **the workflow auto-detects this name**, no code edits needed
- Keep it **Public** (required for GitHub Pages on a free account) or **Private** if you're on GitHub Pro — either works for Pages, but Public is simplest on Free
- Don't initialize with a README (you already have one) — just create the empty repo

### 2. Push this project to it
From inside this project folder:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

### 3. Turn on GitHub Pages (Actions mode)
- In your repo on GitHub: **Settings → Pages**
- Under "Build and deployment" → **Source**, select **GitHub Actions** (not "Deploy from a branch")
- That's it — no further config needed here

### 4. Watch it deploy
- Go to the **Actions** tab in your repo — you'll see "Deploy to GitHub Pages" running
- Takes about 1–2 minutes the first time
- Once it's green, go back to **Settings → Pages** — your live URL will be shown at the top, typically:
  ```
  https://<your-username>.github.io/<your-repo-name>/
  ```

## After setup — every future update is automatic
Any time you `git push` to `main`, the site rebuilds and redeploys by itself. No manual steps.

## What's protected / why this is safe to make public
- **No secrets or API keys exist in this codebase** — there's nothing sensitive to leak.
- `.gitignore` excludes `node_modules`, `dist`, and any `.env` files so they never get committed, even by accident.
- The GitHub Actions workflow uses **least-privilege permissions** (`contents: read`, `pages: write`, `id-token: write` only) — it cannot modify your repo, branches, or other settings, only publish the built site.
- Sanwal's email, phone, and photo are intentionally public on the site itself (that's the point of a portfolio) — nothing here is private data being accidentally exposed.
- If you ever add a contact form, analytics key, or any backend service later: put real keys in a `.env` file (already gitignored) and never hardcode them directly into a committed `.jsx` file.

## Custom domain (optional, later)
If Sanwal buys a domain (e.g. `sanwalmir.dev`):
1. Add a `CNAME` file to the `public/` folder containing just the domain name
2. Point the domain's DNS to GitHub Pages (GitHub's docs walk through the exact A/CNAME records)
3. Settings → Pages → enter the custom domain → enable "Enforce HTTPS"
