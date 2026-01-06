import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { FaBriefcase, FaUser, FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container flex justify-between items-center py-4">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-blue-600">
          <FaBriefcase /> NextRole
        </Link>

        <div className="flex gap-6 items-center">
          <Link to="/jobs" className="text-gray-700 hover:text-blue-600 font-semibold">
            Jobs
          </Link>

          {user ? (
            <>
              <span className="text-gray-700 font-semibold">
                Welcome, {user.name}
              </span>

              {user.role === 'recruiter' && (
                <Link to="/recruiter/dashboard" className="btn-primary">
                  Dashboard
                </Link>
              )}

              {user.role === 'admin' && (
                <Link to="/admin/dashboard" className="btn-primary">
                  Admin
                </Link>
              )}

              {user.role === 'jobseeker' && (
                <Link to="/profile" className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
                  <FaUser /> Profile
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-700 hover:text-red-600"
              >
                <FaSignOutAlt /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-700 hover:text-blue-600 font-semibold">
                Login
              </Link>
              <Link to="/register" className="btn-primary">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
