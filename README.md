# Navatej Kunchakuri — Portfolio Website

A cinematic, dark-themed personal portfolio for a Video Editor and CSE (AI & ML) student.

## Tech Stack

- **React 18** + **Vite** — fast modern build toolchain
- **Tailwind CSS** — utility-first styling with custom design tokens
- **Framer Motion** — scroll-reveal animations and micro-interactions
- **react-scroll** — smooth in-page anchor navigation
- **react-icons** — social, skill, and UI icons

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
```

---

## Customization Guide

### 1. Replace Contact Details

Open `src/components/Contact.jsx` and update the `CONTACT` object at the top:

```js
const CONTACT = {
  phone: '8125835042',
  email: 'your.email@gmail.com',          // ← Replace
  github: 'https://github.com/navatej',   // ← Replace
  linkedin: 'https://linkedin.com/in/navatej', // ← Replace
};
```

Also update the `SOCIAL` object in `src/components/Footer.jsx`.

---

### 2. Replace Social Links in Hero & Navbar

In `src/components/Hero.jsx`, find:

```jsx
{/* TODO: Replace href with your actual GitHub URL */}
<a href="https://github.com/navatej" ...>
```

Replace the `href` values with your real profile URLs.

---

### 3. Add Your Portrait Photo

In `src/components/About.jsx`, find the comment:

```jsx
{/*
  TODO: Replace the placeholder below with your actual portrait image:
  <img src="/images/navatej-portrait.jpg" alt="Navatej Kunchakuri" className="w-full h-96 object-cover" />
*/}
```

1. Add your photo to `public/images/navatej-portrait.jpg`
2. Uncomment the `<img>` tag and remove the placeholder `<div>`

---

### 4. Add Project Videos

In `src/components/Work.jsx`, find the `projects` array and fill in `videoUrl` for each project:

```js
{
  id: 'gaming-edit',
  title: 'Apex Chronicles',
  videoUrl: 'https://www.youtube.com/embed/YOUR_VIDEO_ID', // ← Replace
  ...
}
```

**YouTube format:** `https://www.youtube.com/embed/VIDEO_ID`  
**Google Drive format:** `https://drive.google.com/file/d/FILE_ID/preview`

---

### 5. Update Project Details

Edit the `projects` array in `src/components/Work.jsx` to change project titles, descriptions, categories, and tools used.

---

### 6. Wire Up the Contact Form

The form currently simulates a submission. To make it live, integrate one of these:

- **[Formspree](https://formspree.io/)** — add `action="https://formspree.io/f/YOUR_ID"` to the `<form>`
- **[EmailJS](https://www.emailjs.com/)** — call `emailjs.send()` in the `handleSubmit` function
- **[Netlify Forms](https://www.netlify.com/products/forms/)** — add `data-netlify="true"` to the `<form>`

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Sticky nav with hamburger menu
│   ├── Hero.jsx         # Headline, SVG timeline, social links
│   ├── About.jsx        # Portrait, stats, bio — portrait is a placeholder
│   ├── Skills.jsx       # 4 animated skill group cards
│   ├── Work.jsx         # Project cards + lightbox modal
│   ├── Experience.jsx   # Vertical timeline with bullet points
│   ├── Education.jsx    # B.Tech + Intermediate cards
│   ├── Contact.jsx      # Form + contact details
│   └── Footer.jsx       # Copyright + back-to-top
├── App.jsx
├── main.jsx
└── index.css            # Global styles, film-grain, tokens
```

---

## License

Personal use — Navatej Kunchakuri © 2026
