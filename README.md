# WasaaChat Website

A modern, CMS-driven marketing website for WasaaChat built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **CMS-Driven Content**: All page content managed through JSON files in `/cms` directory
- **Modern Stack**: Next.js 15 with App Router, TypeScript, and Tailwind CSS
- **Responsive Design**: Mobile-first approach with full responsive layouts
- **SEO Optimized**: Dynamic metadata, OpenGraph tags, and semantic HTML
- **Performance**: Server Components, optimized images, and code splitting
- **Type Safe**: Full TypeScript support with proper type definitions

## Project Structure

```
wasaa-chat-web/
├── app/                      # Next.js App Router pages
│   ├── product/             # Product feature pages
│   ├── resources/           # Blog, guides, case studies
│   ├── company/             # Company pages
│   ├── legal/               # Legal pages
│   └── ...
├── components/              # Reusable React components
│   ├── Hero.tsx
│   ├── FeatureGrid.tsx
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── ...
├── cms/                     # CMS content files
│   ├── pages.json
│   ├── navigation.json
│   ├── blog.json
│   ├── guides.json
│   └── case-studies.json
├── lib/                     # Utilities and services
│   ├── cms.ts              # CMS data access layer
│   └── utils.ts
└── types/                   # TypeScript type definitions
    └── cms.ts
```

## Getting Started

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

Build for production:

```bash
npm run build
```

Start production server:

```bash
npm start
```

## Content Management

All content is managed through JSON files in the `/cms` directory.

### Section Types

Available section types in page content:

- `hero`: Hero section with headline, subheadline, and CTAs
- `features`: Grid of features with title, description, and optional links
- `content`: Simple content block with title and description
- `cta`: Call-to-action section with message and button

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Configure environment variables
4. Deploy

The project is optimized for Vercel deployment with automatic builds and global CDN.

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)
