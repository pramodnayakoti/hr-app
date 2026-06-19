# HR App - Quick Start Guide

## 🚀 Get Running in 30 Seconds

### Windows (Easiest)
```
1. Double-click: start.bat
2. Wait for servers to start
3. Open: http://localhost:5173
```

### macOS/Linux
```bash
npm install
npm run dev
# Open http://localhost:5173
```

## 📚 First Steps

### 1. Create Your First Job
- Click **Job Board** tab
- Click **+ Post New Job**
- Fill in: Title, Department, Skills
- Click **Post Job**

### 2. Add an Applicant
- Click **Applicants** tab
- Click **+ Add Applicant**
- Select the job you posted
- Enter: Name, Email, Experience
- Click **Add Applicant**

### 3. Schedule an Interview
- Click **Interviews** tab
- Click **+ Schedule Interview**
- Select applicant and date/time
- Click **Schedule Interview**

### 4. View Dashboard
- Click **Dashboard**
- See your KPIs and analytics

## 🔧 Commands

| Command | What it does |
|---------|------------|
| `npm run dev` | Start both servers |
| `npm run build:client` | Build for production |
| `npm run server` | Start backend only |
| `npm run client` | Start frontend only |

## 🌐 URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:3001 |
| Health Check | http://localhost:3001/api/health |

## 💾 Data

- All data stored in: `data/hr.db`
- SQLite format (no server needed)
- To reset: Delete `data/hr.db` then restart

## ❓ Help

**Port already in use?**
- Change port in `server/index.js` or `client/vite.config.js`

**Node not installed?**
- Download from nodejs.org

**API not responding?**
- Check: `curl http://localhost:3001/api/health`

---

That's it! You're ready to manage your hiring process. 🎉
