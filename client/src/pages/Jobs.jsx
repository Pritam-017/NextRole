import React, { useState, useEffect } from 'react';
import { jobService } from '../services/api';
import JobSearch from '../components/JobSearch';
import JobCard from '../components/JobCard';
import { FaSpinner } from 'react-icons/fa';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});

  const fetchJobs = async (page = 1) => {
    setLoading(true);
    try {
      const response = await jobService.getAllJobs({ page, limit: 10 });
      setJobs(response.data.jobs);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSearch = (results) => {
    setJobs(results);
  };

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8">Explore Jobs</h1>

      <JobSearch onSearch={handleSearch} />

      {loading ? (
        <div className="flex justify-center items-center py-12">
          <FaSpinner className="text-4xl text-blue-600 animate-spin" />
        </div>
      ) : jobs.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>

          {pagination.pages > 1 && (
            <div className="flex justify-center gap-2">
              {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => fetchJobs(page)}
                  className={`px-4 py-2 rounded-lg font-semibold ${
                    pagination.page === page
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No jobs found. Try adjusting your search criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Jobs;
