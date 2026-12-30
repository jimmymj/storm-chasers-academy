# Storm Chasers Academy — Free HTTPS Hosting & PWA Deployment Guide

**Storm Chasers Academy** is built with **zero build steps** (pure HTML5, CSS3, ES6 modules, SVG/PNG icons, `manifest.webmanifest`, and `sw.js`) and uses **relative paths (`./`)** throughout so it deploys immediately to any HTTPS static host—whether at a root domain (`https://stormchasers.pages.dev/`) or a subpath (`https://username.github.io/storm-chasers/`).

> **Why HTTPS matters:** Browsers require HTTPS (or `http://localhost`) to register Service Workers (`sw.js`) and enable offline mode + "Install App" prompts. All three free hosting options below provide automatic HTTPS!

---

## Option A — Cloudflare Pages (Recommended: Fastest Global CDN & Custom Domains)

This project already includes the [`_headers`](./_headers) file configured for Cloudflare Pages (`sw.js` set to `no-cache` so updates roll out cleanly, plus fast caching for static assets).

### Method 1: Instant Drag-and-Drop (Direct Upload — No Git Needed)
1. Go to [dash.cloudflare.com](https://dash.cloudflare.com/) and sign in (free account).
2. In the left sidebar, click **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
3. Give your project a name (for example, `storm-chasers-academy`) and click **Create project**.
4. Drag and drop this entire `Storm Chasers` folder into the upload box.
5. Click **Deploy site**. In ~15 seconds, your live HTTPS URL (e.g. `https://storm-chasers-academy.pages.dev`) is ready!

### Method 2: GitHub Auto-Deploy (Recommended for Easy Updates)
1. Push this folder to a GitHub repository.
2. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select your repository.
4. Set **Framework preset:** `None`, **Build command:** *(leave empty)*, **Build output directory:** `/` (or `.`).
5. Click **Save and Deploy**. Every future push to `main` automatically deploys over HTTPS!

---

## Option B — GitHub Pages (100% Free & Permanent)

Because every path in `index.html`, `manifest.webmanifest`, `sw.js`, and `app.js` uses relative `./` URLs, Storm Chasers Academy works out of the box on GitHub Pages subpath URLs!

1. Create a new public repository on [github.com/new](https://github.com/new) named `storm-chasers-academy`.
2. Open PowerShell or Terminal inside this `Storm Chasers` folder and push the files:
   ```powershell
   git init
   git add .
   git commit -m "Deploy Storm Chasers Academy PWA"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/storm-chasers-academy.git
   git push -u origin main
   ```
3. On GitHub, open your repository → **Settings** → **Pages** (left sidebar).
4. Under **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` and folder `/ (root)` → click **Save**.
5. Wait ~1–2 minutes and open `https://<YOUR_USERNAME>.github.io/storm-chasers-academy/`.
6. Verify relative paths resolved cleanly: open Chrome DevTools → **Network** tab and confirm `manifest.webmanifest`, `sw.js`, `styles.css`, `app.js`, and `icons/icon-192.png` all return HTTP `200`.

---

## Option C — Netlify Drop (30-Second Instant Live URL)

This project already includes [`netlify.toml`](./netlify.toml) with clean Service Worker `no-cache` and security headers.

1. Open [app.netlify.com/drop](https://app.netlify.com/drop) in your browser.
2. Drag and drop this entire `Storm Chasers` folder onto the drop zone.
3. Wait ~10–30 seconds—Netlify immediately generates a live HTTPS URL (e.g. `https://bright-cyclone-12345.netlify.app`).
4. *(Optional)* Sign into a free Netlify account to claim the site permanently and rename the subdomain under **Site configuration → Change site name**.

---

## Post-Deploy PWA Verification Checklist

Run these quick checks on your live HTTPS URL (or `http://localhost` during local testing) in Google Chrome or Microsoft Edge:

1. **Manifest Check:**
   - Press `F12` (DevTools) → **Application** tab → **Manifest** (left panel).
   - Confirm Name (`Storm Chasers Academy — NCSO Division A`), `start_url`, `display: standalone`, and all icons (`192×192`, `512×512`, `maskable`, `svg`) appear with **zero errors or warnings**.
2. **Service Worker Check:**
   - In DevTools → **Application** → **Service Workers**.
   - Confirm `sw.js` shows status **activated and is running**.
   - Check **Cache Storage** → confirm `storm-chasers-v1` contains all core HTML, CSS, JS, and icon files.
3. **100% Offline Test (Tournament Bus & School Gym Simulation):**
   - In DevTools → **Application** → **Service Workers** (or **Network** tab), check the **Offline** checkbox.
   - Reload the page (`Ctrl+R`).
   - Confirm the entire app loads instantly, the header pill updates to **Offline Mode Active**, and you can open Storm Lab, run the 50-Minute Station Simulator, play Watch vs. Warning, and view diagrams with **zero failed requests**.
4. **Installability Check:**
   - On desktop Chrome/Edge or Android Chrome, verify the **📲 Install App** button appears in the header (or the install icon in the browser address bar) and installs as a standalone app window.
   - On iPhone/iPad Safari, tap **Share → Add to Home Screen**.
5. **Lighthouse PWA & Accessibility Audit:**
   - In DevTools → **Lighthouse** tab → select **Progressive Web App** (or Best Practices + Accessibility + Performance) → click **Analyze page load**.
   - Confirm installability, Service Worker registration, HTTPS, viewport meta tag, and theme colors all pass!

### How to Publish Future Curriculum Updates
Whenever you edit a study card or station question:
1. Open `sw.js` and bump `const CACHE_NAME = 'storm-chasers-v1';` to `'storm-chasers-v2'` (and so on).
2. Re-deploy the folder.
3. Returning students automatically see the **"⚡ New storm data available — Tap to refresh!"** banner!
