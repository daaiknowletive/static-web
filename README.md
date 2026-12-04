# DeployPro – Modern Web Solutions

A production-grade, responsive static business website built with **HTML5**, **CSS3**, and **Vanilla JavaScript**—crafted specifically for live demonstrations of deploying a static site from **GitHub** to a **Hostinger VPS** using **Coolify**.

## Highlights

- **Zero Build Process**: No Node.js, React, Vite, `npm install`, or `npm run build` required.
- **Works Everywhere**: Opens directly via `index.html` on your local machine and serves cleanly from **Nginx** in Coolify's **Static** deployment mode.
- **Multi-Page Architecture**:
  - `index.html` — Landing page with sticky navbar, hero showcase, about & animated stats, services, 4-step process timeline, technology stack badges, why-choose-us cards, CTA, and footer.
  - `about.html` — Company overview, engineering principles, and delivery metrics.
  - `services.html` — Detailed breakdown of Web Development, UI/UX Design, Cloud Deployment, and Digital Solutions.
  - `contact.html` — Contact details plus a frontend-only validated contact form with live feedback and success confirmation.
- **Responsive & Accessible**: Mobile hamburger menu, keyboard escape handling, smooth anchor scrolling, `IntersectionObserver` scroll reveals, and `prefers-reduced-motion` support.
- **Dynamic Copyright Year**: Automatically keeps the footer year current using JavaScript.

## Project Structure

```text
.
├── index.html
├── about.html
├── services.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── hero.jpg
│   ├── about.jpg
│   ├── service-web.jpg
│   ├── service-design.jpg
│   ├── service-cloud.jpg
│   └── service-digital.jpg
├── favicon.ico
└── README.md
```

## Local Preview

You can preview the website in either of two ways:

1. **Direct File Open**: Double-click `index.html` to open it directly in your browser.
2. **Local HTTP Server** (optional):
   ```bash
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080`.

## Upload to GitHub

Run these commands inside the project root directory (replace `<YOUR_GITHUB_USERNAME>` and `<REPO_NAME>` with your own values):

```bash
git init
git add .
git commit -m "Initial commit: DeployPro static website"
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/<REPO_NAME>.git
git push -u origin main
```

## Deploy to Hostinger VPS with Coolify (Static Site)

1. Log in to your **Coolify** dashboard on your Hostinger VPS.
2. Open your **Project** and click **+ New Resource** -> **Public Repository** (or **Private Repository (with GitHub App)**).
3. Paste your GitHub repository URL and select the `main` branch.
4. Set **Build Pack** to **Static** (or enable **"Is it a static site?"** depending on your Coolify version).
5. Leave **Install Command** and **Build Command** empty.
6. Set **Publish Directory** to `/` (or `.` so Coolify serves `index.html` from the repository root via Nginx).
7. Configure your domain (or use the Coolify-generated `sslip.io` domain) and click **Deploy**.
8. Coolify will pull your repository, spin up an Nginx container serving the root static files, and provision HTTPS automatically.

## Note on the Contact Form

The contact form on `contact.html` is a **frontend-only demonstration**. All field validation and submission confirmation are handled in `js/script.js` with no backend server or database calls.
