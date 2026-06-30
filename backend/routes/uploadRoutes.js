const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const pdfParse = require("pdf-parse");
const analyzeResume = require("../utils/analyzeResume");
const Analysis = require("../models/Analysis");


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Upload + Extract Text
router.post("/", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const filePath = req.file.path;

    const dataBuffer = fs.readFileSync(filePath);

    const pdfData = await pdfParse(dataBuffer);
    const analysis = analyzeResume(pdfData.text);
    await Analysis.create({
  userEmail: req.body.userEmail,
  fileName: req.file.filename,
  score: analysis.score,
  foundSkills: analysis.foundSkills,
  missingSkills: analysis.missingSkills,
});

   res.json({
  message: "Resume analyzed successfully",
  file: req.file.filename,
  text: pdfData.text,
  analysis,
});

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
router.get("/history/:email", async (req, res) => {
  try {
    const analyses = await Analysis.find({
      userEmail: req.params.email,
    }).sort({ createdAt: -1 });

    res.json(analyses);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;