# Velmoree - Premium Chocolate Brand Website

## Project Overview
Full-stack website for Velmoree, a premium chocolate brand. React + Vite frontend, Node.js + Express backend.

## Tech Stack
- **Frontend**: React 18 + Vite + React Router v6 + Axios
- **Backend**: Node.js + Express + CORS + dotenv
- **Dev**: concurrently (runs both client and server)

## Commands
```bash
npm install          # Install all dependencies (root)
npm run dev          # Start both client (5173) and server (3001)
npm run dev:client   # Vite dev server only
npm run dev:server   # Express server only
```

## API Endpoints
- `GET /api/health` - Health check
- `GET /api/products` - All products
- `GET /api/products/:id` - Single product
- `POST /api/contact` - Contact form submission

## Products
- Chocolate Powder
- Cocoa Powder
- Cocoa Butter
- Cocoa Mass
- 70% Dark Chocolates
- 80% Dark Chocolates
- 90% Dark Chocolates
- Ready-to-Make Chocolate Mix

## Environment
- Server port: 3001
- Vite dev server: 5173
- CORS allowed origin: http://localhost:5173

## Design
-  luxury aesthetic with espresso browns and gold accents
- Playfair Display for headings, DM Sans for body, Cormorant Garamond for accents
- CSS variables defined in globals.css

## Admin Page
- Users report
- Order report, status 

