const { analyzeResume } = require("../services/aiService");
const fs = require("fs");
const pdfParse = require("pdf-parse");

const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No resume uploaded.",
      });
    }

    // Read uploaded PDF
    const pdfBuffer = fs.readFileSync(req.file.path);

    // Extract text from PDF
    const data = await pdfParse(pdfBuffer);

    // Delete uploaded file
    fs.unlinkSync(req.file.path);

    // Send extracted text to AI
    const aiResult = await analyzeResume(data.text);

    return res.status(200).json({
      success: true,
      analysis: aiResult,
    });

  } catch (error) {
    console.log("========== BACKEND ERROR ==========");

    if (error.response) {
      console.log("STATUS:", error.response.status);
      console.log(
        "DATA:",
        JSON.stringify(error.response.data, null, 2)
      );
    } else {
      console.log("ERROR:", error.message);
    }

    console.log("===================================");

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  uploadResume,
};