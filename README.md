# Mohamed Nizam Mohamed Ajmeer - Software Engineer Portfolio

A modern, responsive, and professionally designed personal portfolio website built with HTML5, CSS3, and vanilla JavaScript. Features a dark theme with accent colors, smooth animations, and full accessibility compliance.

## 🌟 Features

- **Modern Dark Theme** - Professional dark theme with teal accent color, plus light theme support
- **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- **Smooth Animations** - Scroll-triggered animations, hover effects, and transitions
- **Theme Switcher** - Persistent dark/light mode with system preference detection
- **Accessible** - WCAG 2.1 AA compliant, semantic HTML, proper ARIA attributes
- **Contact Form** - Client-side validation with mailto fallback
- **SEO Optimized** - Meta tags, Open Graph, Twitter Cards, structured data
- **Performance** - No external frameworks, minimal dependencies, optimized assets
- **GitHub Pages Ready** - Configured for easy deployment

## 📁 Project Structure

```
portfolio/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   ├── style.css        # Main stylesheet with CSS custom properties
    │   └── responsive.css   # Responsive breakpoints and media queries
    ├── js/
    │   └── main.js          # All interactive functionality
    ├── images/
    │   ├── projects/        # Project thumbnails (add your images here)
    │   └── profile/         # Profile photo (add your photo here)
    └── icons/
        └── favicon.svg      # App favicon
```

## 🚀 Quick Start

### Local Development

1. **Clone or download** this repository
2. **Open `index.html`** directly in your browser, or serve locally:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

3. Visit `http://localhost:8000` in your browser

### Customization

#### 1. Personal Information
Edit `index.html` and update:
- Name, title, and bio in the Hero and About sections
- Contact details (email, phone, location, social links)
- Education history
- Project descriptions and technologies

#### 2. Profile Image
Replace the placeholder in `index.html`:
```html
<!-- In the hero section, replace the SVG placeholder with: -->
<img src="assets/images/profile/your-photo.jpg" alt="Mohamed Nizam Mohamed Ajmeer" class="profile-photo">
```
Add your photo to `assets/images/profile/`

#### 3. Project Images
Add project thumbnails to `assets/images/projects/` and update the project cards:
```html
<!-- Replace the placeholder div with: -->
<img src="assets/images/projects/bookhaven.jpg" alt="BookHaven Bookstore Management System" class="project-image">
```

#### 4. CV/Resume
Add your PDF resume to `assets/files/CV-Mohamed-Ajmeer.pdf` (optional - download button removed from current version)

#### 5. Colors & Theme
Modify CSS custom properties in `assets/css/style.css`:
```css
:root {
  --color-accent: #00d4aa;      /* Primary accent color */
  --color-secondary: #6366f1;   /* Secondary accent */
  --color-bg: #0a0e14;          /* Dark theme background */
  /* ... more variables */
}
```

#### 6. Typography
The portfolio uses **Inter** for UI text and **JetBrains Mono** for code. Change fonts in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```
Then update `--font-family-base` in `style.css`.

## 🌐 GitHub Pages Deployment

### Automatic Deployment (Recommended)

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/mohamedajmeer/mohamedajmeer.github.io.git
git push -u origin main
```

> **Important**: Repository must be named `mohamedajmeer.github.io` for user/organization pages.

2. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Source: "Deploy from a branch"
   - Branch: `main` / `root`
   - Save

3. **Access your site** at `https://mohamedajmeer.github.io`

### Custom Domain (Optional)

1. Add `CNAME` file to root with your domain:
```
yourdomain.com
```

2. Configure DNS:
   - A records pointing to GitHub Pages IPs:
     - 185.199.108.153
     - 185.199.109.153
     - 185.199.110.153
     - 185.199.111.153
   - Or CNAME for www subdomain: `mohamedajmeer.github.io`

3. Enable "Enforce HTTPS" in repository Settings → Pages


## 📧 Contact Form Backend

The contact form uses a `mailto:` fallback by default. For a fully functional form:

### Option 1: Formspree (Easiest)
1. Create account at [formspree.io](https://formspree.io)
2. Update form action in `index.html`:
```html
<form class="contact-form" action="https://formspree.io/f/your-form-id" method="POST">
```
3. Remove the JavaScript submit handler in `main.js` or modify to use fetch.

### Option 2: Netlify Forms
1. Deploy to Netlify
2. Add `data-netlify="true"` to form:
```html
<form class="contact-form" data-netlify="true">
```
3. Add hidden input: `<input type="hidden" name="form-name" value="contact">`

### Option 3: Custom Backend
Create an API endpoint and update `contactFormManager.handleSubmit()` in `main.js`:
```javascript
const response = await fetch('https://your-api.com/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
});
```

## ♿ Accessibility Features

- Semantic HTML5 structure
- Proper heading hierarchy (h1-h6)
- ARIA labels and roles
- Focus visible states
- Keyboard navigation support
- Color contrast ratios (WCAG AA)
- Reduced motion support
- High contrast mode support
- Screen reader compatible

## 🎨 Design System

### Color Palette (Dark Theme)
| Variable | Value | Usage |
|----------|-------|-------|
| `--color-bg` | `#0a0e14` | Main background |
| `--color-bg-elevated` | `#111820` | Cards, navbar |
| `--color-bg-card` | `#151e2a` | Content cards |
| `--color-accent` | `#00d4aa` | Primary actions, links |
| `--color-secondary` | `#6366f1` | Secondary actions |
| `--color-text-primary` | `#e8ecf1` | Headings, primary text |
| `--color-text-secondary` | `#a0aab8` | Body text |
| `--color-border` | `#233040` | Borders, dividers |

### Spacing Scale
Based on 4px unit: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px`

### Breakpoints
- Mobile: `< 480px`
- Tablet: `480px - 768px`
- Tablet Landscape: `768px - 1024px`
- Desktop: `1024px - 1439px`
- Large Desktop: `≥ 1440px`

## 🔧 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome for Android)

## 📝 License

This portfolio template is free to use for personal purposes. Feel free to customize and deploy as your own portfolio.

## 🙏 Credits

- **Fonts**: [Inter](https://fonts.google.com/specimen/Inter) & [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) via Google Fonts
- **Icons**: Custom SVG icons
- **Inspiration**: Modern developer portfolio designs

---

**Built with ❤️ by Mohamed Nizam Mohamed Ajmeer**

*Software Engineer | Web Developer | Problem Solver*