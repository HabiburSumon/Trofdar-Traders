# System Patterns

## Architecture
- Static single-page website
- No build-time framework (vanilla JS)
- Vite for development server and optimized builds
- Tailwind CSS v4 with @tailwindcss/vite plugin

## Key Technical Decisions
1. **No React/Framework**: Chose vanilla JS for maximum performance and minimal bundle size
2. **Tailwind CSS v4**: Using new `@theme` directive for custom colors
3. **Custom i18n**: Simple `data-i18n` attribute-based translation system (no heavy library)
4. **Images from Unsplash**: Using external CDN images to keep build lightweight
5. **WhatsApp Integration**: All "Buy" buttons and contact form redirect to WhatsApp

## Component Structure
- `index.html` - Single HTML file with all sections
- `src/main.js` - Main JS entry (i18n init, menu, scroll, form handling)
- `src/i18n.js` - Translation dictionaries and language switching logic
- `src/style.css` - Tailwind imports and custom CSS