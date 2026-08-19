const Application = require("../models/Application");
const User = require("../models/User");
const Job = require("../models/Job");
const { sendSuccess, sendError } = require("../utils/response");

const getApplications = async (req, res) => {
  try {
    const { search, status, page = 1, limit = 20 } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { applicantName: { $regex: search, $options: "i" } },
        { jobTitle: { $regex: search, $options: "i" } },
        { company: { $regex: search, $options: "i" } },
      ];
    }

    if (status && status !== "All Statuses") {
      query.status = status;
    }

    const skip = (Number(page) - 1) * Number(limit);
    const items = await Application.find(query).populate("job", "title company location type").sort({ createdAt: -1 }).skip(skip).limit(Number(limit));
    const total = await Application.countDocuments(query);

    return sendSuccess(res, 200, "Applications fetched successfully", {
      applications: items,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / Number(limit)) || 1,
      },
    });
  } catch (error) {
    return sendError(res, 500, "Unable to fetch applications", error);
  }
};

const getApplicationById = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate("job").populate("applicant");

    if (!application) {
      return sendError(res, 404, "Application not found");
    }

    return sendSuccess(res, 200, "Application fetched successfully", { application });
  } catch (error) {
    if (error.name === "CastError") {
      return sendError(res, 400, "Invalid application id");
    }

    return sendError(res, 500, "Unable to fetch application", error);
  }
};

const getApplicationsByApplicant = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);

    if (!user) {
      return sendError(res, 404, "Applicant not found");
    }

    const applications = await Application.find({ email: user.email.toLowerCase() }).sort({ createdAt: -1 });
    return sendSuccess(res, 200, "Applicant applications fetched successfully", { applications });
  } catch (error) {
    if (error.name === "CastError") {
      return sendError(res, 400, "Invalid user id");
    }

    return sendError(res, 500, "Unable to fetch applications for applicant", error);
  }
};

const createApplication = async (req, res) => {
  try {
    const { jobId, applicantName, email, phone, location, coverLetter, experience, education, resume } = req.body;

    if (!jobId || !applicantName || !email || !phone || !location) {
      return sendError(res, 400, "Please provide all required application information");
    }

    const job = await Job.findById(jobId);

    if (!job) {
      return sendError(res, 404, "Job not found");
    }

    const applicant = await User.findOne({ email: email.toLowerCase() });

    const applicationPayload = {
      applicant: applicant ? applicant._id : null,
      applicantName,
      email: email.toLowerCase(),
      phone,
      location,
      job: job._id,
      jobTitle: job.title,
      company: job.company,
      coverLetter: coverLetter || "",
      experience: experience || "Not specified",
      education: education || "Not specified",
      resume: resume || "Resume selected",
      status: "Pending",
    };

    if (!applicant) {
      const user = await User.create({
        firstName: applicantName.split(" ")[0] || "Applicant",
        lastName: applicantName.split(" ").slice(1).join(" ") || "User",
        email: email.toLowerCase(),
        phone,
        password: "applicant@123",
        role: "applicant",
      });

      applicationPayload.applicant = user._id;
    }

    const existingApplication = await Application.findOne({ email: email.toLowerCase(), job: job._id });

    if (existingApplication) {
      return sendError(res, 409, "You have already applied for this job");
    }

    const application = await Application.create(applicationPayload);

    return sendSuccess(res, 201, "Application submitted successfully", { application });
  } catch (error) {
    if (error.code === 11000) {
      return sendError(res, 409, "You have already applied for this job");
    }

    return sendError(res, 500, "Unable to submit application", error);
  }
};

const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status || !["Pending", "Shortlisted", "Interview", "Rejected"].includes(status)) {
      return sendError(res, 400, "Invalid application status");
    }

    const application = await Application.findByIdAndUpdate(req.params.id, { status }, { new: true });

    if (!application) {
      return sendError(res, 404, "Application not found");
    }

    return sendSuccess(res, 200, "Application status updated successfully", { application });
  } catch (error) {
    if (error.name === "CastError") {
      return sendError(res, 400, "Invalid application id");
    }

    return sendError(res, 500, "Unable to update application status", error);
  }
};

const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ email: req.user.email.toLowerCase() }).sort({ createdAt: -1 });
    return sendSuccess(res, 200, "Your applications were fetched successfully", { applications });
  } catch (error) {
    return sendError(res, 500, "Unable to fetch your applications", error);
  }
};

module.exports = {
  getApplications,
  getApplicationById,
  getApplicationsByApplicant,
  createApplication,
  updateApplicationStatus,
  getMyApplications,
};
