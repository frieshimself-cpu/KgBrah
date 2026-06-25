# Link-Hub Template

A dark, premium **"link in bio" / personal-brand** landing page — a clean, static
re-build of the [clavicular.org](https://www.clavicular.org/) style as an
**editable template**. No frameworks, no build step. Just HTML, one CSS file,
and one small JS file. Open `index.html` in a browser and it works.

> All brand-specific names, links, handles and codes have been replaced with
> neutral placeholders (`YOURBRAND`, `#`, `@yourhandle`, …). Drop in your own.

## Files

```
index.html        Landing page — hero + 3 big "tier" cards + What's Next grid
section-1.html    Sub-page: link cards + drag-to-compare before/after sliders
section-2.html    Sub-page: green theme, stream schedule, locked "coming soon" card
section-3.html    Sub-page: red theme, social link cards + contact modal
assets/
  styles.css      The whole design system (themes, layout, components, animations)
  main.js         Particles, before/after sliders, modal open/close, copy buttons
  avatar.svg      Placeholder avatar — replace with your own photo
```

## How to customize

**1. Your name & text** — open each `.html` file and replace `YOURBRAND`,
`Your Tagline Here`, the slogan in the footer, and the card text. Editable spots
are marked with `<!-- comments -->`.

**2. Your photo** — replace `assets/avatar.svg` with your own image
(square works best). Update the `<img src=...>` in `index.html` if you change the
filename/extension.

**3. Your links** — every `href="#"` is a placeholder. Point them at your real
URLs (Instagram, YouTube, your store, your coaching form, etc.).

**4. Colors / theme** — open `assets/styles.css` and edit the variables in
`:root` (section 1). The whole site re-themes from there. Individual sub-pages
can switch accent color by putting `t-green` or `t-red` on their `.wrap` element
(see section 2 & 3). To add your own accent, copy the `.t-green` block and change
the values.

**5. Components you can reuse**
- `link-card` — a row link. Add `premium` for a glowing highlight, `locked` for a
  dashed "coming soon" card, or an `icon` (`ig`, `tt`, `x`, `yt`, `dc`, `trophy`, `globe`).
- `pill` / `pill ghost` — small badges next to a title.
- `tier` — the big cards on the landing page. Add `t-green` / `t-red` to recolor one.
- before/after slider — duplicate a `.ba` block; drop `<img>` into `.ba-after`
  and `.ba-before` to replace the placeholders.
- contact modal — trigger with `data-modal-open="contact"`; copy button uses
  `data-copy="...text..."`.

## Run it locally

Just open `index.html` in your browser. Or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Deploy

It's fully static, so it works on any static host — GitHub Pages, Netlify,
Cloudflare Pages, Vercel — just upload the folder.

## Fonts

Uses Google Fonts **Archivo Black** (display) and **Space Grotesk** (body),
loaded from a `<link>` in each page's `<head>`.
