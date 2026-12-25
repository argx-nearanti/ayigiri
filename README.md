# AYIGIRI

**Divine by Her. Designed for You.**

A clean restart for the AYIGIRI jewelry storefront.

## Current status
This repository currently contains a responsive, static brand landing page. It is a visual foundation, not a live e-commerce checkout.

## Brand palette
- Burgundy: `#451B2B`
- Antique gold: `#C6A46B`
- Ivory: `#F5EFE5`
- Charcoal: `#292323`

## Project direction
1. Build and maintain the product catalog.
2. Add product detail pages, search, filters and cart.
3. Integrate an eligible online payment provider using server-side payment creation and verification. Never collect or store raw card numbers or CVV in this app.
4. Add customer-friendly policies, jewelry care and the NFC `/tap` landing experience.
5. Complete security, privacy, accessibility and checkout testing before launch.

## Local preview
Open `index.html` in a browser.

## Deployment
The GitHub Actions workflow publishes the repository root to GitHub Pages when Pages is configured to use GitHub Actions. Private-repository Pages availability depends on the GitHub plan and repository settings.

## Important
No payment credentials, customer records, or production secrets belong in this repository. Use server-side environment secrets when a backend is introduced.
