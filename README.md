# ShopNest — React E-Commerce Storefront

A responsive online storefront built with React, Vite, React Router, Context API and the Fake Store API.

## Features
- Product catalogue fetched from `https://fakestoreapi.com/products`
- Loading, error and retry states
- Product details at `/product/:id`
- Search by title, category filtering and price sorting
- Shopping cart with add, remove, increase and decrease quantity
- Live cart badge and calculated totals
- Cart saved in `localStorage`
- Empty-cart message and custom 404 page
- Responsive layout for mobile, tablet and desktop

## Tech stack
- HTML5
- CSS3
- JavaScript (ES6+)
- React functional components and hooks
- React Router
- Context API
- Fake Store API

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP and open the project folder in a terminal.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the local URL printed by Vite (usually `http://localhost:5173`).

Create a production build with `npm run build`.

## Deploy
Push the project to a public GitHub repository. Import that repository into Vercel or Netlify. Use:
- Build command: `npm run build`
- Output directory: `dist`

## Suggested meaningful commit history
Make commits as you complete each feature rather than uploading everything in one commit. Example:
1. Set up Vite and React project
2. Add global styles and responsive layout
3. Create navbar and footer
4. Fetch products from Fake Store API
5. Add product card component
6. Add product listing page
7. Add category filter
8. Add product search
9. Add price sorting
10. Add product details route
11. Create cart context
12. Add cart quantity and remove actions
13. Persist cart in localStorage
14. Add empty cart and not-found pages
15. Update README and deployment settings

## AI usage note
AI assistance was used to help scaffold the project, explain React patterns, and debug/organize the code. Review every file, customize the design, and make sure you can explain the components, hooks, API calls, routing and cart calculations during your viva.

## Before submission
- [ ] Run `npm install` and `npm run build`
- [ ] Test search, category, sort and product details
- [ ] Test add/remove/increase/decrease cart actions
- [ ] Refresh the cart page and confirm it persists
- [ ] Check the site at mobile and desktop widths
- [ ] Add your own mobile and desktop screenshots to this README
- [ ] Push at least 12 meaningful commits to GitHub
- [ ] Deploy to Vercel or Netlify and add your live URL here
