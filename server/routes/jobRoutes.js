const express = require('express');
const { getAllJobs, getJobById, createJob, updateJob, deleteJob } = require('../controllers/jobController');
const authMiddleware = require('../middleware/auth');
const roleMiddleware = require('../middleware/roleCheck');

const router = express.Router();

// Get all jobs (public)
router.get('/', getAllJobs);

// Get job by ID (public)
router.get('/:id', getJobById);

// Create job (recruiter only)
router.post('/', authMiddleware, roleMiddleware(['recruiter']), createJob);

// Update job (recruiter owner only)
router.put('/:id', authMiddleware, roleMiddleware(['recruiter']), updateJob);

// Delete job (recruiter owner only)
router.delete('/:id', authMiddleware, roleMiddleware(['recruiter']), deleteJob);

module.exports = router;
