# ALT Design Office Website

Static multilingual website (JP / TH / EN) for **ALT Design Office**.

## Run Locally

Requires Node.js (no extra dependencies needed):

```bash
node server.js
```

Then open http://localhost:3000 in your browser.

## Project Structure

- `index.html` — Landing page
- `pages/` — Subpages (`about.html`, `works.html`, `work-detail.html`, `service.html`, `service-detail.html`, `process.html`, `voice.html`, `voice-detail.html`, `news.html`, `news-detail.html`, `blog.html`, `members.html`, `message.html`, `policy.html`, `contact.html`)
- `css/` — Stylesheets (including shared `hv2-navbar.css` and `nav-dropdown.css`)
- `js/` — Page scripts, language switcher (`JP`/`TH`/`EN`), and data
- `assets/` — Images and icons
- `server.js` — Lightweight local development server
