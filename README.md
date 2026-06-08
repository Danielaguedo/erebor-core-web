# EREBOR CORE — B2B Industrial Website

> Precision CNC Machining · Metal Casting · CNC Retrofit  
> Arequipa, Peru — Serving the Mining & Industrial Sector

A high-performance, single-page B2B website built for **Erebor Core**, a precision engineering workshop specializing in CNC machining, bronze/aluminum casting, and legacy machine modernization (retrofit) using LinuxCNC and MESA boards.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 (semantic, ARIA-compliant) |
| Styles | CSS3 — Custom Properties, Flexbox, Grid |
| Scripts | Vanilla JavaScript (ES6+, no frameworks) |
| Fonts | Space Grotesk (headings) · Rajdhani (data/labels) |
| Icons | Font Awesome 6 |
| Build | Zero-build — no bundler, no dependencies |

---

## Design System

### Color Tokens
```css
--orange:  #ff6600   /* primary accent */
--bg-0:    #080808   /* base background */
--text-0:  #f2f2f2   /* primary text */
```

### Typography
- **Space Grotesk** — section headings, hero title, navigation
- **Rajdhani** — stats, labels, technical data

---

## Key Design Principles (Applied from $10K Audit)

1. **Design Token Architecture** — All colors, spacing, and easing defined as CSS custom properties in `:root`, enabling global theme changes from a single source.

2. **Mobile-First Responsive Layout** — Base styles target small screens; breakpoints progressively enhance for tablet and desktop. Hamburger menu with accessible `aria-expanded` state.

3. **Semantic HTML & Accessibility** — Landmark regions (`<nav>`, `<section>`, `<main>`), descriptive `aria-label` attributes, and `role` on list elements for screen reader compatibility.

4. **Performance-First Loading** — Google Fonts loaded via `<link rel="preconnect">`, no render-blocking scripts, images lazy-loaded. Target: Lighthouse score ≥ 90.

5. **Scroll-Driven Interactions** — Intersection Observer API powers reveal animations on scroll and a real-time scroll progress bar — zero jQuery, zero GSAP.

6. **Industrial Visual Language** — Dark base (`#080808`) with a single high-contrast orange accent (`#ff6600`) and deliberate whitespace. Avoids decorative noise; every element earns its place.

7. **B2B Conversion Flow** — Every section ends with a WhatsApp CTA pre-filled with a quote request message, reducing friction for industrial buyers.

---

## Project Structure

```
ereborcore/
├── index.html          # Single-page application entry point
├── css/
│   └── style.css       # All styles — tokens, components, layout, utilities
└── README.md
```

> Future assets (workshop photos, project videos) will be placed in `img/` and `video/`.

---

## Local Development

No build tools required.

**Option 1 — Open directly:**
```bash
# Just open the file in any browser
open index.html
```

**Option 2 — Local server (recommended, avoids CORS on local assets):**
```bash
# Python 3
python -m http.server 8080

# Node.js (npx)
npx serve .

# VS Code
# Install "Live Server" extension → right-click index.html → Open with Live Server
```

Then navigate to `http://localhost:8080`.

---

## Sections

| # | Section | ID |
|---|---------|-----|
| 1 | Hero — headline + primary CTA | `#hero` |
| 2 | Capabilities (Services) | `#servicios` |
| 3 | Materials — bronze, aluminum, steel | `#materiales` |
| 4 | Process — quote to delivery | `#proceso` |
| 5 | Projects — showcase | `#proyectos` |
| 6 | Contact | `#contacto` |

---

## Business

**Erebor Core** is a precision metalworking workshop in Arequipa, Peru.  
Core competencies:

- **CNC Machining** — turning, milling, and custom part fabrication to drawing specs
- **Metal Casting** — bronze and aluminum alloy casting for industrial replacement parts
- **CNC Retrofit** — modernization of legacy machines using LinuxCNC + MESA 7i96/7i76 boards
- **Reverse Engineering** — recreation of discontinued parts from physical samples

Primary market: mining, energy, and heavy industry in Peru.

---

## Contact

WhatsApp: [+51 950 121 401](https://wa.me/51950121401)  
Web: [ereborcore.com](https://ereborcore.com)

---

*Built with precision. No frameworks were harmed in the making of this website.*
