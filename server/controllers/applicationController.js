const Application = require('../models/Application');
const Job = require('../models/Job');

const applyForJob = async (req, res) => {
  try {
    const { jobId } = req.body;

    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      jobId,
      userId: req.user.userId,
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'Already applied for this job' });
    }

    const application = new Application({
      jobId,
      userId: req.user.userId,
      resume: req.body.resume,
      coverLetter: req.body.coverLetter,
    });

    await application.save();

    // Add user to job applicants
    await Job.findByIdAndUpdate(jobId, {
      $push: { applicants: req.user.userId },
    });

    res.status(201).json({
      message: 'Application submitted successfully',
      application,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error applying for job', error: error.message });
  }
};

const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ userId: req.user.userId })
      .populate('jobId')
      .populate('jobId.companyId')
      .sort({ createdAt: -1 });

    res.status(200).json(applications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching applications', error: error.message });
  }
};

const getJobApplicants = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.recruiterId.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to view applicants' });
    }

    const applications = await Application.find({ jobId })
      .populate('userId', 'name email phone location skills resume')
      .sort({ createdAt: -1 });

    res.status(200).json(applications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching applicants', error: error.message });
  }
};

const updateApplicationStatus = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status } = req.body;

    const application = await Application.findById(applicationId).populate('jobId');
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (application.jobId.recruiterId.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to update application' });
    }

    application.status = status;
    await application.save();

    res.status(200).json({
      message: 'Application status updated',
      application,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating application', error: error.message });
  }
};

const getRecruiterApplications = async (req, res) => {
  try {
    const jobs = await Job.find({ recruiterId: req.user.userId });
    const jobIds = jobs.map((job) => job._id);

    const applications = await Application.find({ jobId: { $in: jobIds } })
      .populate('userId', 'name email phone location skills')
      .populate('jobId', 'title')
      .sort({ createdAt: -1 });

    res.status(200).json(applications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching applications', error: error.message });
  }
};

module.exports = { applyForJob, getMyApplications, getJobApplicants, updateApplicationStatus, getRecruiterApplications };
