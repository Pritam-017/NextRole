import React from 'react';

const AdminDashboard = () => {
  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <h3 className="text-gray-500 text-sm font-semibold mb-2">Total Users</h3>
          <p className="text-4xl font-bold text-blue-600">0</p>
        </div>
        <div className="card">
          <h3 className="text-gray-500 text-sm font-semibold mb-2">Total Jobs</h3>
          <p className="text-4xl font-bold text-blue-600">0</p>
        </div>
        <div className="card">
          <h3 className="text-gray-500 text-sm font-semibold mb-2">Total Applications</h3>
          <p className="text-4xl font-bold text-blue-600">0</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-2xl font-bold mb-4">Pending Recruiter Verification</h2>
        <p className="text-gray-600 text-center py-8">No pending verifications</p>
      </div>
    </div>
  );
};

export default AdminDashboard;
