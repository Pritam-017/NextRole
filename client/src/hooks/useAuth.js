import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

const useAuth = () => {
  const { user, token, isLoading } = useSelector((state) => state.auth);

  const isAuthenticated = !!token && !!user;
  const isJobSeeker = user?.role === 'jobseeker';
  const isRecruiter = user?.role === 'recruiter';
  const isAdmin = user?.role === 'admin';

  return {
    user,
    token,
    isLoading,
    isAuthenticated,
    isJobSeeker,
    isRecruiter,
    isAdmin,
  };
};

export default useAuth;
