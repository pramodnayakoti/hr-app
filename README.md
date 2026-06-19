# HR Application - Comprehensive HR Management System

A full-stack web application for managing the complete HR lifecycle: job postings, applicant tracking, interview scheduling, employee onboarding, and leave management.

## 🎯 Features Overview

### Phase 1 ✅ (Current Release)
- **Job Board**: Post and manage job openings by department
- **Applicant Pipeline**: Track candidates through their journey (Applied → Screening → Interview → Selected/Rejected)
- **Interview Scheduler**: Schedule and track interviews (Phone, Video, In-person, Panel)
- **Management Dashboard**: Real-time analytics and reporting

### Phase 2 (Coming Soon)
- **Approval Workflow**: HR manager approval before employee record creation
- **Employee Records**: Auto-create employee profiles when candidate selected
- **Onboarding**: First-day setup and orientation tracking

### Phase 3 (Future)
- **Leave Management**: Employees request leave, managers approve
- **Advanced Reporting**: Department-wise hiring metrics, skills analysis

## 🚀 Quick Start (30 seconds)

### Option 1: One-Click Launch (Windows)
```bash
# Double-click start.bat in the project folder
# or from PowerShell:
.\start.bat
```

### Option 2: Manual Setup
```bash
# Install all dependencies
npm install

# Start both servers (backend on :3001, frontend on :5173)
npm run dev
```

### Option 3: Start Servers Separately
```bash
# Terminal 1: Backend
cd server
npm install
npm start

# Terminal 2: Frontend
cd client
npm install
npm run dev
```

Then open: **http://localhost:5173**

## 📋 Main Sections

### 📊 Dashboard
- KPI cards: Open positions, closed positions, total applicants, departments
- Jobs by Department table (with status breakdown)
- Applicant funnel visualization

### 📋 Job Board
- **Create jobs** with title, department, description, required skills, salary, location, job type
- **Edit** job details anytime
- **Track status**: Open / Closed / On Hold
- View applicants count per job

### 👥 Applicant Pipeline
- **Add applicants** manually or import from forms
- Track **applicant lifecycle**: Applied → Screening → Interview → Selected → Rejected
- Filter by job or status
- Quick-view resume links
- Update applicant status inline

### 📅 Interview Scheduler
- **Schedule interviews** with date, time, type (Phone/Video/In-person/Panel)
- Assign interviewer
- Track interview status
- Rate candidates (1-5 stars)
- View all upcoming and past interviews

## 🏗️ Architecture

```
hr-app/
├── server/                    # Express.js backend (port 3001)
│   ├── index.js              # API routes
│   ├── db.js                 # SQLite database
│   └── package.json
├── client/                    # React frontend (port 5173)
│   ├── src/
│   │   ├── App.jsx           # Main app with navigation
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── JobBoard.jsx
│   │   │   ├── ApplicantPipeline.jsx
│   │   │   └── InterviewScheduler.jsx
│   │   └── index.css         # Tailwind styles
│   ├── vite.config.js
│   └── package.json
├── data/                      # SQLite database (auto-created)
│   └── hr.db
├── start.bat                  # Windows launcher
├── README.md
└── package.json
```

## 💾 Database Schema

### Jobs Table
- `id` (UUID)
- `title`, `department`, `description`
- `requiredSkills`, `salary_range`, `location`, `job_type`
- `status` (Open/Closed/On Hold)
- `posted_by`, `created_at`, `updated_at`

### Applicants Table
- `id` (UUID)
- `job_id` (FK to Jobs)
- `first_name`, `last_name`, `email`, `phone`
- `resume_url`, `skills`, `experience_years`
- `status` (Applied/Screening/Interview/Selected/Rejected/Withdrawn)
- `applied_at`, `updated_at`

### Interviews Table
- `id` (UUID)
- `applicant_id` (FK), `job_id` (FK)
- `interview_date`, `interview_type` (Phone/Video/In-person/Panel)
- `interviewer`, `status` (Scheduled/Completed/Rescheduled/Cancelled)
- `notes`, `rating` (1-5)
- `created_at`

### Approvals Table (Phase 2)
- `id` (UUID)
- `applicant_id` (FK), `job_id` (FK)
- `requested_by`, `approved_by`
- `status` (Pending/Approved/Rejected)
- `comments`

### Employees Table (Phase 2)
- `id` (UUID)
- `applicant_id` (FK), `job_id` (FK)
- `first_name`, `last_name`, `email`, `phone`
- `department`, `position`, `salary`, `joining_date`
- `status` (Active/Inactive/On Leave)

