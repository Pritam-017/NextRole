const express = require('express');
const {
  createCompany,
  getMyCompany,
  updateCompany,
  getCompanyJobs,
  getPublicCompanyProfile,
} = require('../controllers/companyController');
const authMiddleware = require('../middleware/auth');
const roleMiddleware = require('../middleware/roleCheck');

const router = express.Router();

// Create company (recruiter only)
router.post('/', authMiddleware, roleMiddleware(['recruiter']), createCompany);

// Get my company (recruiter)
router.get('/my-company', authMiddleware, roleMiddleware(['recruiter']), getMyCompany);

// Update my company (recruiter)
router.put('/my-company', authMiddleware, roleMiddleware(['recruiter']), updateCompany);

// Get company jobs (recruiter)
router.get('/my-company/jobs', authMiddleware, roleMiddleware(['recruiter']), getCompanyJobs);

// Get public company profile
router.get('/:id', getPublicCompanyProfile);

module.exports = router;
