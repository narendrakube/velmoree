# Velmoree

Premium Chocolate Brand Website — A full-stack application featuring a luxury dark-themed landing page, product catalog, and contact system.

## Tech Stack

- **Frontend**: React 18 + Vite + React Router v6 + Axios
- **Backend**: Node.js + Express + CORS
- **Dev**: concurrently for running both client and server

## Quick Start

```bash
# Install all dependencies
npm run install:all

# Start development (both client and server)
npm run dev
```

- **Client**: http://localhost:5173
- **Server**: http://localhost:3001

## Project Structure

```
velmoree/
├── client/              # React + Vite frontend
│   ├── src/
│   │   ├── components/  # UI components
│   │   ├── pages/       # Route pages
│   │   ├── hooks/       # Custom React hooks
│   │   └── styles/      # Global CSS
│   └── vite.config.js    # Vite configuration
├── server/               # Express backend
│   ├── data/           # Product data
│   └── index.js        # Express entry point
├── CLAUDE.md           # Project documentation
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/products` | All products |
| GET | `/api/products/:id` | Single product |
| POST | `/api/contact` | Contact form submission |

## Features

- Dark luxury aesthetic with espresso/gold color palette
- Animated hero section with scroll indicator
- Product showcase with hover effects
- Interactive dark chocolate intensity selector (70% → 90%)
- Scroll-reveal animations
- Responsive design
- Contact form with validation
- Professional testimonials section

## Design

- **Colors**: Deep espresso brown (#1A0A00), warm gold (#C8973A), cream accent (#F5ECD7)
- **Typography**: Playfair Display (headings), DM Sans (body), Cormorant Garamond (accents)
