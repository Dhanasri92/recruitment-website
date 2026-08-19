const Job = require("../models/Job");
const Application = require("../models/Application");
const { sendSuccess, sendError } = require("../utils/response");

const getJobs = async (req, res) => {
  try {
    const { search, category, type, status, page = 1, limit = 10 } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { company: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
      ];
    }

    if (category && category !== "All Categories") {
      query.category = category;
    }

    if (type && type !== "All Types") {
      query.type = type;
    }

    if (status && status !== "All Statuses") {
      query.status = status;
    }

    const skip = (Number(page) - 1) * Number(limit);
    const items = await Job.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit));
    const total = await Job.countDocuments(query);

    return sendSuccess(res, 200, "Jobs fetched successfully", {
      jobs: items,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / Number(limit)) || 1,
      },
    });
  } catch (error) {
    return sendError(res, 500, "Unable to fetch jobs", error);
  }
};

const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return sendError(res, 404, "Job not found");
    }

    return sendSuccess(res, 200, "Job fetched successfully", { job });
  } catch (error) {
    if (error.name === "CastError") {
      return sendError(res, 400, "Invalid job id");
    }

    return sendError(res, 500, "Unable to fetch job", error);
  }
};

const createJob = async (req, res) => {
  try {
    const { title, company, location, category, type, experience, salary, description } = req.body;

    if (!title || !company || !location || !category || !type || !experience || !description) {
      return sendError(res, 400, "Please provide all required job information");
    }

    const job = await Job.create({
      title,
      company,
      location,
      category,
      type,
      experience,
      salary: salary || "Not disclosed",
      description,
      status: "Active",
    });

    return sendSuccess(res, 201, "Job created successfully", { job });
  } catch (error) {
    return sendError(res, 500, "Unable to create job", error);
  }
};

const updateJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!job) {
      return sendError(res, 404, "Job not found");
    }

    return sendSuccess(res, 200, "Job updated successfully", { job });
  } catch (error) {
    if (error.name === "CastError") {
      return sendError(res, 400, "Invalid job id");
    }

    return sendError(res, 500, "Unable to update job", error);
  }
};

const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return sendError(res, 404, "Job not found");
    }

    await Application.deleteMany({ job: job._id });
    await Job.findByIdAndDelete(req.params.id);

    return sendSuccess(res, 200, "Job deleted successfully", { id: req.params.id });
  } catch (error) {
    if (error.name === "CastError") {
      return sendError(res, 400, "Invalid job id");
    }

    return sendError(res, 500, "Unable to delete job", error);
  }
};

const toggleJobStatus = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return sendError(res, 404, "Job not found");
    }

    job.status = job.status === "Active" ? "Inactive" : "Active";
    await job.save();

    return sendSuccess(res, 200, "Job status updated successfully", { job });
  } catch (error) {
    if (error.name === "CastError") {
      return sendError(res, 400, "Invalid job id");
    }

    return sendError(res, 500, "Unable to update job status", error);
  }
};

module.exports = { getJobs, getJobById, createJob, updateJob, deleteJob, toggleJobStatus };
