# Databeryl Technologies website

A static website (plain HTML, CSS and JavaScript, no build step) ready for GitHub Pages.

## Files

```
index.html        Home page
privacy.html      Privacy Policy
terms.html        Terms of Service
css/style.css     All styles and animations
js/config.js      ⚙️ Google Form + contact settings (edit this)
js/main.js        Animations, industry filter, reviews, multi-step form
assets/logo.png   Logo
assets/favicon.png
.nojekyll         Tells GitHub Pages to serve files as-is
```

## 1. Connect the enquiry form (one time)

1. Open https://forms.gle/RqGFR4N2351PUTU99 in Chrome.
2. Press **F12** → **Console** tab, paste this and press Enter:
   ```js
   FB_PUBLIC_LOAD_DATA_[1][1].map(q => q[1] + ': entry.' + q[4][0][0]).join('\n')
   ```
3. It prints 7 lines like `Industry: entry.123456789`.
4. Open `js/config.js` and replace each `entry.0000000000` with the matching code.

Until this is done, the form shows a friendly error with your phone and email instead of losing the enquiry.

Google Form settings to keep (Settings → Responses):
- Collect email addresses: **Do not collect**
- Limit to 1 response: **Off**

## 2. Publish on GitHub Pages

1. Create a new repository on GitHub (e.g. `databeryl-website`).
2. Click **Add file → Upload files** and drag in **everything in this folder**, including `css`, `js`, `assets` and `.nojekyll`. `index.html` must be at the top level of the repo.
3. Commit.
4. Go to **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main** / **(root)** → Save.
5. After 1–2 minutes the site is live at `https://<your-username>.github.io/databeryl-website/`.

## 3. Connect your Hostinger domain

In **Hostinger → Domains → DNS / Nameservers → DNS records**:

| Type  | Name | Points to |
|-------|------|-----------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| CNAME | www  | `<your-username>.github.io` |

Delete any old A record for `@` (e.g. Hostinger's parking page) first.

Then in GitHub **Settings → Pages → Custom domain**, enter your domain (e.g. `databeryl.com`), save, wait for the DNS check, and tick **Enforce HTTPS**. DNS can take from a few minutes up to 24 hours.

## 4. Test

- Open the site on a phone and a laptop.
- Submit one test enquiry and check it appears in your Google Form's **Responses** tab / linked Sheet.

## Editing content

- **Reviews, industries, form options:** top of `js/main.js` (`REVIEWS`, `INDUSTRIES`, `FORM_INDUSTRIES`).
- **Headline, services, contact details, stats:** `index.html`.
- **Colours:** variables at the top of `css/style.css`.
- The hero stats (100+, 99.9%, 24/7, 6+) are in `index.html` (`data-count`). Keep them accurate.
