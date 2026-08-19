const express = require("express");
const {
  getApplications,
  getApplicationById,
  getApplicationsByApplicant,
  createApplication,
  updateApplicationStatus,
  getMyApplications,
} = require("../controllers/applicationController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.get("/", protect, authorize("admin"), getApplications);
router.get("/me", protect, getMyApplications);
router.get("/applicant/:userId", protect, authorize("admin"), getApplicationsByApplicant);
router.get("/:id", protect, authorize("admin"), getApplicationById);
router.post("/", protect, createApplication);
router.patch("/:id/status", protect, authorize("admin"), updateApplicationStatus);

module.exports = router;
