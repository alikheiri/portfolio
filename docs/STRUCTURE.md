# Portfolio Architecture Notes

## Directory Guide

| Path | Purpose |
| :--- | :--- |
| `index.html` | Main entry point served at `https://alikheiri.github.io/portfolio/` |
| `404.html` | Custom GitHub Pages fallback page |
| `.nojekyll` | Disables Jekyll processing so all directories serve cleanly |
| `.github/workflows/deploy-pages.yml` | GitHub Actions workflow deploying `main` to GitHub Pages |
| `src/styles/tokens.css` | Color palette, typography, spacing, and motion variables |
| `src/styles/base.css` | Core layout and base element styles |
| `src/styles/rtl.css` | Persian RTL typography and direction rules |
| `src/scripts/main.js` | Entry script and bilingual toggle |
| `src/data/site.json` | Site metadata, contact info, and Drive archive references |
| `assets/branding/` | `447-C` marks, logos, favicons, OG preview images |
| `assets/cinema/` | Film posters, narrative stills, and BTS photography |
| `assets/color/` | Before/after RAW & graded frames, scopes |
| `assets/graphics/` | Logos, business cards, banners, YouTube thumbnails |
| `assets/photos/` | Editorial and commercial photography series |
| `assets/videos/` | Video teaser, showreel, and reel thumbnails |
| `assets/fonts/` | Optional self-hosted font files |
| `docs/` | Project specs, CV references, and notes |

## Enabling GitHub Pages (one-time)

In repository **Settings → Pages → Build and deployment**:
Set **Source** to **GitHub Actions**. Every push to `main` will then automatically publish to:
`https://alikheiri.github.io/portfolio/`
