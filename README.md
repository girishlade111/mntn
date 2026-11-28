# MNTN — Mountain Hiking & Trekking Guide

> An immersive, modern outdoor and hiking guide landing experience designed for mountain explorers and adventurers.

---

## Overview

**MNTN** is a responsive web application and landing experience crafted to inspire and prepare outdoor enthusiasts for high-altitude treks and mountain adventures. It provides practical hiking knowledge, gear recommendations, and navigational guidance structured across engaging narrative milestones.

---

## Features

- **Hero Experience**: Bold typography and parallax-ready mountain landscape art with quick navigation to featured guides.
- **Milestone 01: Get Started**: Comprehensive evaluation for hikers to assess fitness, difficulty ratings, and trail suitability.
- **Milestone 02: Gear Essentials**: Curated checklist of technical apparel, footwear, hydration, and survival essentials.
- **Milestone 03: Navigation & Timing**: In-depth guidance on topographic maps, altimeters, sunrise/sunset calculations, and trail timing.
- **Responsive Layout**: Designed for seamless reading across desktop, tablet, and mobile displays.
- **Accessible & Performance-Minded**: Semantic HTML structure, high contrast accessibility compliance, and fast-loading asset pipeline.

---

## Tech Stack

- **Markup & Styling**: HTML5, CSS3 / Modern CSS (Flexbox, CSS Grid, Custom Properties)
- **Runtime / Environment**: Node.js
- **Tooling**: Git, GitHub CLI (`gh`)

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- [Git](https://git-scm.com/)
- [GitHub CLI](https://cli.github.com/) (optional, for repo management)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/girishlade111/mntn.git
   cd mntn
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start local development server:**
   ```bash
   npm run dev
   # or
   npx serve .
   ```

4. Open your browser and navigate to `http://localhost:3000` (or the port indicated in your console).

---

## Project Structure

```text
mntn/
├── .gitignore          # Ignored files and directories (node_modules, build outputs)
├── README.md           # Project documentation and guide
├── index.html          # Main HTML entry point (to be added)
├── css/                # Stylesheets and custom properties
├── js/                 # Client-side scripts and interaction logic
└── assets/             # Images, icons, and fonts
```

---

## Roadmap

- [ ] Interactive elevation profile viewer for popular trails
- [ ] Offline-first downloadable packing checklists
- [ ] Weather forecast widget integration via public mountain weather APIs
- [ ] Dark/Light mode theme toggle with persistent user preference

---

## Contributing

Contributions are always welcome!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m "Add some AmazingFeature"`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## License

Distributed under the [MIT License](LICENSE).
