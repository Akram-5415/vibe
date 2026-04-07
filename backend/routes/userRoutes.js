const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

// Upload route
router.post("/upload-profile", upload.single("profilePic"), (req, res) => {
  try {
    res.json({
      message: "File uploaded successfully",
      file: req.file
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;