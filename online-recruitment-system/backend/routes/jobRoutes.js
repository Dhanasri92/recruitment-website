const express = require("express");
const {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  toggleJobStatus,
} = require("../controllers/jobController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.get("/", getJobs);
router.get("/:id", getJobById);
router.post("/", protect, authorize("admin"), createJob);
router.put("/:id", protect, authorize("admin"), updateJob);
router.delete("/:id", protect, authorize("admin"), deleteJob);
router.patch("/:id/toggle-status", protect, authorize("admin"), toggleJobStatus);

module.exports = router;
