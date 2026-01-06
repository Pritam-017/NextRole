import React from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">NextRole</h3>
            <p className="text-gray-400">Your gateway to finding the perfect job or hiring top talent.</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">For Job Seekers</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/jobs" className="hover:text-white">Browse Jobs</Link></li>
              <li><Link to="/register" className="hover:text-white">Create Account</Link></li>
              <li><Link to="/profile" className="hover:text-white">My Profile</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">For Recruiters</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/register" className="hover:text-white">Post a Job</Link></li>
              <li><a href="#" className="hover:text-white">Pricing</a></li>
              <li><a href="#" className="hover:text-white">Resources</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white text-2xl"><FaLinkedin /></a>
              <a href="#" className="text-gray-400 hover:text-white text-2xl"><FaGithub /></a>
              <a href="#" className="text-gray-400 hover:text-white text-2xl"><FaTwitter /></a>
            </div>
          </div>
        </div>
        <hr className="border-gray-700 my-8" />
        <div className="flex justify-between items-center">
          <p className="text-gray-400">&copy; 2024 NextRole. All rights reserved.</p>
          <div className="flex gap-4 text-gray-400">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
