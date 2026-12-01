# Syntax Heal Portfolio

A dark, responsive React portfolio built with Vite, JavaScript, GSAP, Lenis and Three.js.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in your terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite.

## Production build
`npm run build`

## Customize
- Personal details and portfolio content: `src/components/PortfolioContent.jsx`
- Brand colors: `src/styles/tokens.css`
- Layout and responsive styling: `src/styles/`
- GSAP + Lenis effects: `src/lib/animations.js`
- Three.js background: `src/components/ThreeScene.jsx`

## Notes
- The hero portrait is an abstract monogram treatment, not a stock portrait. Replace the `.portrait-card` content in `PortfolioContent.jsx` with your own image when ready.
- The contact form uses a `mailto:` action and opens the visitor's email app; connect a backend or form service for production submissions.
- Social URLs are placeholders.
