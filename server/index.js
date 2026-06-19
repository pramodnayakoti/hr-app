const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const { run, get, all } = require('./db');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'HR API running' });
});

// ============= JOBS ENDPOINTS =============

// Get all jobs
app.get('/api/jobs', async (req, res) => {
  try {
    const jobs = await all('SELECT * FROM jobs ORDER BY created_at DESC');
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single job
app.get('/api/jobs/:id', async (req, res) => {
  try {
    const job = await get('SELECT * FROM jobs WHERE id = ?', [req.params.id]);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    res.json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create job
app.post('/api/jobs', async (req, res) => {
  try {
    const { title, department, description, requiredSkills, salary_range, location, job_type, posted_by } = req.body;
    const id = uuidv4();
    await run(
      `INSERT INTO jobs (id, title, department, description, requiredSkills, salary_range, location, job_type, posted_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, title, department, description, requiredSkills, salary_range, location, job_type, posted_by]
    );
    res.status(201).json({ id, title, department, status: 'Open' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update job
app.put('/api/jobs/:id', async (req, res) => {
  try {
    const { title, department, description, requiredSkills, salary_range, location, job_type, status } = req.body;
    await run(
      `UPDATE jobs SET title=?, department=?, description=?, requiredSkills=?, salary_range=?, location=?, job_type=?, status=?, updated_at=CURRENT_TIMESTAMP
       WHERE id=?`,
      [title, department, description, requiredSkills, salary_range, location, job_type, status, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete job
app.delete('/api/jobs/:id', async (req, res) => {
  try {
    await run('DELETE FROM jobs WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============= APPLICANTS ENDPOINTS =============

// Get applicants for a job
app.get('/api/jobs/:jobId/applicants', async (req, res) => {
  try {
    const applicants = await all(
      'SELECT * FROM applicants WHERE job_id = ? ORDER BY applied_at DESC',
      [req.params.jobId]
    );
    res.json(applicants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all applicants
app.get('/api/applicants', async (req, res) => {
  try {
    const applicants = await all('SELECT * FROM applicants ORDER BY applied_at DESC');
    res.json(applicants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single applicant
app.get('/api/applicants/:id', async (req, res) => {
  try {
    const applicant = await get('SELECT * FROM applicants WHERE id = ?', [req.params.id]);
    if (!applicant) return res.status(404).json({ error: 'Applicant not found' });
    res.json(applicant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create applicant
app.post('/api/applicants', async (req, res) => {
  try {
    const { job_id, first_name, last_name, email, phone, resume_url, skills, experience_years } = req.body;
    const id = uuidv4();
    await run(
      `INSERT INTO applicants (id, job_id, first_name, last_name, email, phone, resume_url, skills, experience_years)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, job_id, first_name, last_name, email, phone, resume_url, skills, experience_years]
    );
    res.status(201).json({ id, first_name, last_name, status: 'Applied' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update applicant status
app.put('/api/applicants/:id', async (req, res) => {
  try {
    const { status } = req.body;
    await run(
      'UPDATE applicants SET status=?, updated_at=CURRENT_TIMESTAMP WHERE id=?',
      [status, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============= INTERVIEWS ENDPOINTS =============

// Get interviews for applicant
app.get('/api/applicants/:applicantId/interviews', async (req, res) => {
  try {
    const interviews = await all(
      'SELECT * FROM interviews WHERE applicant_id = ? ORDER BY interview_date DESC',
      [req.params.applicantId]
    );
    res.json(interviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create interview
app.post('/api/interviews', async (req, res) => {
  try {
    const { applicant_id, job_id, interview_date, interview_type, interviewer } = req.body;
    const id = uuidv4();
    await run(
      `INSERT INTO interviews (id, applicant_id, job_id, interview_date, interview_type, interviewer)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id, applicant_id, job_id, interview_date, interview_type, interviewer]
    );
    res.status(201).json({ id, status: 'Scheduled' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update interview
app.put('/api/interviews/:id', async (req, res) => {
  try {
    const { status, notes, rating, interview_date } = req.body;
    await run(
      `UPDATE interviews SET status=?, notes=?, rating=?, interview_date=?, updated_at=CURRENT_TIMESTAMP
       WHERE id=?`,
      [status, notes, rating, interview_date, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============= REPORTS/ANALYTICS =============

// Job summary (for management dashboard)
app.get('/api/reports/jobs-summary', async (req, res) => {
  try {
    const summary = await all(`
      SELECT
        department,
        COUNT(*) as total_jobs,
        SUM(CASE WHEN status='Open' THEN 1 ELSE 0 END) as open_jobs,
        SUM(CASE WHEN status='Closed' THEN 1 ELSE 0 END) as closed_jobs,
        SUM(CASE WHEN status='On Hold' THEN 1 ELSE 0 END) as on_hold
      FROM jobs
      GROUP BY department
    `);
    res.json(summary);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Applicant funnel (by status)
app.get('/api/reports/applicant-funnel', async (req, res) => {
  try {
    const funnel = await all(`
      SELECT status, COUNT(*) as count
      FROM applicants
      GROUP BY status
      ORDER BY CASE
        WHEN status='Applied' THEN 1
        WHEN status='Screening' THEN 2
        WHEN status='Interview' THEN 3
        WHEN status='Selected' THEN 4
        WHEN status='Rejected' THEN 5
        ELSE 6
      END
    `);
    res.json(funnel);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 HR API server running on http://localhost:${PORT}`);
});
