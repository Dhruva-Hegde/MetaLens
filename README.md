# MetaLens — Interactive SEO Meta-Tag Previewer & Generator

MetaLens is a premium, client-side utility designed to help web developers, marketers, and SEO specialists instantly preview and generate accurate HTML meta tags for their websites. It provides real-time, pixel-perfect visual mockups of how a website link will appear when shared across major platforms like Google, Facebook, Twitter, and LinkedIn.

## ✨ Features
- **Real-Time Visual Previews**: Instantly see how your page looks as a Google Search result, Facebook Post, Twitter Card, and LinkedIn Feed snippet.
- **Client-Side Image Loading**: Drag and drop local images directly into the browser to preview them without uploading to a server (utilizing the HTML5 `FileReader` API).
- **SEO Code Generator**: Automatically compiles robust, copy-pasteable HTML `<meta>` tags (Standard SEO, OpenGraph, and Twitter properties) optimized for production environments.
- **Smart Character Counters**: Built-in limits and warnings to ensure your title and descriptions stay within search engine recommendations.
- **Premium Glassmorphic UI**: Beautiful dark-mode interface built completely from scratch using modern CSS techniques.

## 🛠️ Tech Stack
This project was intentionally built with **Zero Dependencies** to ensure maximum performance, instant load times, and bulletproof deployment.
- **HTML5** for semantic structuring.
- **Vanilla CSS3** for grids, flexbox, glassmorphism, and responsive design.
- **Vanilla JavaScript (ES6+)** for reactive state management, file-handling, and DOM manipulation.
- **No Build Tools Required** — no Webpack, no NPM, no framework lock-in.

## 🚀 Quick Start / Deployment
Because this project uses vanilla web technologies, it can be hosted anywhere for free. 

### Deploying to Vercel (Recommended)
1. Fork or push this repository to your GitHub account.
2. Log into [Vercel](https://vercel.com/) and click **Add New > Project**.
3. Import your repository.
4. Click **Deploy**. Vercel will instantly detect the static HTML and deploy it globally without any configuration.

### Running Locally
To run this project locally, simply start a lightweight HTTP server in the project directory:
```bash
# Using Python
python -m http.server 3000

# Using Node.js / npx
npx serve .
```
Then navigate to `http://localhost:3000` in your browser.

## 🏆 Project Context
This application was built and submitted as part of the **Digital Heroes Trial Task**. It fulfills all mandatory criteria:
- Produces correct, genuinely useful output for real-world web developers.
- Contains the required Digital Heroes backlink attribution in the footer.
- Developed entirely on free tiers, costing ₹0 to build and deploy.

---
*Built with precision for creators.*
