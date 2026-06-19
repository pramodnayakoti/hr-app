const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, '..', 'data', 'hr.db');

// Ensure data directory exists
if (!fs.existsSync(path.join(__dirname, '..', 'data'))) {
  fs.mkdirSync(path.join(__dirname, '..', 'data'), { recursive: true });
}

const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) console.error('Database error:', err);
  else console.log('✓ Connected to SQLite database:', DB_PATH);
});

// Initialize schema
db.serialize(() => {
  // Jobs Table
  db.run(`
    CREATE TABLE IF NOT EXISTS jobs (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      department TEXT NOT NULL,
      description TEXT,
      mandatory_skills TEXT,
      optional_skills TEXT,
      salary_range TEXT,
      location TEXT,
      job_type TEXT CHECK(job_type IN ('Full-time', 'Part-time', 'Contract', 'Internship')),
      status TEXT DEFAULT 'Open' CHECK(status IN ('Open', 'Closed', 'On Hold')),
      posted_by TEXT,
      requirement_owner TEXT,
      product TEXT,
      experience_min INTEGER,
      experience_max INTEGER,
      certifications TEXT,
      num_positions INTEGER DEFAULT 1,
      notice_period TEXT CHECK(notice_period IN ('15 Days or less', '1 Month', '2 Months', '3 Months')),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Applicants Table
  db.run(`
    CREATE TABLE IF NOT EXISTS applicants (
      id TEXT PRIMARY KEY,
      job_id TEXT NOT NULL,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      phone TEXT,
      resume_url TEXT,
      skills TEXT,
      experience_years INTEGER,
      status TEXT DEFAULT 'Applied' CHECK(status IN ('Applied', 'Screening', 'Interview', 'Selected', 'Rejected', 'Withdrawn')),
      applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(job_id) REFERENCES jobs(id)
    )
  `);

  // Interviews Table
  db.run(`
    CREATE TABLE IF NOT EXISTS interviews (
      id TEXT PRIMARY KEY,
      applicant_id TEXT NOT NULL,
      job_id TEXT NOT NULL,
      interview_date TIMESTAMP NOT NULL,
      interview_type TEXT CHECK(interview_type IN ('Phone', 'Video', 'In-person', 'Panel')),
      interviewer TEXT,
      status TEXT DEFAULT 'Scheduled' CHECK(status IN ('Scheduled', 'Completed', 'Rescheduled', 'Cancelled')),
      notes TEXT,
      rating INTEGER CHECK(rating BETWEEN 1 AND 5),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(applicant_id) REFERENCES applicants(id),
      FOREIGN KEY(job_id) REFERENCES jobs(id)
    )
  `);

  // Approvals Table (for selection approval workflow)
  db.run(`
    CREATE TABLE IF NOT EXISTS approvals (
      id TEXT PRIMARY KEY,
      applicant_id TEXT NOT NULL,
      job_id TEXT NOT NULL,
      requested_by TEXT,
      approved_by TEXT,
      status TEXT DEFAULT 'Pending' CHECK(status IN ('Pending', 'Approved', 'Rejected')),
      comments TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(applicant_id) REFERENCES applicants(id),
      FOREIGN KEY(job_id) REFERENCES jobs(id)
    )
  `);

  // Employees Table (created when candidate selected)
  db.run(`
    CREATE TABLE IF NOT EXISTS employees (
      id TEXT PRIMARY KEY,
      applicant_id TEXT,
      job_id TEXT,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      phone TEXT,
      department TEXT,
      position TEXT,
      salary REAL,
      joining_date DATE,
      status TEXT DEFAULT 'Active' CHECK(status IN ('Active', 'Inactive', 'On Leave')),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(applicant_id) REFERENCES applicants(id),
      FOREIGN KEY(job_id) REFERENCES jobs(id)
    )
  `);

  // Leave Records Table (Phase 3)
  db.run(`
    CREATE TABLE IF NOT EXISTS leaves (
      id TEXT PRIMARY KEY,
      employee_id TEXT NOT NULL,
      leave_type TEXT CHECK(leave_type IN ('Sick', 'Vacation', 'Personal', 'Unpaid')),
      start_date DATE NOT NULL,
      end_date DATE NOT NULL,
      days_count REAL NOT NULL,
      status TEXT DEFAULT 'Pending' CHECK(status IN ('Pending', 'Approved', 'Rejected')),
      reason TEXT,
      approved_by TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(employee_id) REFERENCES employees(id)
    )
  `);

  console.log('✓ Database schema initialized');
});

// Helper functions
const run = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, (err) => {
      if (err) reject(err);
      else resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
};

const get = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

const all = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows || []);
    });
  });
};

module.exports = { db, run, get, all };