### Leaves Table (Phase 3)
- `id` (UUID)
- `employee_id` (FK)
- `leave_type` (Sick/Vacation/Personal/Unpaid)
- `start_date`, `end_date`, `days_count`
- `status` (Pending/Approved/Rejected)
- `reason`, `approved_by`

## 🔌 API Endpoints

### Health
- `GET /api/health` → Health check

### Jobs
- `GET /api/jobs` → List all jobs
- `GET /api/jobs/:id` → Get single job
- `POST /api/jobs` → Create job
- `PUT /api/jobs/:id` → Update job
- `DELETE /api/jobs/:id` → Delete job

### Applicants
- `GET /api/applicants` → List all applicants
- `GET /api/applicants/:id` → Get single applicant
- `GET /api/jobs/:jobId/applicants` → List applicants for a job
- `POST /api/applicants` → Add applicant
- `PUT /api/applicants/:id` → Update applicant status

### Interviews
- `GET /api/applicants/:applicantId/interviews` → Get interviews for applicant
- `POST /api/interviews` → Schedule interview
- `PUT /api/interviews/:id` → Update interview (status, notes, rating)

### Reports
- `GET /api/reports/jobs-summary` → Jobs breakdown by department
- `GET /api/reports/applicant-funnel` → Applicant count by status

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Axios
- **Backend**: Node.js, Express.js, SQLite3
- **Database**: SQLite (local file, shareable)
- **UI**: Responsive, mobile-friendly
- **Launcher**: Batch script for Windows (one-click setup)

## 📦 Installation & Deployment

### Local Development
```bash
npm run dev
```

### Production Build
```bash
npm run build:client
```

### Share with Others
1. Remove `node_modules/` and `data/hr.db`
2. ZIP the folder (~3-5 MB)
3. Recipients: `npm install` then `npm run dev`

## 🔑 Key Workflows

### Creating a Job
1. Go to **Job Board**
2. Click **+ Post New Job**
3. Fill in title, department, skills, salary, location
4. Submit → Job appears in list

### Adding Applicant
1. Go to **Applicants**
2. Click **+ Add Applicant**
3. Select job, enter name/email/experience
4. Submit → Applicant added with "Applied" status

### Scheduling Interview
1. Go to **Interviews**
2. Click **+ Schedule Interview**
3. Select applicant, set date/time/type
4. Assign interviewer → Interview scheduled

### Tracking Progress
1. View **Dashboard** for KPIs and funnel
2. Use filters on **Applicants** to segment by job/status
3. Update applicant status inline (drag through pipeline)

## 🎨 UI Design

- Clean, professional interface
- Color-coded badges for status
- Responsive grid layouts
- Inline editing where possible
- Keyboard-friendly forms
- Mobile-optimized

## ⚙️ Configuration

### Database
- Stored in `data/hr.db` (auto-created)
- SQLite format (portable, no server needed)
- Full ACID compliance

### Backend Port
- Default: `3001`
- Editable in `server/index.js`

### Frontend Port
- Default: `5173`
- Editable in `client/vite.config.js`

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change in server/index.js or client/vite.config.js
# OR kill process: lsof -ti:3001 | xargs kill -9
```

### Database Issues
```bash
# Reset database (deletes all data):
rm data/hr.db
npm run dev
```

### Dependencies Installation Error
```bash
# Clear cache and reinstall:
rm -r node_modules server/node_modules client/node_modules
npm install
```

### API Not Responding
```bash
# Check backend health:
curl http://localhost:3001/api/health
```

## 📊 Analytics & Reports

### Built-in Reports
- Jobs summary by department
- Applicant funnel by status
- Job status distribution

### Export Data (Future)
- CSV export of applicant list
- PDF reports for stakeholders

## 🔐 Security Notes

- **No authentication** (Phase 1) - add auth in Phase 2
- **Local database** - no cloud storage (ideal for privacy)
- **CORS enabled** for local development
- Validate all inputs on backend

## 📝 Notes

- All timestamps in UTC
- Skills stored as comma-separated strings
- Resume URLs can be external links or file uploads
- Status transitions: Applied → Screening → Interview → Selected OR Rejected

## 🚦 Next Steps

### Phase 2 Implementation
- [ ] Add authentication (HR login)
- [ ] Implement approval workflow
- [ ] Auto-create employee records
- [ ] Add role-based access (HR, Manager, Employee)

### Phase 3 Implementation
- [ ] Leave request & approval system
- [ ] Employee self-service portal
- [ ] Advanced reporting dashboard
- [ ] Email notifications

## 📞 Support

For issues or feature requests, create an issue or contact the development team.

---

**Version**: 1.0.0 (Phase 1)  
**Last Updated**: 2026-06-18  
**Status**: ✅ Ready for Production
