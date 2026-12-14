# GlowiFy – React Frontend

Skincare website ka frontend (React + Vite + React Router), Figma design ke mutabiq.

## Chalane ka tareeqa

1. Apne computer par **Node.js** install karein (version 18 ya naya): https://nodejs.org
2. Yeh folder unzip karein aur VS Code mein kholein.
3. Terminal mein yeh commands chalayein:

```bash
npm install
npm run dev
```

4. Browser mein `http://localhost:5173` kholein.

Website ko host karne ke liye `npm run build` chalayein. Tayyar files `dist/` folder mein ban jayengi.

## Pages (routes)

| Page | URL |
|---|---|
| Login | `/login` |
| Home | `/` |
| Cleanser / Serums / Moisturizer | `/category/cleanser`, `/category/serums`, `/category/moisturizer` |
| Add to Cart | `/cart` |
| Checkout | `/checkout` |
| Order Confirmed | `/order-confirmed` |

## Kya kaam karta hai

- Header ki basket, **Add to Cart** aur **Shop Now** se product cart mein jata hai aur Cart page khulta hai.
- Cart mein quantity **+ / −**, Remove, subtotal aur total khud calculate hote hain. Rs. 3,000 se zyada par delivery free hai, warna Rs. 250.
- Page refresh karne par bhi cart yaad rehta hai (localStorage).
- Checkout form validation: naam, email, Pakistani mobile number (03XXXXXXXXX), address, aur Card ya Cash on Delivery.
- Mobile aur tablet par bhi design theek dikhta hai.

## Images kaise lagayein

Photos `public/images/` folder mein rakhein. Har file ka naam `public/images/IMAGES-YAHAN-RAKHEIN.txt` mein likha hai.
Figma mein image select karein, phir right panel mein **Export → JPG** karein aur usi naam se save karein.
Jab tak image na ho, us jagah pink placeholder dikhega.

## Kahan kya badlein

- **Products, price, naam:** `src/data/products.js`
- **Colors aur fonts:** `src/styles.css` ke shuru mein `:root`
- **Pages:** `src/pages/`
- **Header, Footer, Product Card:** `src/components/`
- **Cart logic:** `src/context/CartContext.jsx`

## Backend jorna (agla qadam)

Abhi login aur order sirf frontend par hain. Code mein `TODO` comments wahan lage hain jahan apni API call lagani hai:
- `src/pages/Login.jsx` (sign in)
- `src/pages/Checkout.jsx` (order bhejna)
