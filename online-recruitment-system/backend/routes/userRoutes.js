const express = require("express");
const {
  getAllUsers,
  getUserById,
  getCurrentUserProfile,
  updateCurrentUserProfile,
} = require("../controllers/userController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.get("/", protect, authorize("admin"), getAllUsers);
router.get("/me", protect, getCurrentUserProfile);
router.put("/me", protect, updateCurrentUserProfile);
router.get("/:id", protect, authorize("admin"), getUserById);

module.exports = router;
