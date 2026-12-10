const mongoose = require("mongoose");
const teamMemberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    role: {
      type: String,
      required: true,
      trim: true
    },
    department: {
      type: String,
      default: "General"
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active"
    }
  },
  {
    timestamps: true
  }
);
module.exports = mongoose.model("TeamMember", teamMemberSchema);
