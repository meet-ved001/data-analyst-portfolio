# Meet Ved — Portfolio Website

A production-ready, recruiter-focused portfolio for **Meet Ved**, Data Analytics graduate from Trent University.

**Live stack:** React 18 · Vite · Tailwind CSS · Framer-ready animations · GitHub API · EmailJS

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## 📁 Project Structure

```
meet-portfolio/
├── public/
│   ├── _redirects          # Netlify SPA routing
│   ├── resume.pdf          # ← ADD YOUR RESUME HERE
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx  # Sticky nav, dark mode, scroll progress
│   │   │   └── Footer.jsx
│   │   └── sections/
│   │       ├── Hero.jsx    # Landing, KPI strip, socials
│   │       ├── About.jsx   # Bio, timeline, certifications
│   │       ├── Skills.jsx  # Animated skill bars + tech tags
│   │       ├── Projects.jsx # Filterable grid + case study modal
│   │       ├── GitHub.jsx  # Live GitHub API + repo cards
│   │       └── Contact.jsx # EmailJS form + availability badge
│   ├── data/
│   │   └── projects.js     # ← ALL YOUR CONTENT LIVES HERE
│   ├── hooks/
│   │   └── index.js        # useTheme, useScrollProgress, useGitHub
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html              # SEO meta, Open Graph, structured data
├── vite.config.js
├── tailwind.config.js
└── netlify.toml
```

---

## ✏️ Customization Guide

### 1. Update your content
Edit `src/data/projects.js` — this single file controls:
- All 6 project case studies (problem, dataset, methodology, insights, recommendations)
- Skill categories and proficiency levels
- KPI stats
- Education/work timeline
- Certifications

### 2. Add your resume
Place your `resume.pdf` in the `/public/` folder. The "Download Resume" button and navbar link will pick it up automatically.

### 3. Update contact details
In `src/components/sections/Contact.jsx` and `src/components/layout/Navbar.jsx`, replace:
```
meet.ved@email.com → your real email
```

### 4. Set up EmailJS (for the contact form)
1. Create a free account at [emailjs.com](https://emailjs.com)
2. Create a service and email template
3. In `Contact.jsx`, uncomment the EmailJS block and replace:
   ```js
   import emailjs from '@emailjs/browser';
   await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form, 'YOUR_PUBLIC_KEY');
   ```
4. Remove the simulated `setTimeout` below it

### 5. Update colors
The entire palette lives in `src/index.css` under `:root` and `.light`. Key variables:
- `--accent`: Cyan (#22d3ee) — change to any color
- `--bg-primary`: Deep navy (#0a0f1e)
- `--bg-secondary`: Mid navy (#0d1630)

---

## 🌐 Deploy to Netlify

**Option A — Netlify CLI (fastest)**
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

**Option B — GitHub integration**
1. Push this repo to GitHub
2. Log into netlify.com → "New site from Git"
3. Select your repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Click Deploy

**Environment variables (optional, for EmailJS)**
In Netlify dashboard → Site settings → Environment variables:
```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## 🎨 Design Tokens

| Token | Value | Use |
|-------|-------|-----|
| Deep Navy | `#0a0f1e` | Page background |
| Mid Navy | `#0d1630` | Card background |
| Accent Cyan | `#22d3ee` | CTAs, highlights |
| Violet | `#818cf8` | Secondary accent |
| Text Primary | `#f8fafc` | Headings |
| Text Secondary | `#94a3b8` | Body copy |

---

## 📝 Adding New Projects

In `src/data/projects.js`, add a new entry to the `projects` array:

```js
{
  id: 7,
  title: 'Your Project Name',
  subtitle: 'Short description | Tools',
  category: ['Python'], // Used for filter buttons
  featured: false,
  tags: ['Python', 'Pandas'],
  emoji: '🔬',
  color: 'from-teal-500 to-cyan-600',
  description: 'One paragraph elevator pitch.',
  problem: 'The business question that prompted this work.',
  dataset: 'Describe the data you used.',
  methodology: ['Step 1', 'Step 2'],
  insights: ['Finding 1', 'Finding 2'],
  recommendations: ['Action 1'],
  tools: ['Python', 'SQL'],
  github: 'https://github.com/meet-ved001/your-repo',
  demo: null,
}
```

---

## 🔧 Tech Stack

- **React 18** — UI framework
- **Vite** — Build tool (< 500ms cold starts)
- **Tailwind CSS** — Utility-first styling
- **CSS custom properties** — Dark/light mode theming
- **GitHub REST API** — Live repo data
- **EmailJS** — Contact form (no backend needed)
- **React Icons** — Icon set
- **Netlify** — Hosting + CDN

---

## ♿ Accessibility

- Semantic HTML (`main`, `section`, `nav`, `footer`)
- ARIA labels on icon-only buttons
- Keyboard-navigable navigation
- Focus indicators
- Colour contrast meets WCAG AA
- `prefers-reduced-motion` respected via CSS

---

Built with ❤️ for Meet Ved's job search · Ontario, Canada · 2025
