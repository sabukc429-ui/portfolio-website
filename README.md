# Sabu Khadka — Personal Portfolio

A hand-built personal portfolio for **Sabu Khadka**, Computer Engineering student.
Plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no backend.

- **GitHub:** [github.com/sabukc429-ui](https://github.com/sabukc429-ui)
- **Repository:** [github.com/sabukc429-ui/portfolio-website](https://github.com/sabukc429-ui/portfolio-website)
- **Email:** [sabukc429@gmail.com](mailto:sabukc429@gmail.com)
- **Hosting:** Netlify (not deployed yet)
- **Domain in the SEO tags:** `https://sabukhadka.com.np` — update the HTML, `robots.txt` and `sitemap.xml` if you use a different domain or the Netlify URL.

---

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, focus areas, about preview, learning snapshot, contact CTA |
| `about.html` | The longer story, photograph section, values, learning path, goals, CV download |
| `projects.html` | Skills inventory + project gallery with filters and a repository link |
| `contact.html` | Contact details, CV download + validated Netlify form |
| `thank-you.html` | Submission confirmation page (linked from the form action) |
| `404.html` | Netlify custom not-found page |

The CV is available at `assets/cv/sabu-khadka-cv.pdf` and is linked from the home hero,
the about page, the contact page and every full footer.

---

## Preview locally

From this folder, run:

```powershell
python -m http.server 8080
```

Then open <http://localhost:8080>.

> The contact form only sends on Netlify. Locally, validation works, but a valid submission is not delivered.

---

## 1. Update the CV

Replace this file, keeping the same name:

```
assets/cv/sabu-khadka-cv.pdf
```

The download buttons use the `download` attribute and the label "CV (PDF)", so no HTML
changes are needed. If your new CV is more than one page, update the line
`One page, PDF.` in `contact.html`.

> Review the CV text before publishing. The supplied PDF contains a few things worth
> checking: "enginnering" is misspelled, the education dates (2014–2016 and 2019–2023)
> need confirming, and its LinkedIn link contains a space
> (`linkedin.com/in/sabu khadka`), which makes it invalid.

---

## 2. Add or replace your photograph

The site currently uses your supplied photo, cropped and optimised into:

```
assets/images/profile.jpg          — 4:5 portrait, 800 × 1000
assets/images/profile-600.jpg      — smaller responsive version, 600 × 750
assets/images/profile-detail.jpg   — square detail shot, 720 × 720
assets/images/og-image.jpg         — 1200 × 630 social sharing card
```

To use a different photo:

1. Prepare a portrait roughly in a **4:5 ratio** (e.g. 1000 × 1250 px) and save it as `assets/images/profile.jpg`.
2. Prepare a **square** crop (e.g. 900 × 900 px) and save it as `assets/images/profile-detail.jpg`.
3. Optionally update `og-image.jpg` (1200 × 630 px) for link previews.
4. Keep `profile-600.jpg` as a smaller version for phones, or remove the `srcset` in
   `index.html` / `about.html` if you only want one image.

The original `pic.jpeg` and the helper script `assets/images/make-assets.ps1` are
intentionally **not** part of the deployed site and are git-ignored.

---

## 3. Email and social links

All links are controlled from one place — the top of `assets/js/site.js`:

```js
const SITE = {
  email: "sabukc429@gmail.com",
  socials: {
    github: "https://github.com/sabukc429-ui",
    linkedin: "https://www.linkedin.com/in/your-username",
    instagram: "https://www.instagram.com/your-username",
  },
};
```

GitHub and email are already set to the real values. **LinkedIn and Instagram are still
placeholders** — replace them with your real profile URLs. Every `data-social` link and
email button updates automatically.

For visitors with JavaScript disabled (and for search engines that read raw HTML), also
replace the visible placeholders in the six HTML files:

- Search for `your-username` and replace the remaining `href` values (LinkedIn and Instagram only).
- Search for `sabukc429@gmail.com` if you change your email later.

---

## 4. Add your real projects

Open `projects.html`. Each placeholder project is clearly marked:

- `Project slot — Web`
- `Project slot — Programming`
- `Project slot — Practice`

For each card, replace:

- The title (`<h3>`)
- The description paragraph
- The technology tags
- The "Replace with your project details…" line with:

```html
<a href="https://github.com/sabukc429-ui/YOUR-REPO" target="_blank" rel="noopener noreferrer">
  View repository <span aria-hidden="true">↗</span>
</a>
```

The first card, **This portfolio**, is real. It is marked **Built** rather than **Live**
until it is deployed, and it now links to
`https://github.com/sabukc429-ui/portfolio-website`.

> The repository is currently **private**, so that link will return a 404 for visitors.
> Make the repository public before sharing the site, or replace the link with a
> "Repository coming soon" line.

Also update the filter counts in the `.filters` buttons if the number of projects changes.
The placeholder cover artwork is pure CSS — no fake screenshots were used.

---

## 5. Netlify contact form

The form in `contact.html` is already Netlify-compatible:

```html
<form name="contact" method="POST" action="/thank-you.html"
      data-netlify="true" netlify-honeypot="bot-field">
  <input type="hidden" name="form-name" value="contact">
  ...
</form>
```

After the first deploy:

1. Open your Netlify site dashboard → **Forms**.
2. Confirm the `contact` form was detected.
3. Go to **Forms → Form notifications** and add an email notification so submissions reach `sabukc429@gmail.com`.
4. Keep the spam honeypot field (`bot-field`) exactly as it is.

No backend, PHP, database or paid form service is required.
Successful submissions are redirected to `thank-you.html`.
Client-side validation is accessible, with inline messages and focus management.

---

## 6. Push to GitHub and deploy to Netlify

The remote is already configured as:

```
https://github.com/sabukc429-ui/portfolio-website.git
```

If you ever need to set it up again from this folder:

```powershell
cd "C:\Users\LENOVO\OneDrive\Desktop\SABU"
git init
git add .
git commit -m "Build Sabu Khadka portfolio"
git branch -M main
git remote add origin https://github.com/sabukc429-ui/portfolio-website.git
git push -u origin main
```

The first push opens a browser window for GitHub sign-in. After that, updates are:

```powershell
cd "C:\Users\LENOVO\OneDrive\Desktop\SABU"
git add .
git commit -m "Update portfolio"
git push origin main
```

### Connect Netlify

1. Log in to Netlify → **Add new site → Import an existing project**.
2. Choose GitHub, authorise Netlify, and select `portfolio-website` (private repositories are supported).
3. Build command: **leave empty**.
4. Publish directory: **`.`** (the repository root).
5. Deploy. `netlify.toml` is already configured with the same publish directory and cache/security headers.
6. Add your domain under **Domain management**, then enable HTTPS (Netlify does this automatically).
7. After the domain or Netlify URL is known, update the canonical/Open Graph URLs, `robots.txt` and `sitemap.xml`.

Every push to `main` redeploys the site.

---

## What is committed

Only the files needed to run the site are tracked:

```
index.html  about.html  projects.html  contact.html  thank-you.html  404.html
favicon.ico  favicon.svg  favicon-32.png  apple-touch-icon.png  icon-512.png
site.webmanifest  robots.txt  sitemap.xml  netlify.toml  README.md
assets/css/  assets/js/  assets/images/  assets/cv/
```

Excluded locally (see `.gitignore`): `pic.jpeg`, `assets/images/make-assets.ps1`,
editor folders, logs and OS metadata.

---

## Before you launch — quick checklist

- [ ] Review and update the CV PDF (typos, dates, LinkedIn link).
- [ ] Replace the LinkedIn and Instagram placeholder URLs.
- [ ] Make the GitHub repository public, or change the repository link on the portfolio card.
- [ ] Replace or keep the placeholder project slots honestly.
- [ ] Update the domain in canonicals, `robots.txt` and `sitemap.xml` once Netlify gives you one.
- [ ] Deploy, test the form once, and switch on Netlify form email notifications.
- [ ] Test the CV download, mobile menu, page links and project filters on a real phone.

---

## Structure

```
.
├── index.html
├── about.html
├── projects.html
├── contact.html
├── thank-you.html
├── 404.html
├── favicon.ico
├── favicon.svg
├── favicon-32.png
├── apple-touch-icon.png
├── icon-512.png
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── netlify.toml
├── assets/
│   ├── css/
│   │   ├── fonts.css
│   │   ├── style.css
│   │   └── fonts/
│   ├── js/
│   │   └── site.js
│   ├── images/
│   │   ├── profile.jpg
│   │   ├── profile-600.jpg
│   │   ├── profile-detail.jpg
│   │   └── og-image.jpg
│   └── cv/
│       └── sabu-khadka-cv.pdf
└── README.md
```

Built with semantic HTML, responsive CSS, accessible interactions and respect for
`prefers-reduced-motion`. No frameworks, no tracking scripts, no invented credentials.
