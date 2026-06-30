const mongoose = require("mongoose");

const analysisSchema = new mongoose.Schema(
  {
    userEmail: {
      type: String,
      required: true,
    },

    fileName: {
      type: String,
      required: true,
    },

    score: {
      type: Number,
      required: true,
    },

    foundSkills: [String],

    missingSkills: [String],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Analysis",
  analysisSchema
);