const Job = require('../models/Job');
const Company = require('../models/Company');

const getAllJobs = async (req, res) => {
  try {
    const { location, jobType, experienceLevel, search, page = 1, limit = 10 } = req.query;

    const filter = { isActive: true, status: 'Open' };
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (jobType) filter.jobType = jobType;
    if (experienceLevel) filter.experienceLevel = experienceLevel;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const jobs = await Job.find(filter)
      .populate('companyId')
      .populate('recruiterId', 'name email')
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Job.countDocuments(filter);

    res.status(200).json({
      jobs,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching jobs', error: error.message });
  }
};

const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('companyId')
      .populate('recruiterId', 'name email');

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.status(200).json(job);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching job', error: error.message });
  }
};

const createJob = async (req, res) => {
  try {
    const { title, description, requirements, salary, jobType, location, experienceLevel, companyId } = req.body;

    const job = new Job({
      title,
      description,
      requirements,
      salary,
      jobType,
      location,
      experienceLevel,
      companyId,
      recruiterId: req.user.userId,
    });

    await job.save();
    await job.populate('companyId');

    res.status(201).json({
      message: 'Job created successfully',
      job,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error creating job', error: error.message });
  }
};

const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.recruiterId.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to update this job' });
    }

    const { title, description, requirements, salary, jobType, location, experienceLevel, status } = req.body;

    if (title) job.title = title;
    if (description) job.description = description;
    if (requirements) job.requirements = requirements;
    if (salary) job.salary = salary;
    if (jobType) job.jobType = jobType;
    if (location) job.location = location;
    if (experienceLevel) job.experienceLevel = experienceLevel;
    if (status) job.status = status;

    await job.save();

    res.status(200).json({
      message: 'Job updated successfully',
      job,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating job', error: error.message });
  }
};

const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.recruiterId.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this job' });
    }

    await Job.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Job deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error deleting job', error: error.message });
  }
};

module.exports = { getAllJobs, getJobById, createJob, updateJob, deleteJob };
