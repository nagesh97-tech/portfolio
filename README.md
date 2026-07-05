# Nagesh K — Personal Portfolio Website

A premium, modern, and responsive personal portfolio website built with HTML, CSS, JavaScript, and Bootstrap 5. Designed for recruiters, ATS compatibility, and professional presentation.

![Portfolio Preview](assets/images/profile-placeholder.svg)

## Project Overview

This portfolio showcases Nagesh K's skills, projects, education, and contact information as a Computer Science graduate and Python Developer. The site features glassmorphism design, smooth animations, dark/light mode, and a fully responsive layout optimized for all devices.

## Features

- **Hero Section** — Typing animation, animated profile image, particle background, CTA buttons
- **About Me** — Bio with animated statistics counters
- **Skills** — Categorized skills with animated progress bars
- **Experience** — Responsive timeline layout
- **Projects** — Hover effects with GitHub links
- **Education & Certifications** — Glassmorphism cards
- **Contact Form** — EmailJS integration (no backend required)
- **Dark / Light Mode** — Persistent theme toggle
- **Sticky Navigation** — Active section highlighting
- **Scroll Progress Bar** — Visual page scroll indicator
- **Back to Top Button** — Smooth scroll to top
- **Loading Screen** — Branded page loader
- **SEO Optimized** — Meta tags, Open Graph, JSON-LD structured data
- **Performance** — Lazy loading, minimal dependencies, optimized assets

## Tech Stack

| Category | Technologies |
|----------|-------------|
| Markup | HTML5 |
| Styling | CSS3, Bootstrap 5, Glassmorphism |
| Scripting | Vanilla JavaScript (ES6+) |
| Animations | AOS (Animate On Scroll) |
| Background | Particles.js |
| Contact | EmailJS |
| Fonts | Google Fonts (Poppins, Inter) |
| Icons | Bootstrap Icons |

## Folder Structure

```
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── profile-placeholder.svg
│   ├── resume/
│   │   └── Nagesh_K_Resume.pdf  (add your resume here)
│   └── icons/
│       └── favicon.svg
└── README.md
```

## Installation

### Local Development

1. **Clone or download** the repository:
   ```bash
   git clone https://github.com/nagesh97-tech/portfolio.git
   cd portfolio
   ```

2. **Open locally** — No build step required:
   ```bash
   # Option A: Open index.html directly in a browser
   
   # Option B: Use a local server (recommended)
   npx serve .
   # or
   python3 -m http.server 8000
   ```

3. **Visit** `http://localhost:8000` (or the port shown)

### Customize Before Deploy

1. **Profile Photo** — Replace `assets/images/profile-placeholder.svg` with your photo (recommended: 400×400px, JPG/PNG/WebP)
2. **Resume** — Add your PDF to `assets/resume/Nagesh_K_Resume.pdf`
3. **LinkedIn URL** — Update the LinkedIn links in `index.html` (search for `linkedin.com/in/nagesh-k`)
4. **Statistics** — Update CGPA and counts in the About section (`data-count` attributes)
5. **EmailJS** — Configure contact form (see below)

### EmailJS Setup

1. Create a free account at [emailjs.com](https://www.emailjs.com/)
2. Add an **Email Service** (Gmail, Outlook, etc.)
3. Create an **Email Template** with variables: `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`
4. Update credentials in `js/script.js`:
   ```javascript
   emailjs: {
     publicKey: 'your_public_key',
     serviceId: 'your_service_id',
     templateId: 'your_template_id'
   }
   ```

## Deployment

### GitHub Pages

1. Push the `portfolio/` folder to a GitHub repository
2. Go to **Settings → Pages**
3. Under **Source**, select branch `main` and folder `/ (root)` or `/docs`
4. Save — your site will be live at `https://username.github.io/repo-name/`

> If deploying from a subfolder, update asset paths or use a `base` tag in `index.html`.

### Netlify

1. Sign up at [netlify.com](https://www.netlify.com/)
2. Drag and drop the `portfolio` folder, or connect your GitHub repo
3. Build settings: **No build command**, publish directory = `.` (root)
4. Deploy — Netlify provides a free `.netlify.app` URL and custom domain support

```bash
# Optional: Deploy via Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir=.
```

### Vercel

1. Sign up at [vercel.com](https://vercel.com/)
2. Import your GitHub repository
3. Framework Preset: **Other**
4. Output Directory: `.` (root)
5. Deploy

```bash
# Optional: Deploy via Vercel CLI
npm i -g vercel
vercel --prod
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## License

This project is open source and available for personal use. Feel free to fork and customize for your own portfolio.

## Author

**Nagesh K**
- Email: ngkgowda97@gmail.com
- GitHub: [nagesh97-tech](https://github.com/nagesh97-tech)
- Location: Electronic City, Karnataka, India
