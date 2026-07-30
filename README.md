# Ali Shozab — Portfolio (Next.js)

A personal portfolio built with the Next.js App Router.

## Structure

```
app/
  layout.js      Root layout, fonts, metadata
  page.js         Composes all sections
  globals.css     Design system + all page styles
components/
  Nav.js
  Hero.js
  About.js
  Education.js
  Skills.js
  Projects.js      Includes the ShopSense gallery + Real Estate Web App card
  Contact.js
  Footer.js
lib/
  projectImages.js Base64-embedded ShopSense screenshots
```

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build for production

```bash
npm run build
npm start
```

## Notes

- ShopSense project screenshots are embedded as base64 data URIs in
  `lib/projectImages.js`, so no external image files are needed.
- Update the LinkedIn link in `components/Contact.js` once you have the URL.
