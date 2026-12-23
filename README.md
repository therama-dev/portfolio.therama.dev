# portfolio.therama.dev

Personal developer portfolio website for Rama Subba Reddy, showcasing work experience, enterprise projects, technical skills, and contact options.

**Live Site:** [https://portfolio.therama.dev](https://portfolio.therama.dev)

## Tech Stack

- **Framework:** React 19, TypeScript, Vite
- **Styling & UI:** Tailwind CSS, shadcn/ui (Radix UI), Lucide React
- **Routing & State:** React Router DOM, TanStack React Query
- **Deployment:** Cloudflare Workers static assets (via GitHub Actions)

## Features

- **Hero & Navigation:** Fixed responsive navbar with smooth section scrolling and resume download.
- **About & Skills:** Overview and categorized technology badges.
- **Work Experience:** Interactive tabbed timeline covering roles and key deliverables.
- **Projects Showcase:** Featured and additional project cards with technology tags and demo/repository status.
- **Contact Section:** Contact details, resume download, and a contact form backed by `https://api.therama.dev/functions/v1/send-contact-email`.
- **Dynamic Social Links:** Footer links fetched from `https://apps-api.therama.dev/v1/social-links` (configurable via `VITE_APPS_API_URL`) with static fallbacks.

## Getting Started

### Prerequisites

- Node.js (v20 recommended)
- npm (or bun)

### Installation

```bash
git clone https://github.com/therama-dev/portfolio.therama.dev.git
cd portfolio.therama.dev
npm install
```

### Environment Variables

Optionally configure the public social links API base URL (defaults to `https://apps-api.therama.dev`):

```env
VITE_APPS_API_URL=https://apps-api.therama.dev
```

### Development & Build

```bash
# Start development server (port 8080)
npm run dev

# Lint the codebase
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
portfolio.therama.dev/
├── .github/workflows/   # GitHub Actions deployment workflow (Cloudflare Workers)
├── public/              # Static assets (favicon, og images, robots.txt)
├── src/
│   ├── components/      # Portfolio sections and shadcn/ui components
│   ├── hooks/           # Custom React hooks (useSocialLinks, use-mobile, use-toast)
│   ├── lib/             # API client (staticApi.ts) and utilities
│   ├── pages/           # Route pages (Index, NotFound)
│   ├── App.tsx          # App router and providers
│   └── main.tsx         # Entry point
├── index.html           # HTML template and metadata
├── tailwind.config.ts   # Tailwind CSS configuration
└── vite.config.ts       # Vite configuration
```

## Deployment

Pushes to `main` (or manual `workflow_dispatch` triggers) run `.github/workflows/deploy.yml`, which builds the site and
deploys `dist/` as the `portfolio-therama-dev` Cloudflare Worker (`wrangler.jsonc`), served at
`portfolio.therama.dev`. It needs the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets.

## License

MIT (as specified in `package.json`).
