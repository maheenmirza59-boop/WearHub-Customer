# WearHub Fashion — customer frontend
Open this folder in VS Code. Install Node.js 20+; run `npm install` then `npm run dev`. Open the localhost URL shown in terminal. No admin pages. React + Vite is the frontend portion of MERN; Express, MongoDB and AI services are not included. All data is local demo data. Do not enter real passwords or personal information.

## Add your images
Put your own JPG files in public/images. No images are supplied. Use hero.jpg, women.jpg, men.jpg, kids.jpg, and women-1.jpg through women-6.jpg, men-1.jpg through men-6.jpg, kids-1.jpg through kids-6.jpg. Number order: Unstitched, Ready to Wear, Luxury, Winter, Summer, Western. Each group has six sample products, under your maximum of ten per group. Edit product names/prices in src/main.jsx. Missing images show placeholders. Recommended product image 800x1000, hero 1200x900. 

## Demo scope
Shopping, wishlist, local order history, wardrobe, planner, polls and account UI. Virtual try-on and visual search are previews only; actual AI, secure authentication, real orders, email verification, background removal and multi-user polls require backend integration. Recommendations and outfit bundles are sample rules. The original SRS uses Laravel/MySQL/FastAPI; this React frontend can be adapted to a MERN backend. 

## Source structure
- `src/main.jsx`: React entry point
- `src/App.jsx`: navigation and shared application state
- `src/pages/`: 22 JSX modules, including separate route entry files for Women, Men, Kids, Shop, Login, Register, Wishlist, Recommendations, VirtualTryOn and SnapAndShop. Related pages share reusable implementations.
- `src/components/Media.jsx`: image placeholder and upload components
- `src/data/catalog.js`: editable product catalog
- `src/hooks/useLocalStorage.js`: browser persistence
- `src/styles/global.css`: responsive styling

This is the React frontend of a planned MERN application, not a complete MERN backend. AI, authentication, payment and remote social features are not connected.
