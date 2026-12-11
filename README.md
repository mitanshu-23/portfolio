# Portfolio — Mitanshu Kelaiya

Personal portfolio site for a backend software engineer (Rust). It's a static site:
plain HTML and CSS, plus one small script. There's no framework or build step.

## Structure

```
.
├── index.html            # The portfolio page
├── css/
│   └── style.css         # All styles (dark "service dashboard" theme)
├── js/
│   └── boot.js           # Startup screen: cargo build → resume PDF, cargo run → portfolio
├── assets/
│   ├── favicon.svg
│   └── resume.pdf        # Built from resume/resume.html. Linked from the site
└── resume/
    ├── resume.html       # Resume source. Edit this, then rebuild
    ├── build.sh          # Renders resume.html → assets/resume.pdf (headless Chrome)
    └── archive/          # Earlier resume versions, kept for reference
```

## Preview locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

Serving it over HTTP is the most accurate preview. When `index.html` is opened directly as a
file, some browsers open the resume in a tab instead of downloading it.

The startup screen shows once per browser session. Open a new tab or a private window to see
it again.

## Update the resume

1. Edit `resume/resume.html`.
2. Run `./resume/build.sh` (needs Chrome or Chromium; set `CHROME=/path/to/chrome` if it isn't found).
3. Check that `assets/resume.pdf` is still one page.

## Deploy

Any static host works, for example GitHub Pages, Netlify or Vercel. Publish the repository
root as-is.
