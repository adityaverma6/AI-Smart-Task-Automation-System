const express = require("express");
const router = express.Router();
const multer = require("multer");
const pdfParse = require("pdf-parse");
const analyzeTask = require("../utils/aiService");

const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("file"), async (req, res) => {
  const fs = require("fs");

  const dataBuffer = fs.readFileSync(req.file.path);
  const pdfData = await pdfParse(dataBuffer);

  const summary = await analyzeTask(
    "Summarize this: " + pdfData.text.slice(0, 2000)
  );

  res.json({ summary });
});

module.exports = router;