# MarketPulse — MERN B2B Sales & Marketing Intelligence

Runnable educational starter aligned to the supplied project brief. Built with MongoDB, Express, React and Node.js.

## Requirements
- Node.js 18+
- MongoDB local service or MongoDB Atlas URI

## Run on macOS
1. Unzip and open Terminal inside `marketpulse-mern`.
2. Copy `backend/.env.example` to `backend/.env`.
3. Set `MONGODB_URI` and a long random `JWT_SECRET` in `backend/.env`.
4. Install: `npm install` then `npm run install:all`.
5. Start MongoDB, then run `npm run dev`.
6. Open http://localhost:5173. API health: http://localhost:5000/api/health.

## Create first Admin
The first registered account automatically becomes Admin. Later public registrations become Sales Representatives, so users cannot self-assign privileged roles.

```bash
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d '{"name":"MarketPulse Admin","email":"admin@marketpulse.dev","password":"MarketPulse123"}'
```
Sign in using that email/password. The login form shows these values as editable examples; they are not pre-created credentials.

## Main APIs
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `PATCH /api/auth/password`
- `GET|POST /api/companies`, `PATCH|DELETE /api/companies/:id`
- `GET|POST /api/contacts`, `/api/leads`, `/api/campaigns`, `/api/tasks`
- `POST|GET /api/activities`
- `GET /api/notifications`, `PATCH /api/notifications/:id/read`
- `GET /api/analytics/dashboard`
- `GET /api/users`, `PATCH /api/users/:id/role` (Admin only)

## Buying intent rules
Home +5, Product +10, Pricing +20, Brochure download +15, Contact form +30. Company score capped at 100. A notification is created at 70+ points.

Example authenticated event:
```bash
curl -X POST http://localhost:5000/api/activities -H "Authorization: Bearer YOUR_TOKEN" -H "Content-Type: application/json" -d '{"company":"COMPANY_OBJECT_ID","visitorId":"demo-visitor-1","eventType":"pricing","page":"/pricing","sessionId":"demo-session"}'
```

## Scope notes
This is a working first implementation, not a production-ready commercial SaaS. It includes authentication, core MongoDB models, CRUD APIs and screens for companies/contacts/leads/campaigns/tasks, activity capture, rule-based intent scoring, dashboard aggregations, and notification list. The separate public demo ERP tracking site, anonymous visitor-to-company resolution, full user-management UI, detailed campaign targeting workflow, Socket.IO client subscriptions, and comprehensive automated tests are follow-up work. Intent scoring is deterministic rules, not machine learning or AI. Review record-level authorization, validation, audit logging, token storage, and production security before deployment.
