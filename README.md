# ForgeFit

A responsive gym concept for Olongapo City, Philippines, built with React 19, Vite and plain CSS.

![ForgeFit desktop homepage](docs/desktop.jpg)

[Mobile preview](docs/mobile.jpg) · [Existing live demo](https://forgefit-muscle-fitness-center.vercel.app/) (may show an earlier version)

## Design and implementation

Visitors can tour the gym, compare six membership options in Philippine pesos and prepare a plan-specific inquiry. The desktop layout keeps plan prices aligned for comparison. On phones each offer stacks in reading order.

The hero pairs the original ForgeFit photography with locally hosted Barlow Condensed and Inter. The manual gallery, keyboard-friendly navigation and native membership dialog support reduced motion and keyboard use.

## Run locally

Use Node.js 22.13+ or a current LTS release and npm.

```sh
npm ci
npm run dev
```

## Verify

```sh
npm run lint
node --test inquiry.test.js
npm run build
npm run preview
```

Check the layout from 320px to widescreen. Open the mobile menu, navigate to each section, cycle the photos in both directions and open each plan. Check that Escape restores focus and invalid submissions stay in the form.

## Portfolio scope

Both inquiry forms prepare a draft in the visitor's email client. The visitor reviews and sends it. The site has no database, payment processing or server-side delivery. The destination is set in `src/components/inquiry.js`.

Confirm contact details, operating hours, rates, branch names, gym statistics and image usage rights before commercial use.

© Prince Mclein Gonzales
