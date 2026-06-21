# NiftyPaper Pro

A modern full-stack paper trading web application inspired by TradingView paper trading. Built with Next.js 15, React, Tailwind CSS, Prisma, PostgreSQL, NextAuth, TradingView Lightweight Charts, and a mock WebSocket market-data server.

## Features
- Email/password and Google OAuth authentication with secure NextAuth sessions.
- ₹1,00,000 initial virtual balance.
- Market and limit buy/sell orders with average price, realized P&L, unrealized P&L, cash accounting, positions, trades, and cancellable pending orders.
- Dashboard metrics, watchlist APIs, stock search by symbol/company, portfolio pages, order history, leaderboard, and admin reset API.
- Responsive fintech UI with light/dark mode and reusable components.
- Candlestick and volume charts with zoom/pan via TradingView Lightweight Charts.
- PostgreSQL schema, Prisma seed data, Docker Compose, and Vercel-ready configuration.

## Quick Start
```bash
cp .env.example .env
docker compose up -d db
npm install
npx prisma migrate dev
npm run prisma:seed
npm run dev
```

Optional mock WebSocket stream:
```bash
npm run ws
```

## API Overview
- `GET /api/stocks?q=rel` searches stocks; `GET /api/stocks?symbol=RELIANCE` also returns mock candles.
- `GET /api/portfolio` returns cash, holdings, portfolio value, and P&L.
- `GET|POST|DELETE /api/orders` lists, places, and cancels orders.
- `GET|POST|DELETE /api/watchlist` manages user watchlists.
- `GET /api/leaderboard` calculates rankings.
- `GET|POST /api/admin/users` lists users and resets portfolios.

## Deployment
1. Provision PostgreSQL and set `DATABASE_URL`.
2. Configure `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, and Google OAuth credentials in Vercel.
3. Run `npx prisma migrate deploy` during release.
4. Deploy the Next.js app to Vercel. Run the optional WebSocket mock service separately if needed.
