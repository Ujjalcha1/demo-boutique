# 💎 Maison Elara

> **Maison Elara** is a premium, high-end single-page digital experience for a private couture atelier, meticulously crafted to represent modern luxury, bespoke styling, and elegant fashion presentation.

---

## 🚀 Badges & Technologies

![Next.js](https://img.shields.io/badge/next.js-v15.5.6-%23000000.svg?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/react-v19.1.1-%23202327.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-v3.4.18-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-v5.9.3-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-v3.13.0-green.svg?style=for-the-badge&logo=greensock&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-v12.23.24-%23FF007F.svg?style=for-the-badge&logo=framer&logoColor=white)
![Lenis](https://img.shields.io/badge/Smooth_Scroll-Lenis-orange?style=for-the-badge)

---

## ✨ Features

- **🎬 Cinematic Hero Header:** Features an immersive looping high-definition video overlay and parallax elements styled with luxury typography and fluid text-reveal animations.
- **✨ GSAP ScrollTrigger Animations:** Smooth page transitions, word-by-word title entrances, and image parallax scrolling effects as users scroll down.
- **👜 Curated Collections Grid:** Interactive card layouts with dark glassmorphism effects displaying signature couture lineups.
- **🎞️ Runway Film Showcases:** Integrated media players showcasing collections in motion with premium play/pause interactions.
- **🎟️ Custom Styling Pricing:** Clear card systems showing private consultation tiers, VIP pricing, and bespoke benefits.
- **📅 Concierge Appointment Booking:** Interactive form capturing style notes, occasion details, and preferred timing, automatically packaging interest into a mailto link.
- **🌗 Next-Themes Integration:** Full theme support allowing seamless toggles between a clean, light ivory mode and a deep, luxurious ink dark mode.

---

## 🛠️ Tech Stack & Key Libraries

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Core Framework** | [Next.js 15 (App Router)](https://nextjs.org/) | Modern server-side rendering & optimized client routing. |
| **Library** | [React 19](https://react.dev/) | Component-driven UI development. |
| **Styling** | [Tailwind CSS v3](https://tailwindcss.com/) & `tailwindcss-animate` | Utility-first responsive styles and micro-animations. |
| **Animations** | [GSAP (GreenSock)](https://greensock.com/) & `@gsap/react` | Timeline orchestration & high-performance scroll triggers. |
| **Transitions** | [Framer Motion](https://www.framer.com/motion/) | Smooth component mount/unmount and layout animations. |
| **Scroller** | [Lenis](https://lenis.darkroom.engineering/) | Inertial smooth scrolling for high-end web experiences. |
| **Icons** | [Lucide React](https://lucide.dev/) | Modern, lightweight pixel-perfect iconography. |
| **Carousels** | [Swiper](https://swiperjs.com/) | Touch-responsive coverflow testimonial sliders. |

---

## 📂 Project Structure

```text
Boutique/
├── app/                  # Next.js App Router root
│   ├── globals.css       # Core design tokens, gradients, and custom utility classes
│   ├── layout.tsx        # HTML wrapper and Metadata configurations
│   └── page.tsx          # Home Page entry point with Structured JSON-LD Schema
├── components/           # Reusable UI & Layout components
│   ├── ui/               # Core design elements (Button, Card, Select dialogs)
│   └── boutique-experience.tsx # Main orchestration component for the boutique page
├── data/                 # Static data configurations
│   └── boutique.ts       # Collections list, stylists info, testimonials & pricing details
├── hooks/                # Custom React Hooks
│   ├── use-lenis.ts      # Lenis smooth-scroller initialization hook
│   └── use-scroll-progress.ts # Top scroll indicator progress tracker hook
├── lib/                  # Shared utility methods
│   └── utils.ts          # Tailwind CSS merge and conditional styling wrapper
└── public/               # Static assets (images, videos, vector models)
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (version `18+` recommended).

### Installation

Clone the repository and install all dependencies:

```bash
# Install dependencies
npm install
```

### Running Locally

To spin up the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to experience the boutique.

### Build and Production

To build the application for production:

```bash
npm run build
```

To run the built production bundle:

```bash
npm run start
```
