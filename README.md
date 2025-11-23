# I, Saras Website - React/TypeScript

Converted the original HTML site to React + TypeScript. Took me a couple days to get everything working properly.

## Live Demo

https://your-username.github.io/isaras-website (update this with your actual URL)

## Quick Start

Make sure you have Node.js installed (18+ should work fine).

```bash
npm install
npm run dev
```

Open http://localhost:5173 and you should see it running.

## Tech Used

- React 18
- TypeScript
- GSAP for animations (ScrollTrigger plugin)
- React Router for routing
- Tailwind CSS
- Vite (build tool)

## Project Structure

```
src/
├── components/     # All the reusable components
│   ├── FeatureCard.tsx
│   ├── PricingCard.tsx  
│   ├── StepCard.tsx
│   ├── TestimonialCard.tsx
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── ... other section components
├── pages/          # Main pages
│   ├── HomePage.tsx
│   ├── AboutUsPage.tsx
│   └── TermsAndConditionsPage.tsx
├── hooks/          # Custom hooks
│   └── useScrollAnimation.ts
├── types/          # TypeScript types
│   └── index.ts
└── assets/         # CSS and images
```

## Features

- Responsive design (works on mobile/tablet/desktop)
- Scroll animations using GSAP
- Dark mode support
- Testimonials carousel (auto-rotates every 4 seconds)
- FAQ accordion
- Stack cards in How It Works section (sticky positioning)
- Pricing cards

## Development

Just run `npm run dev` and start coding. The dev server has hot reload so changes show up immediately.

For building:
```bash
npm run build
```

This creates the `dist` folder with production build.

## Deployment

### GitHub Pages

1. Update `vite.config.ts`:
```ts
export default defineConfig({
  base: '/isaras-website/',  // your repo name
  // ... rest of config
})
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Add to package.json scripts:
```json
"deploy": "npm run build && gh-pages -d dist"
```

4. Deploy:
```bash
npm run deploy
```

Or use Vercel/Netlify - just connect your GitHub repo and it auto-deploys.

## Component Structure

Main sections are in `components/`:
- Hero - landing section
- FeaturesSection - features grid
- HowItWorksSection - step cards with sticky scroll
- TestimonialsSection - carousel
- PricingSection - pricing plans
- FAQSection - accordion
- etc.

Reusable card components:
- FeatureCard
- PricingCard  
- StepCard
- TestimonialCard

## TypeScript

All types are in `src/types/index.ts`. Tried to avoid using `any` types. Components have proper prop types defined.

Main interfaces:
- Testimonial
- Feature
- Step
- PricingPlan
- FAQItem

## State Management

Using React hooks:
- `useState` for local state (like active FAQ item, carousel index)
- `useRef` for DOM refs and GSAP animations
- `useEffect` for side effects

Custom hook `useScrollAnimation` handles the GSAP scroll animations. Just pass it delay/direction and it returns a ref to attach to elements.

## Styling

Mostly Tailwind CSS classes. Some custom CSS in `src/assets/main.css` for things like stack cards positioning.

Responsive breakpoints:
- sm: 640px
- md: 768px  
- lg: 1024px
- xl: 1280px

## Notes

- GSAP ScrollTrigger handles all scroll animations
- Stack cards use CSS `position: sticky` with `top: calc(var(--spacing) * 28)`
- Testimonials auto-rotate using setInterval
- FAQ accordion uses GSAP for smooth open/close animations

## Issues

If you see any bugs or want to add features, feel free to open an issue or PR.

## License

MIT License
