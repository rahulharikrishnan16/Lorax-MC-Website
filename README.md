# Lorax MC Landing Page

Welcome to the repository for the **Lorax MC Premium Landing Page**. This is a sleek, highly responsive static website designed for the Lorax MC Minecraft SMP (Paper 1.21.11). 

Built to impress, the site features a dark, premium aesthetic with red accents, modern typography, glassmorphism UI components, and smooth scroll-triggered animations.

## ✨ Features

- **No Frameworks Required:** Built purely with Vanilla HTML5, CSS3, and JavaScript for maximum performance and easiest deployment.
- **Responsive Design:** Fully fluid layouts utilizing CSS Grid and Flexbox to ensure the site looks stunning on desktop, tablet, and mobile devices.
- **Scroll Animations:** Lightweight `IntersectionObserver` JavaScript implementation that fades and slides elements into view as the user scrolls.
- **Glassmorphism:** Modern frosted-glass card effects using CSS `backdrop-filter`.
- **Premium Asset:** Includes a custom, AI-enhanced Minecraft character skin render optimized for the site's dark theme.

## 🚀 Deployment & Usage

Because this is a static website with no build dependencies, deployment is incredibly straightforward.

1. **Local Viewing:** Simply clone the repository and open `index.html` in your favorite web browser.
2. **Web Hosting:** Upload the contents of this folder directly to any static web host (e.g., GitHub Pages, Vercel, Netlify, Apache, Nginx).
3. **Adding a Video Background:** 
   - Place your desired `.mp4` background video into the `assets/` folder.
   - Open `index.html` and locate the `<video>` tag around line 29.
   - Uncomment the `<source>` tag and point the `src` attribute to your video file.

## 📑 Content Sections

The landing page outlines the core pillars of the Lorax MC server:
- **Server Context:** Details the philosophy of the server (anti-speedrunning, longevity) and technical specs.
- **How to Play:** Instructions on whitelisting via Discord, mandatory mods, essential commands, chest shops, and job limits.
- **Event System:** A dynamic timeline breaking down the 3-phase community event structure (Early, Mid, Late Game).
- **Economy:** Outlines the strict Jobs Reborn caps ($300/day) and ChestShop tax sinks.
- **Dimensions:** Explains the community-funded gates for unlocking the Nether and the End.
- **Plugins:** A tag cloud of the architectural plugins powering the server.

## 📁 File Structure

```text
/
├── assets/
│   └── char_nobg.png     # The primary character asset
├── index.html            # Main markup and content
├── styles.css            # Styling, layout, and UI effects
├── script.js             # Scroll animation logic
└── README.md             # This file
```

---
*Created for Lorax MC - Forge Your Legacy.*

