import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { jobService, applicationService } from '../services/api';
import { FaMapMarkerAlt, FaBriefcase, FaDollarSign, FaArrowLeft } from 'react-icons/fa';
import toast from 'react-hot-toast';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState(null);

  useEffect(() => {
    fetchJob();
    if (user?.id) {
      checkApplicationStatus();
    }
  }, [id, user?.id]);

  const fetchJob = async () => {
    setLoading(true);
    try {
      const response = await jobService.getJobById(id);
      setJob(response.data);
    } catch (error) {
      toast.error('Error loading job details');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const checkApplicationStatus = async () => {
    try {
      const response = await applicationService.getMyApplications();
      const myApplication = response.data.find((app) => app.jobId?._id === id);
      if (myApplication) {
        setApplicationStatus(myApplication.status);
        if (myApplication.status !== 'Rejected') {
          setApplied(true);
        }
      }
    } catch (error) {
      console.error('Error checking application status:', error);
    }
  };

  const handleApply = async () => {
    if (!user) {
      navigate('/login');
      toast.error('Please login to apply');
      return;
    }

    if (user.role !== 'jobseeker') {
      toast.error('Only job seekers can apply for jobs');
      return;
    }

    setApplying(true);
    try {
      await applicationService.applyForJob({ jobId: id });
      setApplied(true);
      setApplicationStatus('Applied');
      toast.success('Application submitted successfully!');
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Error applying for job';
      toast.error(errorMsg);
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-12 text-center">
        <p className="text-gray-600">Loading job details...</p>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="container py-12 text-center">
        <p className="text-gray-600">Job not found</p>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <button
        onClick={() => navigate('/jobs')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-semibold"
      >
        <FaArrowLeft /> Back to Jobs
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-4xl font-bold text-gray-800 mb-2">{job.title}</h1>
                <p className="text-xl text-gray-600">{job.companyId?.name || 'Company'}</p>
              </div>
              <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-semibold">
                {job.jobType}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8 pb-8 border-b">
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-blue-600 text-xl" />
                <div>
                  <p className="text-gray-500 text-sm">Location</p>
                  <p className="font-semibold">{job.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FaBriefcase className="text-blue-600 text-xl" />
                <div>
                  <p className="text-gray-500 text-sm">Experience</p>
                  <p className="font-semibold">{job.experienceLevel}</p>
                </div>
              </div>
              {job.salary?.min && (
                <div className="flex items-center gap-3">
                  <FaDollarSign className="text-blue-600 text-xl" />
                  <div>
                    <p className="text-gray-500 text-sm">Salary</p>
                    <p className="font-semibold">${job.salary.min}K - ${job.salary.max}K</p>
                  </div>
                </div>
              )}
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Job Description</h2>
              <p className="text-gray-700 mb-6 whitespace-pre-wrap">{job.description}</p>

              {job.requirements && job.requirements.length > 0 && (
                <>
                  <h3 className="text-xl font-bold mb-3">Requirements</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
                    {job.requirements.map((req, idx) => (
                      <li key={idx}>{req}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>

        <div>
          <div className="card sticky top-4">
            <button
              onClick={handleApply}
              disabled={applying || (applied && applicationStatus !== 'Rejected')}
              className={`w-full mb-4 px-6 py-2 rounded-lg font-semibold transition ${
                applied && applicationStatus !== 'Rejected'
                  ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50'
              }`}
            >
              {applying ? 'Applying...' : applied && applicationStatus !== 'Rejected' ? 'Applied' : applicationStatus === 'Rejected' ? 'Apply Again' : 'Apply Now'}
            </button>

            {job.companyId && (
              <div className="border-t pt-4">
                <h3 className="font-bold mb-3">About Company</h3>
                <p className="text-gray-600 text-sm mb-4">{job.companyId.description}</p>
                {job.companyId.website && (
                  <a
                    href={job.companyId.website.startsWith('http') ? job.companyId.website : `https://${job.companyId.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 font-semibold text-sm"
                  >
                    Visit Website →
                  </a>
                )}
              </div>
            )}

            <div className="border-t mt-4 pt-4">
              <p className="text-gray-500 text-sm">
                Posted on {new Date(job.createdAt).toLocaleDateString()}
              </p>
              <p className="text-gray-500 text-sm">
                Applicants: {job.applicants?.length || 0}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
