import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaBriefcase, FaUsers, FaClock } from 'react-icons/fa';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-4">Welcome to NextRole</h1>
            <p className="text-xl mb-6 text-blue-100">
              Your gateway to finding the perfect job or hiring top talent
            </p>
            <div className="flex gap-4">
              <Link to="/jobs" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition flex items-center gap-2">
                Browse Jobs <FaArrowRight />
              </Link>
              <Link to="/register" className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center">Why Choose NextRole?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card">
              <FaBriefcase className="text-4xl text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold mb-3">For Job Seekers</h3>
              <p className="text-gray-600 mb-4">
                Search thousands of job openings, apply easily, and track your applications in one place.
              </p>
              <Link to="/register" className="text-blue-600 font-semibold hover:text-blue-700">
                Create Account →
              </Link>
            </div>

            <div className="card">
              <FaUsers className="text-4xl text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold mb-3">For Recruiters</h3>
              <p className="text-gray-600 mb-4">
                Post jobs, find qualified candidates, and manage your hiring process efficiently.
              </p>
              <Link to="/register" className="text-blue-600 font-semibold hover:text-blue-700">
                Post a Job →
              </Link>
            </div>

            <div className="card">
              <FaClock className="text-4xl text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Save Time</h3>
              <p className="text-gray-600 mb-4">
                Our intelligent platform connects the right people with the right opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-50 py-12">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Next Role?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of job seekers and recruiters who have found success on NextRole.
          </p>
          <Link to="/jobs" className="btn-primary inline-block">
            Explore Jobs Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
