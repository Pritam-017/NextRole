const Company = require('../models/Company');
const Job = require('../models/Job');

const createCompany = async (req, res) => {
  try {
    const { name, description, location, website, industry, companySize } = req.body;

    const company = new Company({
      name,
      description,
      location,
      website,
      industry,
      companySize,
      recruiterId: req.user.userId,
    });

    await company.save();

    res.status(201).json({
      message: 'Company created successfully',
      company,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error creating company', error: error.message });
  }
};

const getMyCompany = async (req, res) => {
  try {
    const company = await Company.findOne({ recruiterId: req.user.userId });

    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    res.status(200).json(company);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching company', error: error.message });
  }
};

const updateCompany = async (req, res) => {
  try {
    const { name, description, location, website, industry, companySize } = req.body;

    const company = await Company.findOne({ recruiterId: req.user.userId });

    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    if (name) company.name = name;
    if (description) company.description = description;
    if (location) company.location = location;
    if (website) company.website = website;
    if (industry) company.industry = industry;
    if (companySize) company.companySize = companySize;

    await company.save();

    res.status(200).json({
      message: 'Company updated successfully',
      company,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating company', error: error.message });
  }
};

const getCompanyJobs = async (req, res) => {
  try {
    const company = await Company.findOne({ recruiterId: req.user.userId });

    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    const jobs = await Job.find({ companyId: company._id }).sort({ createdAt: -1 });

    res.status(200).json(jobs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching company jobs', error: error.message });
  }
};

const getPublicCompanyProfile = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id).populate(
      'recruiterId',
      'name email phone'
    );

    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    const jobs = await Job.find({ companyId: company._id, isActive: true });

    res.status(200).json({
      company,
      jobs,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching company profile', error: error.message });
  }
};

module.exports = { createCompany, getMyCompany, updateCompany, getCompanyJobs, getPublicCompanyProfile };
