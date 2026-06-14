# Stepping Stones

A demo website for **Stepping Stones**, a fictional London youth-opportunity charity that turns
neglected buildings into youth centres and runs the mentoring, training and clubs inside them.

It's a faithful structural/animation rebuild of a real-estate "club deals" landing page, reskinned
entirely for a charity — built as a fast static site.

## Stack

- Static **HTML** + **Tailwind CSS** (Play CDN, custom palette/fonts)
- **GSAP 3** + **ScrollTrigger** for animation
- Fonts: **Anton** (display) + **General Sans** (body)
- All photography/video from **Pexels** (free licence)

## Features

- Layered animated hero with a live "donation" slider
- Infinite partner marquee
- A sticky "model" section with a scroll-drawn timeline line
- An **opportunity "storyline"** — a line that draws through the cards on scroll
  (weaves the desktop grid through the gutters; a left-rail timeline on mobile)
- Background-video project section, FAQ accordion, tax-efficient-giving section
- A **Contact / enquiry form** page (`contact.html`) in the same design system
- Custom masked SVG logo (inherits `currentColor`) + SVG favicon
- Fully responsive, reduced-motion aware, 0 console errors

## Run locally

No build step. Serve the folder with any static server:

```bash
python3 -m http.server 8765
# then open http://localhost:8765
```

(The page loads Tailwind, GSAP and the fonts from CDNs, so an internet connection is needed.)

## Media

Images/video were fetched with `fetch_pexels.py`. The Pexels API key is **not** committed —
set it in your environment first:

```bash
export PEXELS_API_KEY="your-key"
python3 fetch_pexels.py
```

---

Designed by [Bridgeway AI Bootcamp](https://www.bridgewayaibootcamp.com).
