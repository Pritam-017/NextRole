const express = require('express');
const {
  applyForJob,
  getMyApplications,
  getJobApplicants,
  updateApplicationStatus,
  getRecruiterApplications,
} = require('../controllers/applicationController');
const authMiddleware = require('../middleware/auth');
const roleMiddleware = require('../middleware/roleCheck');

const router = express.Router();

// Apply for job (job seeker only)
router.post('/apply', authMiddleware, roleMiddleware(['jobseeker']), applyForJob);

// Get user's applications (job seeker)
router.get('/my-applications', authMiddleware, roleMiddleware(['jobseeker']), getMyApplications);

// Get job applicants (recruiter)
router.get('/job/:jobId/applicants', authMiddleware, roleMiddleware(['recruiter']), getJobApplicants);

// Get all recruiter's applications
router.get('/recruiter/all', authMiddleware, roleMiddleware(['recruiter']), getRecruiterApplications);

// Update application status (recruiter)
router.put('/:applicationId/status', authMiddleware, roleMiddleware(['recruiter']), updateApplicationStatus);

module.exports = router;
