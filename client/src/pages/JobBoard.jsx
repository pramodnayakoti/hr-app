import { useState, useEffect } from 'react';
import axios from 'axios';

export default function JobBoard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    department: '',
    description: '',
    mandatory_skills: '',
    optional_skills: '',
    salary_range: '',
    location: '',
    job_type: 'Full-time',
    posted_by: 'HR Team',
    requirement_owner: '',
    product: '',
    experience_min: '',
    experience_max: '',
    certifications: '',
    num_positions: 1,
    notice_period: '15 Days or less',
  });

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/jobs');
      setJobs(res.data);
    } catch (err) {
      console.error('Error fetching jobs:', err);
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
      if (editingId) {
        await axios.put(`/api/jobs/${editingId}`, formData);
      } else {
        await axios.post('/api/jobs', formData);
      }
      fetchJobs();
      setShowForm(false);
      setEditingId(null);
      setFormData({
        title: '',
        department: '',
        description: '',
        mandatory_skills: '',
        optional_skills: '',
        salary_range: '',
        location: '',
        job_type: 'Full-time',
        posted_by: 'HR Team',
        requirement_owner: '',
        product: '',
        experience_min: '',
        experience_max: '',
        certifications: '',
        num_positions: 1,
        notice_period: '15 Days or less',
      });
    } catch (err) {
      console.error('Error saving job:', err);
    }
  };

  const handleEdit = (job) => {
    setFormData(job);
    setEditingId(job.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await axios.delete(`/api/jobs/${id}`);
        fetchJobs();
      } catch (err) {
        console.error('Error deleting job:', err);
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      title: '',
      department: '',
      description: '',
      mandatory_skills: '',
      optional_skills: '',
      salary_range: '',
      location: '',
      job_type: 'Full-time',
      posted_by: 'HR Team',
      requirement_owner: '',
      product_experience_min: '',
      product_experience_max: '',
      certifications: '',
      num_positions: 1,
      notice_period: '15 Days or less',
    });
  };

  if (loading) return <div className="text-center py-8">Loading jobs...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Job Board</h2>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="button-primary">
            + Post New Job
          </button>
        )}
      </div>

      {/* Job Form */}
      {showForm && (
        <div className="card">
          <h3 className="text-xl font-bold mb-4">{editingId ? 'Edit Job' : 'Post New Job'}</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Row 1: Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Job Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                />
              </div>
            </div>

            {/* Row 2: Location and Job Type */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Job Type</label>
                <select
                  name="job_type"
                  value={formData.job_type}
                  onChange={handleInputChange}
                  className="select-field"
                >
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                </select>
              </div>
            </div>

            {/* Row 3: Salary and Number of Positions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Salary Range</label>
                <input
                  type="text"
                  name="salary_range"
                  value={formData.salary_range}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="e.g., $50k - $80k"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Number of Positions</label>
                <input
                  type="number"
                  name="num_positions"
                  value={formData.num_positions}
                  onChange={handleInputChange}
                  className="input-field"
                  min="1"
                />
              </div>
            </div>

            {/* Row 4: Requirement Owner */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Requirement Owner</label>
              <input
                type="text"
                name="requirement_owner"
                value={formData.requirement_owner}
                onChange={handleInputChange}
                className="input-field"
                placeholder="e.g., John Doe (Manager Name)"
              />
            </div>

            {/* Row 5: Product */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product</label>
              <input
                type="text"
                name="product"
                value={formData.product}
                onChange={handleInputChange}
                className="input-field"
                placeholder="e.g., Mobile App, Web Platform, Backend Services"
              />
            </div>

            {/* Row 6: Experience */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Experience (Min Years)</label>
                <input
                  type="number"
                  name="experience_min"
                  value={formData.experience_min}
                  onChange={handleInputChange}
                  className="input-field"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Experience (Max Years)</label>
                <input
                  type="number"
                  name="experience_max"
                  value={formData.experience_max}
                  onChange={handleInputChange}
                  className="input-field"
                  min="0"
                />
              </div>
            </div>

            {/* Row 6: Mandatory Skills */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mandatory Skills</label>
              <textarea
                name="mandatory_skills"
                value={formData.mandatory_skills}
                onChange={handleInputChange}
                className="input-field"
                rows="2"
                placeholder="e.g., React, Node.js, SQL (comma-separated)"
              ></textarea>
            </div>

            {/* Row 7: Optional Skills */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Optional / Good to Have Skills</label>
              <textarea
                name="optional_skills"
                value={formData.optional_skills}
                onChange={handleInputChange}
                className="input-field"
                rows="2"
                placeholder="e.g., AWS, Docker, Python (comma-separated)"
              ></textarea>
            </div>

            {/* Row 8: Certifications */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Certifications</label>
              <input
                type="text"
                name="certifications"
                value={formData.certifications}
                onChange={handleInputChange}
                className="input-field"
                placeholder="e.g., PMP, AWS Solutions Architect (comma-separated)"
              />
            </div>

            {/* Row 9: Notice Period */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notice Period</label>
              <select
                name="notice_period"
                value={formData.notice_period}
                onChange={handleInputChange}
                className="select-field"
              >
                <option>15 Days or less</option>
                <option>1 Month</option>
                <option>2 Months</option>
                <option>3 Months</option>
              </select>
            </div>

            {/* Row 10: Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="input-field"
                rows="5"
              ></textarea>
            </div>

            {/* Form Actions */}
            <div className="flex gap-4">
              <button type="submit" className="button-primary">
                {editingId ? 'Update Job' : 'Post Job'}
              </button>
              <button type="button" onClick={handleCancel} className="button-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Jobs List */}
      <div className="grid grid-cols-1 gap-4">
        {jobs.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>No jobs posted yet. Click "Post New Job" to get started.</p>
          </div>
        ) : (
          jobs.map((job) => (
            <div key={job.id} className="card">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold">{job.title}</h3>
                  <p className="text-sm text-gray-600">{job.department}</p>
                </div>
                <span className={`badge ${job.status === 'Open' ? 'badge-green' : 'badge-yellow'}`}>
                  {job.status}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4 text-sm">
                <div>
                  <span className="text-gray-600">Location:</span>
                  <p className="font-medium">{job.location || 'N/A'}</p>
                </div>
                <div>
                  <span className="text-gray-600">Type:</span>
                  <p className="font-medium">{job.job_type}</p>
                </div>
                <div>
                  <span className="text-gray-600">Positions:</span>
                  <p className="font-medium">{job.num_positions || 1}</p>
                </div>
                <div>
                  <span className="text-gray-600">Posted:</span>
                  <p className="font-medium">{new Date(job.created_at).toLocaleDateString()}</p>
                </div>
              </div>

              {job.requirement_owner && (
                <div className="mb-3 pb-3 border-b text-sm">
                  <span className="text-gray-600">Owner:</span>
                  <p className="font-medium">{job.requirement_owner}</p>
                </div>
              )}

              {job.product && (
                <div className="mb-3 pb-3 border-b text-sm">
                  <span className="text-gray-600">Product:</span>
                  <p className="font-medium">{job.product}</p>
                </div>
              )}

              {(job.experience_min || job.experience_max) && (
                <div className="mb-3 pb-3 border-b text-sm">
                  <span className="text-gray-600">Experience Required:</span>
                  <p className="font-medium">
                    {job.experience_min || 0} - {job.experience_max || 'N/A'} years
                  </p>
                </div>
              )}

              {job.salary_range && (
                <div className="mb-3 pb-3 border-b text-sm">
                  <span className="text-gray-600">Salary Range:</span>
                  <p className="font-medium">{job.salary_range}</p>
                </div>
              )}

              {job.notice_period && (
                <div className="mb-3 pb-3 border-b text-sm">
                  <span className="text-gray-600">Notice Period:</span>
                  <p className="font-medium">{job.notice_period}</p>
                </div>
              )}

              {job.description && (
                <div className="mb-4 pb-4 border-b">
                  <p className="text-sm text-gray-700 line-clamp-3">{job.description}</p>
                </div>
              )}

              {job.mandatory_skills && (
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-600 mb-2">Mandatory Skills:</p>
                  <div className="flex flex-wrap gap-2">
                    {job.mandatory_skills.split(',').map((skill, idx) => (
                      <span key={idx} className="badge-blue">
                        {skill.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {job.optional_skills && (
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-600 mb-2">Optional Skills:</p>
                  <div className="flex flex-wrap gap-2">
                    {job.optional_skills.split(',').map((skill, idx) => (
                      <span key={idx} className="badge-yellow">
                        {skill.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {job.certifications && (
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-600 mb-2">Certifications:</p>
                  <div className="flex flex-wrap gap-2">
                    {job.certifications.split(',').map((cert, idx) => (
                      <span key={idx} className="badge-red">
                        {cert.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <button onClick={() => handleEdit(job)} className="button-secondary text-sm">
                  Edit
                </button>
                <button onClick={() => handleDelete(job.id)} className="button-danger text-sm">
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
