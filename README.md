# PRICE JO

Bilingual Jordan food-price platform (Arabic / English), built with React, TypeScript, Vite and Recharts.

## Current stage

This is the frontend foundation. Displayed prices and chart values are illustrative demo data, not live or official market prices. The app clearly labels sample data and must not present it as verified market information.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
``

## Product scope

- Jordan only; Arabic and English.
- Wholesale and retail prices.
- Product category and search filters.
- Each future verified price record must include source, market/location, unit, observation date and verification timestamp.
- Live price feeds, admin data entry, authentication and database integration are not connected yet.

## Hosting

Cloudflare Pages build command: `npm run build`; output directory: `dist`.


## Cloudflare Pages

Production branch: `main`  
Build command: `npm run build`  
Output directory: `dist`
