# AYIGIRI Store

**Divine by Her. Designed for You.**

Responsive static storefront foundation with a product catalog, search/filter/sort, session cart, WhatsApp order-request flow, care/shipping/privacy pages and a catalog JSON editor.

## Run locally
Open `index.html` in a local static server (recommended) or deploy the repository root to a static host.

## Configure WhatsApp ordering
Edit `config.js` and set `whatsappNumber` to AYIGIRI's full international number using digits only (country code + number, no plus sign or spaces). Until configured, checkout intentionally does not open a WhatsApp order.

## Manage products
Edit `catalog/products.json` directly, or use `admin.html` to validate and download a revised JSON file. The editor is a local file helper, **not** an authenticated hosted admin dashboard. Commit the updated file to publish changes.

Product example:
```json
{
  "id": "bangle-set-001",
  "name": "Traditional thread bangles",
  "category": "Bangles",
  "price": 14.99,
  "description": "A short product description.",
  "image": "https://example.com/product-photo.jpg",
  "active": true
}
```
Supported categories: Bangles, Earrings, Necklaces, Gift Sets, Other. Use unique IDs and publicly accessible HTTPS image URLs.

## Checkout status
Orders are requests sent by the customer through WhatsApp. AYIGIRI confirms availability, shipping, final price and payment manually. There is no online payment processing in this version. Never request or send card numbers, CVV or passwords through WhatsApp.

## Before launch
- Set and test AYIGIRI's WhatsApp number in `config.js`.
- Replace sample/placeholder catalog data with real product photos, variants, prices and stock.
- Review shipping, returns and privacy wording for actual business operations and sales regions.
- Configure hosting and a custom domain.
- Perform accessibility, mobile, browser and security checks.

## Future work
A secure server-backed admin, shared inventory/order database, authenticated staff access, order notifications and a payment-provider adapter can be added later. Do not treat this static version as a production system for sensitive customer records.
