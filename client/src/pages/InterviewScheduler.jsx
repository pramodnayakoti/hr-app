import { useState, useEffect } from 'react';
import axios from 'axios';

export default function InterviewScheduler() {
  const [interviews, setInterviews] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [filterApplicant, setFilterApplicant] = useState('all');
  const [formData, setFormData] = useState({
    applicant_id: '',
    job_id: '',
    interview_date: '',
    interview_type: 'Phone',
    interviewer: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const applicantsRes = await axios.get('/api/applicants');
      setApplicants(applicantsRes.data);

      // Fetch interviews for all applicants
      if (applicantsRes.data.length > 0) {
        const interviewPromises = applicantsRes.data.map((app) =>
          axios.get(`/api/applicants/${app.id}/interviews`)
        );
        const interviewResults = await Promise.all(interviewPromises);
        const allInterviews = interviewResults
          .flatMap((res) => res.data)
          .sort((a, b) => new Date(b.interview_date) - new Date(a.interview_date));
        setInterviews(allInterviews);
      }
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplicantSelect = (e) => {
    const applicantId = e.target.value;
    setFormData((prev) => ({ ...prev, applicant_id: applicantId }));

    const selectedApp = applicants.find((app) => app.id === applicantId);
    if (selectedApp) {
      setFormData((prev) => ({ ...prev, job_id: selectedApp.job_id }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/interviews', formData);
      fetchData();
      setShowForm(false);
      setFormData({
        applicant_id: '',
        job_id: '',
        interview_date: '',
        interview_type: 'Phone',
        interviewer: '',
      });
    } catch (err) {
      console.error('Error scheduling interview:', err);
      alert('Error: ' + (err.response?.data?.error || err.message));
    }
  };

  const updateInterviewStatus = async (id, newStatus) => {
    try {
      await axios.put(`/api/interviews/${id}`, { status: newStatus });
      fetchData();
    } catch (err) {
      console.error('Error updating interview:', err);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      Scheduled: 'badge-blue',
      Completed: 'badge-green',
      Rescheduled: 'badge-yellow',
      Cancelled: 'badge-red',
    };
    return colors[status] || 'badge-blue';
  };

  const getApplicantName = (applicantId) => {
    const app = applicants.find((a) => a.id === applicantId);
    return app ? `${app.first_name} ${app.last_name}` : 'Unknown';
  };

  const filteredInterviews = interviews.filter((interview) => {
    if (filterApplicant !== 'all' && interview.applicant_id !== filterApplicant) return false;
    return true;
  });

  if (loading) return <div className="text-center py-8">Loading interviews...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Interview Scheduler</h2>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="button-primary">
            + Schedule Interview
          </button>
        )}
      </div>

      {/* Schedule Interview Form */}
      {showForm && (
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Schedule New Interview</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Applicant</label>
                <select
                  value={formData.applicant_id}
                  onChange={handleApplicantSelect}
                  className="select-field"
                  required
                >
                  <option value="">Select an applicant</option>
                  {applicants
                    .filter((app) => ['Applied', 'Screening', 'Interview'].includes(app.status))
                    .map((app) => (
                      <option key={app.id} value={app.id}>
                        {app.first_name} {app.last_name} - {app.email}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Interview Date & Time</label>
                <input
                  type="datetime-local"
                  name="interview_date"
                  value={formData.interview_date}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Interview Type</label>
                <select
                  name="interview_type"
                  value={formData.interview_type}
                  onChange={handleInputChange}
                  className="select-field"
                >
                  <option>Phone</option>
                  <option>Video</option>
                  <option>In-person</option>
                  <option>Panel</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Interviewer</label>
                <input
                  type="text"
                  name="interviewer"
                  value={formData.interviewer}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="Name or email"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <button type="submit" className="button-primary">
                Schedule Interview
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="button-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter */}
      <div className="card">
        <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Applicant</label>
        <select
          value={filterApplicant}
          onChange={(e) => setFilterApplicant(e.target.value)}
          className="select-field"
        >
          <option value="all">All Applicants</option>
          {applicants.map((app) => (
            <option key={app.id} value={app.id}>
              {app.first_name} {app.last_name}
            </option>
          ))}
        </select>
      </div>

      {/* Interviews Calendar/List */}
      <div className="card overflow-x-auto">
        {filteredInterviews.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>No interviews scheduled yet.</p>
          </div>
        ) : (
          <table className="w-full table-striped">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">Applicant</th>
                <th className="px-4 py-3 text-left font-semibold">Date & Time</th>
                <th className="px-4 py-3 text-left font-semibold">Type</th>
                <th className="px-4 py-3 text-left font-semibold">Interviewer</th>
                <th className="px-4 py-3 text-left font-semibold">Status</th>
                <th className="px-4 py-3 text-left font-semibold">Rating</th>
              </tr>
            </thead>
            <tbody>
              {filteredInterviews.map((interview) => (
                <tr key={interview.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{getApplicantName(interview.applicant_id)}</td>
                  <td className="px-4 py-3 text-sm">
                    {new Date(interview.interview_date).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-sm">{interview.interview_type}</td>
                  <td className="px-4 py-3 text-sm">{interview.interviewer || '-'}</td>
                  <td className="px-4 py-3">
                    <select
                      value={interview.status}
                      onChange={(e) => updateInterviewStatus(interview.id, e.target.value)}
                      className={`badge ${getStatusColor(interview.status)} px-3 py-1 text-sm font-medium cursor-pointer border-0`}
                    >
                      <option value="Scheduled">Scheduled</option>
                      <option value="Completed">Completed</option>
                      <option value="Rescheduled">Rescheduled</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    {interview.rating ? (
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < interview.rating ? '⭐' : '☆'} />
                        ))}
                      </div>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
