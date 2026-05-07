# Tech Context

## Technologies
- **HTML5** - Semantic markup
- **Tailwind CSS v4** - Utility-first CSS with @tailwindcss/vite
- **JavaScript ES6** - Modules, IntersectionObserver, passive events
- **Vite** - Dev server and build tool
- **Google Fonts** - Inter + Noto Sans Bengali

## Development Setup
```bash
npm install
npm run dev     # Start dev server
npm run build   # Production build
npm run preview # Preview production build
```

## Dependencies
- `vite` (dev)
- `tailwindcss` (dev)
- `@tailwindcss/vite` (dev)

## Performance Optimizations
- Lazy loading images (`loading="lazy"`)
- Passive scroll event listeners
- Minimal JavaScript (no heavy libraries)
- IntersectionObserver for scroll animations (native, performant)
- External images (no local image weight)
- Preconnected Google Fonts