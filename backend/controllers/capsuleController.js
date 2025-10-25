const Capsule = require("../models/Capsule");

exports.createCapsule = async (req, res) => {
  try {
    const { title, content, email, unlockDate } = req.body;
    let fileUrl = null;

    if (req.file) {
      fileUrl = `/uploads/${req.file.filename}`; // relative path for frontend
    }

    const newCapsule = new Capsule({
      title,
      content,
      email,
      unlockDate,
      fileUrl,
    });

    await newCapsule.save();
    res.json({ message: "✅ Capsule created successfully", capsule: newCapsule });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create capsule" });
  }
};

exports.getAllCapsules = async (req, res) => {
  try {
    const capsules = await Capsule.find().sort({ createdAt: -1 });
    res.json(capsules);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch capsules" });
  }
};
