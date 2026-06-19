import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ApplicantPipeline() {
  const [applicants, setApplicants] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [filterJob, setFilterJob] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [formData, setFormData] = useState({
    job_id: '',
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    resume_url: '',
    skills: '',
    experience_years: 0,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [applicantsRes, jobsRes] = await Promise.all([
        axios.get('/api/applicants'),
        axios.get('/api/jobs'),
      ]);
      setApplicants(applicantsRes.data);
      setJobs(jobsRes.data);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/applicants', formData);
      fetchData();
      setShowForm(false);
      setFormData({
        job_id: '',
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        resume_url: '',
        skills: '',
        experience_years: 0,
      });
    } catch (err) {
      console.error('Error adding applicant:', err);
      alert('Error: ' + (err.response?.data?.error || err.message));
    }
  };

  const updateApplicantStatus = async (id, newStatus) => {
    try {
      await axios.put(`/api/applicants/${id}`, { status: newStatus });
      fetchData();
    } catch (err) {
      console.error('Error updating applicant:', err);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      Applied: 'badge-blue',
      Screening: 'badge-yellow',
      Interview: 'badge-blue',
      Selected: 'badge-green',
      Rejected: 'badge-red',
      Withdrawn: 'bg-gray-100 text-gray-800',
    };
    return colors[status] || 'badge-blue';
  };

  const filteredApplicants = applicants.filter((app) => {
    if (filterJob !== 'all' && app.job_id !== filterJob) return false;
    if (filterStatus !== 'all' && app.status !== filterStatus) return false;
    return true;
  });

  if (loading) return <div className="text-center py-8">Loading applicants...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Applicant Pipeline</h2>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="button-primary">
            + Add Applicant
          </button>
        )}
      </div>

      {/* Add Applicant Form */}
      {showForm && (
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Add New Applicant</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Job</label>
                <select
                  name="job_id"
                  value={formData.job_id}
                  onChange={handleInputChange}
                  className="select-field"
                  required
                >
                  <option value="">Select a job</option>
                  {jobs.map((job) => (
                    <option key={job.id} value={job.id}>
                      {job.title} - {job.department}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                <input
                  type="text"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                <input
                  type="text"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Experience (years)</label>
                <input
                  type="number"
                  name="experience_years"
                  value={formData.experience_years}
                  onChange={handleInputChange}
                  className="input-field"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Skills</label>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="e.g., React, Node.js, SQL"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Resume URL</label>
                <input
                  type="url"
                  name="resume_url"
                  value={formData.resume_url}
                  onChange={handleInputChange}
                  className="input-field"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <button type="submit" className="button-primary">
                Add Applicant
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

      {/* Filters */}
      <div className="card flex flex-wrap gap-4">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700 mb-1">Filter by Job</label>
          <select
            value={filterJob}
            onChange={(e) => setFilterJob(e.target.value)}
            className="select-field"
          >
            <option value="all">All Jobs</option>
            {jobs.map((job) => (
              <option key={job.id} value={job.id}>
                {job.title}
              </option>
            ))}
          </select>
        </div>
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700 mb-1">Filter by Status</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="select-field"
          >
            <option value="all">All Statuses</option>
            <option value="Applied">Applied</option>
            <option value="Screening">Screening</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Applicants Table */}
      <div className="card overflow-x-auto">
        <table className="w-full table-striped">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Name</th>
              <th className="px-4 py-3 text-left font-semibold">Email</th>
              <th className="px-4 py-3 text-left font-semibold">Job</th>
              <th className="px-4 py-3 text-left font-semibold">Experience</th>
              <th className="px-4 py-3 text-left font-semibold">Status</th>
              <th className="px-4 py-3 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredApplicants.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-4 py-8 text-center text-gray-500">
                  No applicants found
                </td>
              </tr>
            ) : (
              filteredApplicants.map((applicant) => {
                const jobTitle = jobs.find((j) => j.id === applicant.job_id)?.title || 'Unknown';
                return (
                  <tr key={applicant.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">
                      {applicant.first_name} {applicant.last_name}
                    </td>
                    <td className="px-4 py-3 text-sm">{applicant.email}</td>
                    <td className="px-4 py-3 text-sm">{jobTitle}</td>
                    <td className="px-4 py-3 text-sm">{applicant.experience_years} yrs</td>
                    <td className="px-4 py-3">
                      <select
                        value={applicant.status}
                        onChange={(e) => updateApplicantStatus(applicant.id, e.target.value)}
                        className={`badge ${getStatusColor(applicant.status)} px-3 py-1 text-sm font-medium cursor-pointer border-0`}
                      >
                        <option value="Applied">Applied</option>
                        <option value="Screening">Screening</option>
                        <option value="Interview">Interview</option>
                        <option value="Selected">Selected</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={applicant.resume_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm"
                      >
                        Resume
                      </a>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
