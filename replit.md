# Cosmetics Marketplace

A multi-vendor cosmetics e-commerce platform built as a full-stack TypeScript application.

## Stack

- **Frontend**: React 18 + Vite + Wouter (routing) + TanStack Query + Tailwind CSS + shadcn/ui + Framer Motion
- **Backend**: Express + Node.js (tsx for dev)
- **Database**: PostgreSQL via Drizzle ORM (`pg` driver — `node-postgres`)
- **Shared**: `shared/schema.ts` (Drizzle tables + Zod schemas) and `shared/routes.ts` (typed API contract)

## Project Structure

```
shared/
  schema.ts          # Drizzle tables, relations, insert schemas, types
  routes.ts          # Typed API contract (paths, input/response schemas)

server/
  db.ts              # Drizzle client (node-postgres Pool)
  storage.ts         # IStorage interface + DatabaseStorage implementation
  routes.ts          # Express route handlers
  index.ts           # Express bootstrap + Vite SSR setup
  vite.ts / static.ts

client/src/
  App.tsx            # Wouter router
  pages/             # Home, Shop, ProductDetails, Cart, VendorDashboard, Auth
  components/        # Layout (nav + footer), ProductCard, ui/ (shadcn)
  hooks/             # use-products, use-cart, use-vendors, use-toast
  lib/queryClient.ts # Default fetcher for TanStack Query
  index.css          # Pastel rose/cream/gold theme tokens

script/
  seed.ts            # Idempotent DB seed (categories, vendors, 8 products)
  build.ts           # Production build script
```

## Data Model

- **users**: customer / vendor / admin roles
- **vendors**: linked to users, brand info
- **categories**: skincare, makeup, fragrance, hair care
- **products**: vendor + category, price, stock, ingredients, howToUse, isFeatured
- **cartItems**: per-user cart entries
- **orders / orderItems**: order history with priceAtPurchase snapshot

## API

Defined in `shared/routes.ts` and implemented in `server/routes.ts`:
- `GET/POST /api/products`, `GET /api/products/:id`
- `GET /api/vendors`, `GET /api/vendors/:id`
- `GET /api/categories`
- `GET/POST/DELETE /api/cart` (currently uses mock userId=1 — auth pending)

## Design

Pastel/elegant cosmetics theme:
- Background: soft cream
- Primary: muted rose
- Secondary: peach
- Accent: gold/bronze
- Display font: Playfair Display
- Body font: Lato

Brand logo at `attached_assets/logo_1766155049462.png`, imported via `@assets/...`.

## Workflows

- `Start application` runs `npm run dev` (Express + Vite on port 5000).

## Setup Commands

- `npm run db:push -- --force` — push schema changes to database
- `npx tsx script/seed.ts` — seed sample data (idempotent; skips if categories already exist)

## Status

MVP is functional end-to-end:
- Home, Shop (with category/brand filters), Product Detail, Cart, Vendor Dashboard, Auth pages render
- Add-to-cart and remove-from-cart work through the API
- Database is seeded with 4 categories, 2 vendors, and 8 products

## Known Follow-Ups

- Replace mock `userId=1` in cart routes with real Replit Auth session
- Auth page form is currently UI-only (no backend integration)
- Checkout button on cart is placeholder (no payment processing yet)
- Vendor dashboard uses hard-coded `VENDOR_ID = 1`
