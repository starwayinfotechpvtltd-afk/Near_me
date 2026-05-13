# InteriorGrowth – WordPress Integration Guide

## Standalone HTML/CSS/JS (Ready to Use)

The three files in the root folder work as a complete standalone website:

```
index.html      ← Home page
portfolio.html  ← Portfolio / Case Studies / Contact page
style.css       ← All styles (no framework, no build step)
main.js         ← All interactions (vanilla JS)
```

Simply open `index.html` in a browser — no build tools required.

---

## WordPress Theme Setup

To convert into a WordPress theme:

### 1. Folder Structure

Create a WordPress theme folder:
```
wp-content/themes/interiorgrowth/
├── style.css              ← copy from wordpress/style.css (theme header)
├── functions.php          ← copy from wordpress/functions.php
├── index.php              ← WordPress fallback template
├── header.php             ← Navbar HTML extracted from index.html
├── footer.php             ← Footer HTML extracted from index.html
├── front-page.php         ← Hero + Services + Case Study + CTA
├── page-portfolio.php     ← Portfolio grid + Audit form + Testimonials
└── assets/
    ├── css/
    │   └── style.css      ← copy from root style.css
    └── js/
        └── main.js        ← copy from root main.js
```

### 2. Copy Assets
- `style.css` → `assets/css/style.css`
- `main.js` → `assets/js/main.js`
- The `functions.php` enqueues both automatically.

### 3. Create Template Files

**header.php** — Paste the `<header class="navbar">` block, then call `wp_head()` before `</head>`.

**footer.php** — Paste the `<footer class="footer">` block, then call `wp_footer()` before `</body>`.

**front-page.php** — Paste body sections from `index.html` (hero → as-seen → services → case-study → cta-banner), wrapped with `get_header()` / `get_footer()`.

**page-portfolio.php** — Paste body sections from `portfolio.html` (page-hero → portfolio-section → audit-section → testimonials), wrapped with `get_header()` / `get_footer()`.

### 4. Customizer
After activating the theme, go to **Appearance → Customize** to:
- Change the primary gold color
- Update phone, email, and city contact info

### 5. Contact Form
Replace the `<form id="auditForm">` with a **Contact Form 7** or **WPForms** shortcode for real email delivery:
```php
<?php echo do_shortcode('[contact-form-7 id="YOUR_ID" title="Audit Form"]'); ?>
```

---

## WordPress Plugins Recommended
- **Yoast SEO** – for meta tags and sitemap
- **Contact Form 7** – for the audit form
- **WP Rocket** – for caching and performance
- **Smush** – for image optimization
