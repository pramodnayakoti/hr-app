import { useState, useEffect } from 'react';
import JobBoard from './pages/JobBoard';
import ApplicantPipeline from './pages/ApplicantPipeline';
import InterviewScheduler from './pages/InterviewScheduler';
import Dashboard from './pages/Dashboard';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [apiHealth, setApiHealth] = useState(false);

  useEffect(() => {
    // Check API health
    fetch('/api/health')
      .then((res) => res.json())
      .then(() => setApiHealth(true))
      .catch(() => setApiHealth(false));
  }, []);

  const pages = {
    dashboard: <Dashboard />,
    jobs: <JobBoard />,
    applicants: <ApplicantPipeline />,
    interviews: <InterviewScheduler />,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-blue-600">HR Application</h1>
            <div className="flex items-center gap-2">
              <div className={`h-3 w-3 rounded-full ${apiHealth ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className="text-sm text-gray-600">{apiHealth ? 'Connected' : 'Offline'}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-8">
            {[
              { id: 'dashboard', label: '📊 Dashboard' },
              { id: 'jobs', label: '📋 Job Board' },
              { id: 'applicants', label: '👥 Applicants' },
              { id: 'interviews', label: '📅 Interviews' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentPage(tab.id)}
                className={`px-4 py-4 font-medium border-b-2 transition ${
                  currentPage === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {pages[currentPage]}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm">
          <p>HR Application v1.0 | Phase 1: Job Postings & Applicant Tracking</p>
        </div>
      </footer>
    </div>
  );
}
