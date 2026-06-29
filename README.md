# Maria C. Lima Studio | Portfolio

Maria C. Lima's web portfolio showcasing successful and inspired web design and development solutions. This portfolio features modern web development projects, animations, and interactive experiences.

This project has been migrated from Create React App to **Next.js** for improved SEO, performance, and modern web standards.

## 🚀 Tech Stack

- **Next.js 14+** - React framework with App Router
- **React 19** - UI library
- **GSAP** - Animation library
- **CSS3** - Styling
- **Google Fonts** - Typography (Open Sans, Aldrich)

## 📦 Installation

```bash
npm install
```

## 🛠️ Available Scripts

### `npm run dev`

Runs the app in development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will auto-reload when you make changes.

### `npm run build`

Builds the app for production to the `out` folder (static export).
Optimizes the build for the best performance.

### `npm start`

Starts the production server (requires `npm run build` first).

### `npm run export`

Alias for `npm run build` - creates a static export.

### `npm run deploy`

Deploys the static export to GitHub Pages.

## 🎯 SEO Features

This Next.js implementation includes:

- ✅ **Server-side rendering (SSR)** for better SEO
- ✅ **Static site generation (SSG)** for optimal performance
- ✅ **Metadata API** with comprehensive meta tags
- ✅ **Open Graph** tags for social media
- ✅ **Twitter Card** metadata
- ✅ **JSON-LD structured data** (Schema.org)
- ✅ **Automatic sitemap** generation
- ✅ **Robots.txt** configuration
- ✅ **Image optimization** with Next.js Image component
- ✅ **Google Analytics** integration
- ✅ **Google Search Console** verification

## 📁 Project Structure

```
mariaclima/
├── app/                    # Next.js App Router
│   ├── layout.jsx         # Root layout with metadata
│   ├── page.jsx           # Home page
│   ├── jsonld.jsx         # Structured data
│   ├── sitemap.js         # Sitemap generation
│   └── robots.js          # Robots.txt
├── src/
│   ├── sections/          # Page sections
│   ├── components/        # Reusable components
│   ├── assets/            # Images and static files
│   └── index.css          # Global styles
├── public/                # Static assets
└── next.config.js         # Next.js configuration
```

## 🌐 Deployment

The site is configured for static export and can be deployed to various hosting platforms.

### GitHub Pages (Current Setup)

```bash
npm run deploy
```

This automatically builds and deploys to GitHub Pages.

### Web Hosting (FTP/cPanel)

**Step 1: Build the static site**
```bash
npm run build
```

**Step 2: Locate the output**
The build creates a `/out` folder containing all static files.

**Step 3: Upload to web hosting**

Upload **all contents** from the `/out` folder to your web hosting's public directory:
- Common public directories: `public_html`, `www`, or `htdocs`
- Upload the **contents** of `/out`, not the folder itself

**Your root directory should look like:**
```
public_html/
├── index.html
├── _next/
├── sitemap.xml
├── robots.txt
└── site.webmanifest
```

**Upload methods:**
- **FTP/SFTP**: Use FileZilla, Cyberduck, or similar FTP client
- **cPanel File Manager**: Upload via web interface
- **SSH/Command Line**: Use `scp` or `rsync`

**⚠️ Do NOT upload:**
- `node_modules/`
- `src/`
- `.next/`
- `app/`
- Development files

### Other Hosting Options

- **Vercel**: Connect GitHub repo for automatic deployments
- **Netlify**: Drag and drop `/out` folder or connect GitHub
- **AWS S3**: Upload `/out` contents to S3 bucket
- **Any static hosting**: Upload `/out` contents

## 📝 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [GSAP Documentation](https://greensock.com/docs/)
