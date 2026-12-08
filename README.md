# Safe Space Community Center — website

A fast, accessible, multi-page website for **Safe Space Community Center (SSCC)**, a community-based organisation in Kireka Kamuli, Wakiso District, Uganda.

The site is built from the organisation's profile: vision, mission, values, programmes, membership, governance, financial accountability and contact details.

## Preview it

Requires [Node.js](https://nodejs.org) 18 or newer. There is nothing to install.

```powershell
cd website
npm run dev
```

Then visit <http://localhost:5173>. The server prints each request and moves to the next free port (5174, 5175, …) if 5173 is already in use. Press `Ctrl+C` to stop it.

No Node? You can open `index.html` directly in a browser, or use any static file server:

```powershell
python -m http.server 5173 --directory .
```

## Files

```
website/
├── index.html            # Home page and links to all sections
├── about.html            # About, vision, mission and values
├── work.html             # Work programmes, campaigns and impact
├── gallery.html          # Community gallery
├── membership.html       # Membership categories and application
├── governance.html       # Governance and partnership information
├── donate.html           # Support and donor enquiry
├── contact.html          # Contact details and enquiry form
├── server.js             # Zero-dependency local preview server
├── package.json          # `npm run dev` / `npm start`
├── assets/
│   ├── css/styles.css    # Design system, layout and responsive rules
│   ├── js/main.js        # Navigation, scroll effects, counters, accordion, forms
│   └── img/
│       ├── logo.png          # Full logo (footer, social card)
│       ├── logo-mark.png     # Shield mark (header)
│       ├── favicon.png
│       ├── apple-touch-icon.png
│       ├── og-image.png      # Social sharing preview
│       ├── hero.jpg          # Hero photograph (arched frame)
│       └── photo-1/2/3.jpg   # Section photographs
└── README.md
```

No build step and no framework. The dev server is a small built-in Node script, so there is nothing to install. Fonts load from Google Fonts (Fraunces + Manrope) with system fallbacks.

## Editing content

All copy lives in `index.html`, grouped by section with clear anchors:

- `#top` — hero
- `#about` — who we are, vision, mission, organisation details
- `#values` — five core values
- `#work` — programmes and annual campaigns
- `#impact` — commitment statistics
- `#membership` — member categories, eligibility, how to join
- `#governance` — leadership, meetings, finances, code of conduct
- `#partner` — partnership invitation
- `#donate` — donor enquiry section
- `#contact` — contact details and message form

To change the colour palette or type scale, edit the custom properties at the top of `assets/css/styles.css` (`--forest`, `--clay`, `--sand`, etc.).

## Contact form

The form validates in the browser and then opens the visitor's email app with a pre-filled message to `safespacecc01@gmail.com`. No server or third-party form service is required. To collect submissions server-side later, replace the `mailto:` hand-off in `assets/js/main.js` with a `fetch()` call to your form endpoint.

## Images

The hero photograph is `assets/img/hero.jpg`, displayed inside the arched frame and cropped with `object-fit: cover`. The site also includes three photographs in `assets/img/` (`photo-1.jpg`, `photo-2.jpg`, `photo-3.jpg`) placed in the About, Work and Membership sections. To replace any of them, keep the same file names and update the `width`/`height` attributes in `index.html` if the aspect ratio changes. Section photographs are lazy-loaded; the hero image loads eagerly at high priority.

## Logo

The organisation's logo lives in `assets/img/`. `logo-mark.png` is the shield-only crop used in the header; `logo.png` is the full logo used in the footer. If you replace the artwork, keep the same file names and update the `width`/`height` attributes in `index.html` if the aspect ratio changes.

## Design notes

The site uses a warm, editorial visual identity: forest green `#0E3B32`, sand `#F6F1E7`, cream `#FCFAF5`, clay `#B4552F` and gold `#DDA84A`. Typography pairs Fraunces (display) with Manrope (body). The section illustrations are inline SVG so they stay sharp at any size and add no download weight; the hero uses an optimised photograph.

Content was trimmed to keep sections scannable: short ledes, compact lists, and accordion-gated detail in governance.

## Accessibility and performance

- Semantic landmarks, one `h1`, labelled form fields and a skip link
- Visible focus states and `prefers-reduced-motion` support
- Responsive from 360px to wide desktop
- Lightweight assets: the hero photograph is compressed and the logo files are optimised
- Works without JavaScript: content stays visible and the accordion opens by default

## Content source

Built from *Safe Space Community Center — Organizational Profile* (constitution adopted 27 August 2026).
