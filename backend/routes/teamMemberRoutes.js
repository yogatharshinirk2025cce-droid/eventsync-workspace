const express = require("express");
const router = express.Router();
const {
  getTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember
} = require("../controllers/teamMemberController");
const { protect } = require("../middleware/authMiddleware");
router.get("/", protect, getTeamMembers);
router.post("/", protect, createTeamMember);
router.put("/:id", protect, updateTeamMember);
router.delete("/:id", protect, deleteTeamMember);
module.exports = router;
