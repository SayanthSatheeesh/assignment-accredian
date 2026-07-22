# Accredian Enterprise — Landing Page Clone

A modern, responsive recreation of the [Accredian Enterprise](https://enterprise.accredian.com/) landing page built with **Next.js 14** (App Router) and **Tailwind CSS**.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss)
![Deployed on Vercel](https://img.shields.io/badge/Deployed-Vercel-black?logo=vercel)

---

## 🚀 Live Demo

> **[View Live Site →](#)** *(Update with your Vercel deployment URL)*

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Setup Instructions](#setup-instructions)
- [Project Structure](#project-structure)
- [Approach Taken](#approach-taken)
- [AI Usage Explanation](#ai-usage-explanation)
- [Improvements With More Time](#improvements-with-more-time)

---

## ✅ Features

### Core
- **12 fully-built sections** matching the reference site layout
- **Fully responsive** design (mobile, tablet, desktop)
- **Smooth scroll navigation** with sticky navbar
- **Mobile hamburger menu** with animated transitions
- **Reusable component architecture** — each section is a standalone component

### Interactive Elements
- **Animated counter stats** — numbers count up on scroll into view
- **Word cycling animation** — hero heading rotates through words
- **Tabbed domain expertise** — interactive tab switching
- **FAQ accordion** — with 3 tabbed categories
- **Infinite logo scroll** — continuous scrolling client logos

### Bonus Features
- **Lead capture form** (modal) — triggered by "Enquire Now" buttons
- **API route** (`/api/enquire`) — handles form submissions with validation
- **Success/error states** — with loading spinner and confirmation

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14** | React framework with App Router |
| **React 19** | Functional components + hooks |
| **Tailwind CSS 4** | Utility-first styling |
| **Lucide React** | Icon library |
| **Vercel** | Deployment platform |

---

## 📦 Setup Instructions

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/accredian-enterprise-clone.git
cd accredian-enterprise-clone

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open in browser
# Navigate to http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/enquire/route.js    # Lead capture API (bonus)
│   ├── globals.css              # Tailwind + custom animations
│   ├── layout.js                # Root layout with SEO metadata
│   └── page.js                  # Main landing page
├── components/
│   ├── Navbar.jsx               # Sticky nav + mobile menu
│   ├── Hero.jsx                 # Animated hero with word cycling
│   ├── Stats.jsx                # Animated counter metrics
│   ├── Clients.jsx              # Scrolling logo strip
│   ├── AccredianEdge.jsx        # Feature cards grid
│   ├── DomainExpertise.jsx      # Interactive tabbed domains
│   ├── CourseSegmentation.jsx   # Color-coded course categories
│   ├── WhoShouldJoin.jsx        # Professional profile cards
│   ├── CATFramework.jsx         # CAT methodology steps
│   ├── HowItWorks.jsx           # 3-step process (dark theme)
│   ├── FAQ.jsx                  # Tabbed accordion FAQs
│   ├── Testimonials.jsx         # Client quote cards
│   ├── CTABanner.jsx            # Call-to-action section
│   ├── Footer.jsx               # Footer with socials & links
│   └── EnquireModal.jsx         # Lead capture form modal
└── data/
    └── siteData.js              # Centralized content data
```

---

## 🧠 Approach Taken

### 1. Research & Analysis
- Studied the reference site structure, identifying 12 distinct sections
- Documented exact text content, color scheme, layout patterns, and interactions
- Captured screenshots for visual reference

### 2. Architecture Decisions
- **Data-driven components**: All content lives in `siteData.js`, making the app easy to update and API-ready
- **Component isolation**: Each section is a self-contained component with no cross-dependencies
- **State lifting**: Enquire modal state is managed at the page level and passed down via props
- **Performance**: Used IntersectionObserver for animated counters (only triggers when visible)

### 3. Design Philosophy
- Used a cohesive blue-to-indigo gradient system throughout
- Subtle hover animations and micro-interactions for premium feel
- Glassmorphism elements in the dark-themed "How It Works" section
- Alternating white/slate backgrounds to create visual rhythm

### 4. Responsive Strategy
- Mobile-first approach with Tailwind breakpoints (sm/md/lg)
- Horizontal scroll for tabs on mobile, sidebar tabs on desktop
- Hamburger menu with animated slide transition

---

## 🤖 AI Usage Explanation

### Tools Used
- **Google Antigravity (Gemini)** — Primary AI assistant used for this project

### Where AI Helped
1. **Initial scaffolding** — Project setup with `create-next-app`
2. **Component generation** — AI generated the baseline code for all 12 section components
3. **Content extraction** — AI browser agent analyzed the reference website to extract text content
4. **CSS animations** — Keyframe animations for fade-in, scroll, and scale effects
5. **API route** — Boilerplate for the Next.js API route with validation

### What I Modified / Improved Manually
1. **Reviewed and understood** every component's code structure and logic
2. **Verified** responsive behavior across breakpoints
3. **Customized** animation timings and visual polish
4. **Tested** form submission flow and error handling
5. **Structured** the README documentation
6. **Deployment** configuration and verification

### Honest Assessment
AI accelerated development significantly — what would take 8-10 hours was completed in ~4 hours. However, understanding the code, making design decisions, and ensuring quality required human judgment throughout.

---

## 🔮 Improvements With More Time

| Category | Improvement |
|---|---|
| **Performance** | Add `next/image` for optimized images, implement lazy loading for below-fold sections |
| **Database** | Replace in-memory store with PostgreSQL/MongoDB for persistent lead storage |
| **Testing** | Add Jest + React Testing Library unit tests, Playwright E2E tests |
| **Accessibility** | ARIA labels audit, keyboard navigation testing, color contrast verification |
| **Animation** | Framer Motion for smoother page transitions and scroll-triggered reveals |
| **Content** | Real company logos, actual testimonial photos, richer domain content |
| **SEO** | Structured data (JSON-LD), sitemap.xml, robots.txt |
| **Analytics** | Google Analytics / Mixpanel integration for tracking user engagement |
| **Email** | Connect form submissions to email service (SendGrid/Resend) |
| **Authentication** | Admin dashboard to view submitted enquiries |

---

## 📝 License

This project is built for educational/assignment purposes as part of the Accredian Full Stack Developer Intern application.
