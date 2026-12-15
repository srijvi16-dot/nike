# Premium Nike Shoes Informational Demo

A complete, responsive, bilingual informational sneaker guide built with HTML5, CSS3 and Vanilla JavaScript. This is a **demo concept only** and is not an official Nike website or authorized retailer. It does not sell products or display prices.

## Run locally

Open `index.html` directly in a modern browser. No build step or package installation is required.

## Project structure

- `index.html` — semantic page structure and all 15 sections
- `css/style.css` — responsive design, glassmorphism, motion and mobile styles
- `js/products.js` — centralized product, category and image registry
- `js/translations.js` — centralized English/Bangla translations
- `js/script.js` — rendering, filters, search, language, modal and other informational interactions
- `assets/images/` and `assets/icons/` — optional local image/icon folders

## Replace demo images

All demo image URLs are centralized in `js/products.js`.

1. Open `js/products.js`.
2. Change a product's `image` URL.
3. Refresh `index.html`.

The hero and offer images are controlled by `HERO_IMAGE` and the product ID used in `script.js`. Category images are in `CATEGORY_DATA`.

For local images, place files inside `assets/images/...` and use paths such as `assets/images/running/my-shoe.jpg`.

## Add a product

Add a new object to the `PRODUCTS` array in `js/products.js`. Include:

```js
{
  id: 'p25',
  name: 'My Shoe',
  category: 'running',
  gender: 'men',
  collection: 'running',
  badge: 'New',
  original: 18000,
  rating: 4.8,
  sizes: ['40', '41', '42'],
  image: 'assets/images/running/my-shoe.jpg',
  new: true
}
```

Then add a translation key in `js/translations.js` for the product name and map it in `productNameKeys` inside `js/script.js`. If no translation key is provided, the English `name` remains visible.

## Language switching

The EN / বাংলা button switches the entire interface instantly. The selected language is saved in `localStorage`.

## Stored preferences

The selected language is stored in browser `localStorage`. Clear site storage to reset the demo.

## Demo notice

All products and testimonials are demo content. No checkout, payment, prices or official Nike affiliation are represented.
