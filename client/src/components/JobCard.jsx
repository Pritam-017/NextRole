import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaBriefcase, FaDollarSign } from 'react-icons/fa';

const JobCard = ({ job }) => {
  return (
    <Link to={`/job/${job._id}`}>
      <div className="card hover:shadow-lg transition cursor-pointer h-full">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-800">{job.title}</h3>
            <p className="text-gray-600">{job.companyId?.name || 'Company'}</p>
          </div>
          <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
            {job.jobType}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{job.description}</p>

        <div className="flex flex-col gap-2 mb-4 text-gray-600">
          <div className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-blue-600" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <FaBriefcase className="text-blue-600" />
            <span>{job.experienceLevel} Level</span>
          </div>
          {job.salary?.min && (
            <div className="flex items-center gap-2">
              <FaDollarSign className="text-blue-600" />
              <span>${job.salary.min} - ${job.salary.max}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 pt-4 border-t">
          <span className="text-sm text-gray-500">
            Posted {new Date(job.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default JobCard;
