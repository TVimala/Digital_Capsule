const express = require("express");
const multer = require("multer");
const path = require("path");
const { createCapsule, getAllCapsules } = require("../controllers/capsuleController");

const router = express.Router();

// Multer storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // store inside backend/uploads
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// Routes
router.post("/", upload.single("file"), createCapsule);
router.get("/", getAllCapsules);

module.exports = router;
