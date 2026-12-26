# AYIGIRI Store

**Divine by Her. Designed for You.**

Responsive static storefront foundation with a product catalog, search/filter/sort, session cart, WhatsApp order-request flow, browser-based virtual earring try-on, care/shipping/privacy pages and a catalog JSON editor.

## Run locally
Open the project through a local static server (recommended) or deploy the repository root to a static host. Camera access generally requires HTTPS or localhost; opening the HTML file directly may not allow camera access.

## Configure WhatsApp ordering
Edit `config.js` and set `whatsappNumber` to AYIGIRI's full international number using digits only (country code + number, no plus sign or spaces).

## Manage products
Edit `catalog/products.json` directly, or use `admin.html` to validate and download a revised JSON file. The editor is a local file helper, **not** an authenticated hosted admin dashboard. Commit the updated file to publish changes.

Product example:
```json
{
  "id": "earring-001",
  "name": "AYIGIRI statement earrings",
  "category": "Earrings",
  "price": 18.00,
  "description": "A short product description.",
  "image": "https://example.com/product-photo.jpg",
  "tryOnImage": "https://example.com/earring-transparent.png",
  "active": true
}
```
Supported categories: Bangles, Earrings, Necklaces, Gift Sets, Other. Use unique IDs and publicly accessible HTTPS image URLs.

## Virtual try-on
- Open `tryon.html?product=PRODUCT_ID` for an active product whose category is exactly `Earrings`.
- The storefront displays **Try it virtually** only when that earring has a `tryOnImage` value.
- `tryOnImage` must be a transparent-background PNG (or compatible transparent image) showing the earring cutout, preferably front-facing and cropped closely. The same asset is currently positioned at both detected ear-side landmarks.
- Uses MediaPipe Face Landmarker in the browser with JavaScript Canvas. No LLM, Python server, AYIGIRI image upload endpoint or customer-photo storage is used.
- Customers can use the camera or choose a photo. Camera access requires permission and a secure context (HTTPS or localhost). Face tracking/model files load from Google's MediaPipe model hosting and jsDelivr; an internet connection is required.
- The preview is a visual approximation, not a guarantee of exact scale, fit or placement. Test and calibrate with actual product cutouts and a range of devices before promoting it as a finished fitting tool.
- Only one earring product is previewed at a time. Customer images are processed locally in the browser and are not sent to AYIGIRI by this feature.

## Checkout status
Orders are requests sent by the customer through WhatsApp. AYIGIRI confirms availability, shipping, final price and payment manually. There is no online payment processing in this version. Never request or send card numbers, CVV or passwords through WhatsApp.

## Before launch
- Add real catalog products and transparent earring try-on assets.
- Test camera permission, photo upload, overlay alignment, mobile browsers and accessibility.
- Review shipping, returns and privacy wording for actual business operations and sales regions.
- Configure hosting and a custom domain.
- Perform security and production-readiness checks.

## Known limitations
This remains a static storefront. There is no server-backed admin, shared inventory/order database, authenticated staff portal or online payment integration. The virtual try-on is an early visual preview and requires product-asset calibration and real-device QA before public promotion.
