# Meridian Customer Portal

The customer self-service portal for **Meridian Industries**, a North American
contract manufacturer of precision-machined components. The portal lets
customer engineering and procurement teams manage their accounts, track open
orders, upload compliance documentation, and submit support requests.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- SQLite (development) / PostgreSQL (production)
- JWT-based session management

## Getting started

```bash
npm install
npm run dev
```

The development server runs on http://localhost:3000.

## Project structure

```
src/
  app/                   Next.js App Router pages and API routes
  lib/                   Database and session helpers
  styles/                Tailwind globals
config/                  Service configuration (AWS, etc.)
```

## Environments

| Environment | URL                                     |
| ----------- | --------------------------------------- |
| Production  | portal.meridian-industries.example      |
| Staging     | portal-staging.meridian-industries.dev  |

## Owners

- Engineering: Platform Engineering team
- Security: Application Security
- Product: Customer Experience

