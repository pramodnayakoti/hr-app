# HR Application - Development Guide

## Project Purpose

Comprehensive HR application for job postings, applicant tracking, interview scheduling, and employee management. Built for non-technical HR teams.

## Key Principles

1. **Simplicity first**: Inline editing, minimal forms, clear workflows
2. **Local-first**: SQLite database, shareable code, no cloud dependencies
3. **User-centric**: Designed for HR teams, not developers
4. **Phased delivery**: MVP first, features second
5. **No comments**: Code is self-explanatory; comment only WHY, not WHAT

## Tech Stack

- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: SQLite (local file)
- **Launcher**: start.bat for Windows

## Project Structure

```
hr-app/
├── server/           # Express API (port 3001)
├── client/           # React app (port 5173)
├── data/             # SQLite database (auto-created)
└── Documentation/    # README, QUICKSTART, PROJECT_SUMMARY
```

## Common Commands

```bash
npm run dev              # Start both servers
npm run server           # Backend only
npm run client           # Frontend only
npm run build:client     # Production build
```

## Adding Features

### New Job Status
1. Update database schema in `server/db.js`: `CHECK(status IN (...))`
2. Add option in `JobBoard.jsx` dropdown
3. Update `getStatusColor()` helper for color coding

### New Applicant Status
1. Update schema: `applicants` table status enum
2. Update `ApplicantPipeline.jsx` select options
3. Update status workflow validation (if needed)

### New Report
1. Add endpoint in `server/index.js` under `/api/reports/`
2. Create page in `client/src/pages/` or add section to Dashboard
3. Add navigation link in `App.jsx`

## Database Changes

All schema modifications go in `server/db.js` inside the `db.serialize()` block. Changes are auto-applied on startup if tables don't exist. To apply migration to existing database:

```bash
# Option 1: Delete and recreate
rm data/hr.db
npm run dev

# Option 2: Manually alter (careful with production data)
sqlite3 data/hr.db "ALTER TABLE ..."
```

## API Design

- RESTful endpoints (`/api/resource/:id`)
- JSON request/response bodies
- UUID for all primary keys
- Timestamps in ISO-8601 format
- HTTP status codes: 200, 201, 404, 500

## React Components

- One page = one component file in `client/src/pages/`
- Use `useState` for local state
- Use `useEffect` for data fetching
- Use `axios` for API calls
- Tailwind classes for styling (no custom CSS)

## Styling

- Use Tailwind utility classes
- Predefined badges: `.badge-blue`, `.badge-green`, `.badge-red`, `.badge-yellow`
- Predefined buttons: `.button-primary`, `.button-secondary`, `.button-danger`
- Responsive grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`

## Testing

Before marking complete:
1. ✅ Run `npm run dev` without errors
2. ✅ API health: `curl http://localhost:3001/api/health`
3. ✅ Can add job, applicant, interview in UI
4. ✅ Dashboard loads with mock data
5. ✅ No console errors in browser DevTools

## Deployment

### Local (Phase 1)
- User runs: `start.bat` or `npm run dev`
- Data auto-persists in `data/hr.db`

### Cloud (Phase 2+)
- Switch SQLite to PostgreSQL in `server/db.js`
- Add authentication middleware
- Deploy to Heroku/Vercel/AWS

## Sharing with Others

1. Remove `node_modules/` and `data/hr.db`
2. Create ZIP file (~3-5 MB)
3. Recipients: Extract → `npm install` → `npm run dev`

## Known Limitations (Phase 1)

- ⚠️ No authentication (assume local/trusted)
- ⚠️ Single database file (no multi-tenant)
- ⚠️ No file uploads (use external resume URLs)
- ⚠️ No real-time updates (manual refresh)
- ⚠️ No email notifications (Phase 2+)

## Phase Roadmap

### Phase 1: Core ATS ✅
- Job postings, applicant tracking, interview scheduling, dashboard

### Phase 2: Onboarding
- Approval workflow, employee record creation, role-based access

### Phase 3: Employee Management
- Leave tracking, self-service portal, advanced reporting

## File Modification Notes

- **server/index.js**: Add endpoints here (keep clean with modular structure)
- **server/db.js**: Schema changes, helper functions
- **client/src/App.jsx**: Navigation links, layout
- **client/src/pages/**: One page = one feature
- **client/src/index.css**: Tailwind imports, global styles

## Environment Variables (Future)

When adding auth or cloud features:

```
DATABASE_URL=postgresql://...
API_PORT=3001
FRONTEND_URL=http://localhost:5173
JWT_SECRET=...
```

Create `.env.example` with blank values for distribution.

## Performance Targets

- Page load: < 2s
- API response: < 200ms
- Bundle size: < 500KB gzipped
- Database query: < 100ms

## Security Checklist

- ✅ SQL injection: Using parameterized queries
- ✅ XSS: React auto-escapes output
- ✅ CSRF: No forms (SPA)
- ⚠️ Auth: Not implemented (Phase 2)
- ⚠️ HTTPS: Only for production

## Debugging

```bash
# Backend logs
node server/index.js

# Frontend logs
# Open DevTools: F12 → Console tab

# Database inspection
sqlite3 data/hr.db
> SELECT * FROM jobs;
> .schema
```

## Code Review Checklist

- [ ] Tests pass (no errors in console/terminal)
- [ ] No console warnings in browser
- [ ] API responds with valid JSON
- [ ] Database changes backwards compatible
- [ ] UI works on mobile (responsive)
- [ ] No hardcoded values (use env vars)
- [ ] Comments only for non-obvious WHY

---

**Last Updated**: June 2026  
**Maintained by**: Development Team  
**Questions**: Contact Pramod
