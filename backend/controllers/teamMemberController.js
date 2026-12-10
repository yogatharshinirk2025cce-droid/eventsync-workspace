const TeamMember = require("../models/TeamMember");
const getTeamMembers = async (req, res) => {
  try {
    const members = await TeamMember.find().sort({ createdAt: -1 });
    res.status(200).json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const createTeamMember = async (req, res) => {
  try {
    const { name, email, role, department, status } = req.body;
    if (!name || !email || !role) {
      return res.status(400).json({
        message: "Name, email and role are required"
      });
    }
    const existingMember = await TeamMember.findOne({ email });
    if (existingMember) {
      return res.status(400).json({
        message: "A team member with this email already exists"
      });
    }
    const member = await TeamMember.create({
      name,
      email,
      role,
      department,
      status
    });
    res.status(201).json({
      message: "Team member added successfully",
      member
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const updateTeamMember = async (req, res) => {
  try {
    const member = await TeamMember.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );
    if (!member) {
      return res.status(404).json({
        message: "Team member not found"
      });
    }
    res.status(200).json({
      message: "Team member updated successfully",
      member
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const deleteTeamMember = async (req, res) => {
  try {
    const member = await TeamMember.findByIdAndDelete(req.params.id);
    if (!member) {
      return res.status(404).json({
        message: "Team member not found"
      });
    }
    res.status(200).json({
      message: "Team member deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
module.exports = {
  getTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember
};
