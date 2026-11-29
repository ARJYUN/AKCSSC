# AKCSSC 2026 - React Website

A modern React application converted from `AKCSSC 2026 _ All Kerala Computer Society Student Convention (4).html`. It replicates the design, typography, animations, interactive components, and visual identity with 100% precision while providing a clean, modular structure and centralized content management.

> **Note**: The original `AKCSSC 2026 _ All Kerala Computer Society Student Convention (4).html` file remains completely untouched.

---

## 🌟 Key Features & Animations

1. **Curtain Wipe Intro**: Entrance curtain with SVG/PNG wordmark logo that wipes upward on page load.
2. **Hero Sticky Scroll**: Sticky Hero section that shrinks, blurs, and fades smoothly as user scrolls, allowing the About section to slide up.
3. **Scroll-Driven Wordmark Flyer**: The `AKCSSC` wordmark travels from the Hero banner directly into the About section heading (`#abh`) on scroll.
4. **Interactive Calendar**: December 2026 calendar grid where clicking active convention dates (20, 21, 22) triggers dynamic badge animations and reveals day themes (`Resonate`, `Ignite`, `Legacy`).
5. **Host Poster Section**: Wide panoramic MBITS campus poster with masked borders, custom Orbitron typography, and floating badge.
6. **Gallery Accordion**: 6-panel interactive accordion showcasing convention photography with smooth expansion and tag popups on hover/focus.
7. **3D Tilt Tickets**: Pricing cards featuring 3D perspective tilt following the cursor, dynamic radial spotlight, and animated price count-ups (`₹0` to actual price).
8. **Magnetic Buttons**: CTAs subtly magnetize toward cursor on hover with elastic spring return.
9. **Scroll Reveals**: IntersectionObserver-powered typewriter effect on tags, section heading clip reveals, photo tilt entries, and staggered calendar cells.

---

## 🚀 Quick Start

### 1. Start Development Server
```bash
npm run dev
```
Open your browser at the local URL shown in terminal (typically `http://localhost:5173/`).

### 2. Build for Production
```bash
npm run build
```
The optimized production bundle will be generated in `dist/`.

### 3. Preview Production Build
```bash
npm run preview
```

---

## 📝 Content Management (`src/data/content.js`)

All website copy, dates, ticket pricing, features, gallery items, host details, and social links are managed in a single central configuration file:

**[src/data/content.js](file:///c:/Users/arjun/OneDrive/Desktop/akcssc/src/data/content.js)**

To update content:
- **Hero & Countdown Target**: Edit `hero.countdown.targetDate` and `hero.ticketBadge`.
- **Event Information**: Edit `about`, `chapter`, and `host`.
- **Tickets & Pricing**: Add, remove, or modify objects under `tickets.tiers`.
- **Gallery**: Modify panels and labels under `gallery.panels`.
- **Footer & Social Links**: Modify `footer.socialLinks` and `footer.usefulLinks`.

---

## 📁 Project Structure

```
akcssc/
├── AKCSSC 2026 _ All Kerala Computer Society Student Convention (4).html  (Untouched original)
├── index.html                                                             (Vite entrypoint with Google Fonts)
├── package.json                                                           (Dependencies & scripts)
├── vite.config.js                                                         (Vite configuration)
└── src/
    ├── main.jsx                                                           (React DOM mount)
    ├── App.jsx                                                            (Page composition & animation setup)
    ├── index.css                                                          (Complete styles, textures, clip-paths)
    ├── assets/
    │   ├── wordmark.js                                                    (AKCSSC wordmark logo)
    │   ├── hostCampus.js                                                  (MBITS campus panoramic image)
    │   └── galleryImages.js                                               (Convention photography assets)
    ├── data/
    │   └── content.js                                                     (Centralized content configuration)
    ├── hooks/
    │   └── useAnimeEffects.js                                             (Scroll, flyer, tilt & reveal animations)
    └── components/
        ├── Curtain.jsx                                                    (Wipe intro curtain)
        ├── Navbar.jsx                                                     (Header & navigation with wordmark)
        ├── Hero.jsx                                                       (Hero banner & countdown ticket)
        ├── Countdown.jsx                                                  (Live countdown timer)
        ├── About.jsx                                                      (About section with flying wordmark target)
        ├── Calendar.jsx                                                   (Interactive calendar with day selection)
        ├── Chapter.jsx                                                    (Diagonal chapter band)
        ├── Host.jsx                                                       (Host campus poster & MBITS card)
        ├── Tickets.jsx                                                    (3D tilt pricing cards)
        ├── PoweredBy.jsx                                                  (Notched organization chips)
        ├── Gallery.jsx                                                    (Interactive image accordion)
        └── Footer.jsx                                                     (Footer with wordmark & links)
```
