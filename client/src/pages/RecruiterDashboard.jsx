import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { companyService, jobService, applicationService } from '../services/api';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import toast from 'react-hot-toast';

const RecruiterDashboard = () => {
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showJobForm, setShowJobForm] = useState(false);
  const [showCompanyForm, setShowCompanyForm] = useState(false);
  const [activeTab, setActiveTab] = useState('jobs');
  const [formData, setFormData] = useState({
    companyName: '',
    companyDescription: '',
    companyLocation: '',
    companyWebsite: '',
  });
  const [jobFormData, setJobFormData] = useState({
    title: '',
    description: '',
    location: '',
    jobType: 'Full-time',
    experienceLevel: 'Mid',
    requirements: '',
    salary: { min: 0, max: 0 },
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const companyRes = await companyService.getMyCompany().catch(() => null);
      if (companyRes) {
        setCompany(companyRes.data);
        setFormData({
          companyName: companyRes.data.name,
          companyDescription: companyRes.data.description,
          companyLocation: companyRes.data.location,
          companyWebsite: companyRes.data.website,
        });

        const jobsRes = await jobService.getAllJobs({ recruiterId: companyRes.data.recruiterId });
        setJobs(jobsRes.data.jobs || []);
      }

      const appsRes = await applicationService.getRecruiterApplications();
      setApplications(appsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCompany = async () => {
    try {
      await companyService.createCompany({
        name: formData.companyName,
        description: formData.companyDescription,
        location: formData.companyLocation,
        website: formData.companyWebsite,
      });
      toast.success('Company created successfully!');
      setShowCompanyForm(false);
      fetchData();
    } catch (error) {
      toast.error('Error creating company');
    }
  };

  const handleCreateJob = async () => {
    if (!company) {
      toast.error('Please create a company first');
      return;
    }

    if (!jobFormData.title || !jobFormData.description || !jobFormData.location) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      const jobData = {
        ...jobFormData,
        requirements: jobFormData.requirements
          .split('\n')
          .filter((req) => req.trim())
          .map((req) => req.trim()),
        companyId: company._id,
      };
      await jobService.createJob(jobData);
      toast.success('Job posted successfully!');
      setShowJobForm(false);
      setJobFormData({
        title: '',
        description: '',
        location: '',
        jobType: 'Full-time',
        experienceLevel: 'Mid',
        requirements: '',
        salary: { min: 0, max: 0 },
      });
      fetchData();
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Error creating job';
      toast.error(errorMsg);
      console.error('Job creation error:', error);
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await jobService.deleteJob(jobId);
        toast.success('Job deleted successfully!');
        fetchData();
      } catch (error) {
        toast.error('Error deleting job');
      }
    }
  };

  const handleUpdateApplicationStatus = async (applicationId, status) => {
    try {
      await applicationService.updateApplicationStatus(applicationId, { status });
      toast.success('Application status updated!');
      fetchData();
    } catch (error) {
      toast.error('Error updating application');
    }
  };

  if (loading) {
    return <div className="container py-12 text-center">Loading dashboard...</div>;
  }

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8">Recruiter Dashboard</h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b">
        <button
          onClick={() => setActiveTab('company')}
          className={`px-6 py-3 font-semibold border-b-2 transition ${
            activeTab === 'company'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-800'
          }`}
        >
          Company
        </button>
        <button
          onClick={() => setActiveTab('jobs')}
          className={`px-6 py-3 font-semibold border-b-2 transition ${
            activeTab === 'jobs'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-800'
          }`}
        >
          Jobs ({jobs.length})
        </button>
        <button
          onClick={() => setActiveTab('applications')}
          className={`px-6 py-3 font-semibold border-b-2 transition ${
            activeTab === 'applications'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-800'
          }`}
        >
          Applications ({applications.length})
        </button>
      </div>

      {/* Company Tab */}
      {activeTab === 'company' && (
        <div className="card">
          {company ? (
            <div>
              <h2 className="text-2xl font-bold mb-4">{company.name}</h2>
              <p className="text-gray-600 mb-4">{company.description}</p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-gray-500 text-sm">Location</p>
                  <p className="font-semibold">{company.location}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Website</p>
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 font-semibold"
                  >
                    {company.website}
                  </a>
                </div>
              </div>
              <button onClick={() => setShowCompanyForm(true)} className="btn-secondary">
                <FaEdit className="inline mr-2" /> Edit Company
              </button>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-6">No company created yet</p>
              <button onClick={() => setShowCompanyForm(true)} className="btn-primary">
                Create Company
              </button>
            </div>
          )}

          {/* Company Form */}
          {showCompanyForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-8 max-w-md w-full max-h-96 overflow-y-auto">
                <h3 className="text-2xl font-bold mb-4">
                  {company ? 'Edit Company' : 'Create Company'}
                </h3>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Company Name"
                    value={formData.companyName}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, companyName: e.target.value }))
                    }
                    className="input-field"
                  />
                  <textarea
                    placeholder="Description"
                    value={formData.companyDescription}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, companyDescription: e.target.value }))
                    }
                    className="input-field"
                    rows="3"
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={formData.companyLocation}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, companyLocation: e.target.value }))
                    }
                    className="input-field"
                  />
                  <input
                    type="url"
                    placeholder="Website"
                    value={formData.companyWebsite}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, companyWebsite: e.target.value }))
                    }
                    className="input-field"
                  />
                  <div className="flex gap-4">
                    <button onClick={handleCreateCompany} className="btn-primary flex-1">
                      Save
                    </button>
                    <button
                      onClick={() => setShowCompanyForm(false)}
                      className="btn-secondary flex-1"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Jobs Tab */}
      {activeTab === 'jobs' && (
        <div>
          <button onClick={() => setShowJobForm(true)} className="btn-primary mb-6 flex items-center gap-2">
            <FaPlus /> Post New Job
          </button>

          {jobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {jobs.map((job) => (
                <div key={job._id} className="card">
                  <h3 className="text-xl font-bold mb-2">{job.title}</h3>
                  <p className="text-gray-600 mb-4">{job.location}</p>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{job.description}</p>
                  <div className="flex justify-between items-center">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        job.status === 'Open'
                          ? 'bg-green-100 text-green-600'
                          : 'bg-red-100 text-red-600'
                      }`}
                    >
                      {job.status}
                    </span>
                    <button
                      onClick={() => handleDeleteJob(job._id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card text-center py-12">
              <p className="text-gray-600 mb-4">No jobs posted yet</p>
              <button onClick={() => setShowJobForm(true)} className="btn-primary">
                Post Your First Job
              </button>
            </div>
          )}

          {/* Job Form */}
          {showJobForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-8 max-w-md w-full max-h-96 overflow-y-auto">
                <h3 className="text-2xl font-bold mb-4">Post a New Job</h3>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Job Title"
                    value={jobFormData.title}
                    onChange={(e) =>
                      setJobFormData((prev) => ({ ...prev, title: e.target.value }))
                    }
                    className="input-field"
                  />
                  <textarea
                    placeholder="Description"
                    value={jobFormData.description}
                    onChange={(e) =>
                      setJobFormData((prev) => ({ ...prev, description: e.target.value }))
                    }
                    className="input-field"
                    rows="3"
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={jobFormData.location}
                    onChange={(e) =>
                      setJobFormData((prev) => ({ ...prev, location: e.target.value }))
                    }
                    className="input-field"
                  />
                  <select
                    value={jobFormData.jobType}
                    onChange={(e) =>
                      setJobFormData((prev) => ({ ...prev, jobType: e.target.value }))
                    }
                    className="input-field"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                  <select
                    value={jobFormData.experienceLevel}
                    onChange={(e) =>
                      setJobFormData((prev) => ({ ...prev, experienceLevel: e.target.value }))
                    }
                    className="input-field"
                  >
                    <option value="">Select Experience Level</option>
                    <option value="Junior">Junior</option>
                    <option value="Mid">Mid</option>
                    <option value="Senior">Senior</option>
                  </select>
                  <textarea
                    placeholder="Requirements (one per line)"
                    value={jobFormData.requirements}
                    onChange={(e) =>
                      setJobFormData((prev) => ({ ...prev, requirements: e.target.value }))
                    }
                    className="input-field"
                    rows="3"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      placeholder="Min Salary"
                      value={jobFormData.salary.min}
                      onChange={(e) =>
                        setJobFormData((prev) => ({
                          ...prev,
                          salary: { ...prev.salary, min: parseInt(e.target.value) || 0 },
                        }))
                      }
                      className="input-field"
                    />
                    <input
                      type="number"
                      placeholder="Max Salary"
                      value={jobFormData.salary.max}
                      onChange={(e) =>
                        setJobFormData((prev) => ({
                          ...prev,
                          salary: { ...prev.salary, max: parseInt(e.target.value) || 0 },
                        }))
                      }
                      className="input-field"
                    />
                  </div>
                  <div className="flex gap-4">
                    <button onClick={handleCreateJob} className="btn-primary flex-1">
                      Post
                    </button>
                    <button
                      onClick={() => setShowJobForm(false)}
                      className="btn-secondary flex-1"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Applications Tab */}
      {activeTab === 'applications' && (
        <div className="space-y-4">
          {applications.length > 0 ? (
            applications.map((app) => (
              <div key={app._id} className="card">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{app.userId?.name}</h3>
                    <p className="text-gray-600">{app.jobId?.title}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      app.status === 'Accepted'
                        ? 'bg-green-100 text-green-600'
                        : app.status === 'Rejected'
                        ? 'bg-red-100 text-red-600'
                        : 'bg-yellow-100 text-yellow-600'
                    }`}
                  >
                    {app.status}
                  </span>
                </div>
                <div className="flex gap-2">
                  <select
                    value={app.status}
                    onChange={(e) => handleUpdateApplicationStatus(app._id, e.target.value)}
                    className="input-field"
                  >
                    <option value="Applied">Applied</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Accepted">Accepted</option>
                  </select>
                </div>
              </div>
            ))
          ) : (
            <div className="card text-center py-12">
              <p className="text-gray-600">No applications yet</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RecruiterDashboard;
