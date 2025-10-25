const mongoose = require("mongoose");

const capsuleSchema = new mongoose.Schema({
  title: String,
  content: String,
  email: String,
  unlockDate: Date,
  fileUrl: String,   // local path of uploaded image/video
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Capsule", capsuleSchema);
