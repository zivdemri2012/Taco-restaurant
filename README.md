# La Restarunta De Maya

A website for **La Restarunta De Maya**, a fictional Spanish restaurant. Built with React 19 and Vite.

## Sections

- **Hero**: full-screen paella photo, live open/closed indicator (Barcelona time), calls to action
- **Menu**: tapas, mains, desserts and drinks with category filters, prices in euros
- **About Us**: the restaurant's identity and approach
- **Gallery**: responsive photo grid with a keyboard-accessible lightbox
- **Reservations**: validated booking form (**demo only**: nothing is sent or stored)
- **Contact**: placeholder address/phone/email, opening hours, map placeholder, social links

## Running locally

```bash
npm install
npm run dev      # development server
npm run build    # production build in dist/
npm run preview  # serve the production build
npm run lint     # oxlint
npm run publish  # build and copy the site to the repo root for GitHub Pages
```

## Deploying

GitHub Pages serves the repo root of `main` (Settings → Pages → Deploy from a branch).
The source entry is `src/index.html`; the root `index.html`, `assets/` and `favicon.svg` are
build output. After changing the site, run `npm run publish`, then commit and push.

## Before going live

- Replace the placeholder contact details in `src/data/site.js`
- Connect the reservation form to a real booking backend (`src/components/Reservations.jsx`)
- Swap the map placeholder for an embedded map once the address is final

## Credits

Photos are from Wikimedia Commons under Creative Commons licenses. Full attribution is in `src/data/credits.json` and is shown on the site under **Photo credits** in the footer.
