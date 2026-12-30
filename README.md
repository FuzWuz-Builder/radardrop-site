# RadarDrop

RadarDrop is a polished Next.js price-tracking interface starter.

## What is included
- Homepage and product search
- Dynamic product detail routes
- Sample price history charts
- Retailer comparison layout
- Buy/wait-style market signal (illustrative only)
- Deals and market overview pages
- Browser-local watchlist
- Responsive dark interface

## Important data note
The current catalogue is **sample/demo data** in `lib/products.js`. It is not live retailer pricing. The retailer names and prices are illustrative. Connect a legitimate product pricing API or retailer feed before publishing real price claims.

## Run locally
Install Node.js, then open a terminal in this folder and run:

```bash
npm install
npm run dev
```

Open http://localhost:3000

To test a production build:
```bash
npm run build
npm start
```

## Where to edit
- `app/page.js` — homepage
- `app/deals/page.js` — deals page
- `app/market/page.js` — market overview
- `app/watchlist/page.js` — watchlist
- `app/search/page.js` — search results
- `app/product/[id]/page.js` — reusable product detail page
- `lib/products.js` — sample product data
- `components/` — reusable UI components
- `app/globals.css` — all styling

## Publish with GitHub and Vercel
1. Create a new GitHub repository named `radardrop`.
2. Upload the **contents** of this folder (including `app`, `components`, `lib`, `package.json`, etc.) to the repository root.
3. Sign in to Vercel and import the `radardrop` GitHub repository.
4. Keep the detected framework as Next.js and deploy.
5. Vercel will give you a temporary website URL. You can connect a custom domain later in Vercel project settings.

GitHub stores your code; Vercel runs and hosts the Next.js website.

## Before real launch
- Choose a pricing provider with permission for commercial display and historical storage.
- Add API credentials as server-side environment variables in Vercel.
- Never commit real secrets or `.env.local` to GitHub.
- Store timestamped price observations in a database before building trustworthy long-term charts.
- Show the source and timestamp for each price, and clearly explain how market signals are calculated.
- Add appropriate privacy, terms and affiliate disclosures if applicable.
