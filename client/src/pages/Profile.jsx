import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { userService, applicationService } from '../services/api';
import { FaUser, FaEdit, FaDownload } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const [profile, setProfile] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    skills: [],
    experience: '',
  });

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    setLoading(true);
    try {
      const profileRes = await userService.getProfile();
      setProfile(profileRes.data);
      setFormData({
        name: profileRes.data.name,
        email: profileRes.data.email,
        phone: profileRes.data.phone || '',
        location: profileRes.data.location || '',
        skills: profileRes.data.skills || [],
        experience: profileRes.data.experience || '',
      });

      if (user.role === 'jobseeker') {
        const appsRes = await applicationService.getMyApplications();
        setApplications(appsRes.data);
      }
    } catch (error) {
      toast.error('Error loading profile');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSkillsChange = (e) => {
    const skills = e.target.value.split(',').map((s) => s.trim());
    setFormData((prev) => ({ ...prev, skills }));
  };

  const handleSaveProfile = async () => {
    try {
      await userService.updateProfile(formData);
      toast.success('Profile updated successfully!');
      setEditing(false);
      fetchProfileData();
    } catch (error) {
      toast.error('Error updating profile');
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      await userService.uploadResume(file);
      toast.success('Resume uploaded successfully!');
      fetchProfileData();
    } catch (error) {
      toast.error('Error uploading resume');
    }
  };

  if (loading) {
    return <div className="container py-12 text-center">Loading profile...</div>;
  }

  return (
    <div className="container py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div>
          <div className="card">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl">
                <FaUser />
              </div>
              <div>
                <h2 className="text-2xl font-bold">{profile?.name}</h2>
                <p className="text-gray-600 capitalize">{user?.role}</p>
              </div>
            </div>

            <button
              onClick={() => (editing ? handleSaveProfile() : setEditing(true))}
              className="w-full btn-primary mb-4 flex items-center justify-center gap-2"
            >
              <FaEdit /> {editing ? 'Save Profile' : 'Edit Profile'}
            </button>

            {user?.role === 'jobseeker' && (
              <label className="w-full btn-secondary block text-center cursor-pointer mb-4">
                <FaDownload className="inline mr-2" />
                Upload Resume
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleResumeUpload}
                  className="hidden"
                />
              </label>
            )}

            {profile?.resume && (
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700 font-semibold text-sm block text-center"
              >
                View Resume
              </a>
            )}
          </div>
        </div>

        {/* Profile Details */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  disabled={!editing}
                  className="input-field disabled:bg-gray-100"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={!editing}
                  className="input-field disabled:bg-gray-100"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  disabled={!editing}
                  className="input-field disabled:bg-gray-100"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  disabled={!editing}
                  className="input-field disabled:bg-gray-100"
                />
              </div>

              {user?.role === 'jobseeker' && (
                <>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Skills (comma-separated)
                    </label>
                    <textarea
                      name="skills"
                      value={formData.skills.join(', ')}
                      onChange={handleSkillsChange}
                      disabled={!editing}
                      className="input-field disabled:bg-gray-100"
                      rows="2"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Experience</label>
                    <textarea
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      disabled={!editing}
                      className="input-field disabled:bg-gray-100"
                      rows="3"
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Applications */}
          {user?.role === 'jobseeker' && applications.length > 0 && (
            <div className="card mt-8">
              <h3 className="text-2xl font-bold mb-4">My Applications</h3>
              <div className="space-y-4">
                {applications.map((app) => (
                  <div key={app._id} className="border-b pb-4 last:border-b-0">
                    <h4 className="font-bold text-lg">{app.jobId?.title}</h4>
                    <p className="text-gray-600">{app.jobId?.companyId?.name}</p>
                    <div className="flex justify-between items-center mt-2">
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
                      <span className="text-gray-500 text-sm">
                        {new Date(app.appliedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
