# Ahamed Sagor — Portfolio

A fully animated, dark futuristic portfolio built with **React 18**, **Tailwind CSS v3**, and **DaisyUI v4**.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm start
```
Opens at **http://localhost:3000**

### 3. Build for production
```bash
npm run build
```
Output in `/build` folder — upload everything inside to your hosting root.

---

## 📁 Project Structure

```
sagor-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── data/
│   │   └── portfolio.js        ← ALL your content lives here
│   ├── hooks/
│   │   ├── useCursor.js
│   │   ├── useScrollReveal.js
│   │   └── useTyped.js
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── PageHero.jsx
│   │   ├── SkillCard.jsx
│   │   ├── ProjectCard.jsx
│   │   └── TimelineItem.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## ✏️ Customizing Your Content

**All your personal content is in one file: `src/data/portfolio.js`**

### Update your details:
- `personalInfo.contact` → add your real email, WhatsApp number, social links
- `personalInfo.bio` → update your about paragraphs
- `projects` → add/edit your real projects
- `experience` → update company names, roles, descriptions

### Add your photo:
In `src/pages/About.jsx`, replace the `<div>` placeholder with:
```jsx
<img src="/your-photo.jpg" alt="Ahamed Sagor" className="w-full h-full object-cover" />
```
Put `your-photo.jpg` inside the `public/` folder.

---

## 🌐 Deploying to Your Hosting

After running `npm run build`:

1. Upload all contents of the `/build` folder to your hosting root (`public_html` or `www`)
2. **Important:** Create a `.htaccess` file in the root for React Router to work:

```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]
```

### For Netlify / Vercel (free):
- Netlify: Drag & drop the `build` folder at netlify.com/drop
- Vercel: `npm i -g vercel && vercel`

---

## 🎨 Features

| Feature | Detail |
|---|---|
| 🖱️ Custom cursor | Glowing neon dot + ring that follows mouse |
| ✨ Typed animation | Cycles through your roles in the hero |
| 📜 Scroll reveal | Elements animate in as you scroll |
| 📊 Skill bars | Animated progress bars on scroll trigger |
| 🔍 Project filter | Live filter by category (Branding, Photo, etc.) |
| ⏱️ Timeline | Color-coded career history |
| 📬 Contact form | Form with service dropdown + success state |
| 📱 Fully responsive | Mobile hamburger menu included |
| 🌌 Neon aesthetic | Dark futuristic theme throughout |
| 🏎️ React Router | Separate page per section, SPA routing |

---

## 🛠 Tech Stack

- **React 18** — UI framework
- **React Router DOM v6** — client-side routing
- **Tailwind CSS v3** — utility-first styling
- **DaisyUI v4** — component library with custom `sagor` theme
- **React Icons** — icon library
- **Custom CSS** — neon effects, animations, cursor

---

## 📞 Support

Need help? Reach out at your@email.com
