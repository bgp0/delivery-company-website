# SwiftBox Logistics — Delivery Company Website

A responsive delivery-company website with a working parcel-tracking widget, service catalogue, pricing tiers and a validated contact form — built with plain HTML, CSS and vanilla JavaScript.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) [![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?style=flat)](https://bgp0.github.io/delivery-company-website/) ![No dependencies](https://img.shields.io/badge/dependencies-none-blue?style=flat)

![SwiftBox Logistics homepage screenshot](screenshot.png)

## Live demo

**https://bgp0.github.io/delivery-company-website/**

## Overview

SwiftBox Logistics is a fictional courier company. The site is designed around the one thing every delivery customer wants first — *where is my parcel?* — so the hero leads with a tracking widget instead of marketing copy. Below it, visitors can compare delivery services (same-day express, next-day standard, international, freight & pallets), check three pricing tiers, read a four-step "how it works" process and contact the team. It is aimed at small businesses and individuals choosing a courier, and doubles as a front-end portfolio piece showing deterministic, stateful UI rendering without a backend.

## Features

- **Parcel tracking widget** — enter a code in `SBX-123456` format (try `SBX-123456` or `SBX-987654`, or tap a hint chip) and JavaScript renders a multi-stage tracking timeline with timestamps; the same code always produces the same journey, and malformed codes get a clear inline error
- **Services catalogue** — Express Same-Day, Standard Next-Day, International and Freight & Pallets cards with transit times and use cases
- **Pricing tiers** — Standard, Express (highlighted) and Business plans with per-parcel pricing and feature lists
- **How it works** — four-step process (Book online → We collect → Track live → Delivered)
- **Contact section** — company details plus a contact form with client-side validation and on-page confirmation feedback
- **Sticky header** with mobile navigation toggle (`aria-expanded` state) and smooth anchor navigation
- **Fully responsive** — layouts collapse at 960px and 680px breakpoints, with a hamburger menu on phones
- **Zero external dependencies** — no frameworks, CDNs, web fonts or stock photos; every visual is hand-written CSS gradients/shapes or inline SVG, so the page works completely offline
- **Accessible touches** — semantic landmarks, labelled form fields, visible focus states and ARIA attributes on interactive controls

## Tech stack

| Layer | Technology |
| --- | --- |
| Markup | HTML5 (semantic, single page) |
| Styling | CSS3 — custom properties (design tokens), Grid, Flexbox, gradients, media queries |
| Behaviour | Vanilla JavaScript (ES5/ES6, no libraries) |
| Hosting | GitHub Pages (static, `main` branch) |

## How it was built

- **Deterministic tracking simulation** — `progressFor(code)` hashes the tracking code into a stable journey stage, so a given code always shows the same timeline without any server or storage; `renderTracking()` builds the stage list (collected → in transit → out for delivery → delivered) with relative timestamps formatted by `timeLabel()`
- **Input validation** — tracking codes are checked against the `/^SBX-\d{6}$/` pattern before rendering, with an accessible error message for invalid input
- **Navy/orange logistics palette** defined as CSS variables (`--navy`, `--accent`, `--teal`), with the tracking card elevated over the hero using layered shadows

Design tokens (colours, radius, shadows) live as CSS custom properties in `:root` at the top of `css/style.css`, so the whole theme can be re-skinned by editing a handful of variables. Layout is built with CSS Grid for card collections and Flexbox for navigation and rows, collapsing at the breakpoints listed above. All JavaScript is wrapped in an IIFE / module scope in `js/main.js`, queries the DOM once, and attaches event listeners — there is no build step, bundler or transpiler.

## Project structure

```
delivery-company-website/
├── index.html        # Page markup, sections and inline SVG/CSS artwork
├── css/
│   └── style.css     # Design tokens, layout, components, responsive breakpoints
├── js/
│   └── main.js       # Tracking widget, mobile nav, contact-form validation
├── screenshot.png    # Homepage screenshot (1400×900)
└── README.md         # This file
```

## Getting started

No installation or build step is required.

```bash
git clone https://github.com/bgp0/delivery-company-website.git
cd delivery-company-website

# Option 1: open the file directly
open index.html        # macOS
xdg-open index.html    # Linux

# Option 2: serve it locally (recommended)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Usage

1. Open the live demo and enter a tracking code such as `SBX-123456` in the hero widget (or click a hint chip) to see the parcel timeline.
2. Compare the four services and three pricing tiers to pick a delivery speed.
3. Use the contact form at the bottom — it validates your input and confirms on-page (demo only, nothing is sent).

## Roadmap

- [ ] Real tracking API integration with live carrier events
- [ ] Shipping-cost calculator by weight, size and destination
- [ ] Customer accounts with saved addresses and shipment history
- [ ] Multi-language support (English/Arabic) with RTL layout

## License

Released under the [MIT License](https://opensource.org/licenses/MIT) — free to use, copy and adapt with attribution.

## Disclaimer

SwiftBox Logistics is a **fictional brand** created for portfolio/demo purposes. All names, prices, statistics and contact details are invented, and forms on the page run entirely in the browser — no data is sent to or stored on any server.
