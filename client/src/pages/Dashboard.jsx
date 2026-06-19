import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [jobsSummary, setJobsSummary] = useState([]);
  const [applicantFunnel, setApplicantFunnel] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [jobsRes, funnelRes] = await Promise.all([
        axios.get('/api/reports/jobs-summary'),
        axios.get('/api/reports/applicant-funnel'),
      ]);
      setJobsSummary(jobsRes.data);
      setApplicantFunnel(funnelRes.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-8">Loading dashboard...</div>;
  if (error) return <div className="text-red-600 py-8">Error: {error}</div>;

  const totalOpenJobs = jobsSummary.reduce((sum, dept) => sum + (dept.open_jobs || 0), 0);
  const totalClosedJobs = jobsSummary.reduce((sum, dept) => sum + (dept.closed_jobs || 0), 0);

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="text-gray-600 text-sm font-medium">Open Positions</div>
          <div className="text-4xl font-bold text-blue-600 mt-2">{totalOpenJobs}</div>
          <div className="text-xs text-gray-500 mt-2">Active job postings</div>
        </div>
        <div className="card">
          <div className="text-gray-600 text-sm font-medium">Closed Positions</div>
          <div className="text-4xl font-bold text-green-600 mt-2">{totalClosedJobs}</div>
          <div className="text-xs text-gray-500 mt-2">Filled positions</div>
        </div>
        <div className="card">
          <div className="text-gray-600 text-sm font-medium">Total Applicants</div>
          <div className="text-4xl font-bold text-purple-600 mt-2">
            {applicantFunnel.reduce((sum, item) => sum + item.count, 0)}
          </div>
          <div className="text-xs text-gray-500 mt-2">All stages</div>
        </div>
        <div className="card">
          <div className="text-gray-600 text-sm font-medium">Departments</div>
          <div className="text-4xl font-bold text-orange-600 mt-2">{jobsSummary.length}</div>
          <div className="text-xs text-gray-500 mt-2">Hiring departments</div>
        </div>
      </div>

      {/* Jobs by Department */}
      <div className="card">
        <h2 className="text-2xl font-bold mb-6">Openings by Department</h2>
        <div className="overflow-x-auto">
          <table className="w-full table-striped">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Department</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-700">Total Jobs</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-700">Open</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-700">Closed</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-700">On Hold</th>
              </tr>
            </thead>
            <tbody>
              {jobsSummary.map((dept) => (
                <tr key={dept.department} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{dept.department}</td>
                  <td className="px-4 py-3 text-center">{dept.total_jobs}</td>
                  <td className="px-4 py-3 text-center">
                    <span className="badge-blue">{dept.open_jobs || 0}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="badge-green">{dept.closed_jobs || 0}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="badge-yellow">{dept.on_hold || 0}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Applicant Funnel */}
      <div className="card">
        <h2 className="text-2xl font-bold mb-6">Applicant Pipeline</h2>
        <div className="space-y-4">
          {applicantFunnel.map((stage) => (
            <div key={stage.status} className="flex items-center gap-4">
              <div className="w-32 font-medium">{stage.status}</div>
              <div className="flex-1 bg-gray-200 h-10 rounded-lg overflow-hidden">
                <div
                  className="bg-blue-600 h-full flex items-center justify-center text-white font-semibold"
                  style={{
                    width: `${((stage.count / Math.max(...applicantFunnel.map((s) => s.count))) * 100) || 5}%`,
                  }}
                >
                  {stage.count}
                </div>
              </div>
              <div className="w-12 text-right font-semibold">{stage.count}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
