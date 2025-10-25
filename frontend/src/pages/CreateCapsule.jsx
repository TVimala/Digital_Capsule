import React, { useState } from "react";
import axios from "axios";
// import "./CreateCapsule.css";

const CreateCapsule = () => {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    email: "",
    unlockDate: "",
  });
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("Uploading...");

    const data = new FormData();
    data.append("title", formData.title);
    data.append("content", formData.content);
    data.append("email", formData.email);
    data.append("unlockDate", formData.unlockDate);
    if (file) data.append("file", file);

    try {
      await axios.post("http://localhost:5000/api/capsules", data);
      setMessage("✅ Capsule created successfully!");
      setFormData({ title: "", content: "", email: "", unlockDate: "" });
      setFile(null);
    } catch (error) {
      setMessage("❌ Failed to create capsule");
    }
  };

  return (
    <div className="container create-container">
      <h2 className="text-center mb-4 fw-bold">Create a New Capsule</h2>
      <form onSubmit={handleSubmit} className="shadow p-4 rounded bg-light">
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            name="title"
            className="form-control"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Message</label>
          <textarea
            name="content"
            className="form-control"
            rows="3"
            value={formData.content}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email (for reminder)</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Unlock Date</label>
          <input
            type="date"
            name="unlockDate"
            className="form-control"
            value={formData.unlockDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Upload Image/Video</label>
          <input type="file" className="form-control" onChange={handleFileChange} />
        </div>

        <button type="submit" className="btn btn-primary w-100">Create Capsule</button>
        {message && <p className="mt-3 text-center fw-bold">{message}</p>}
      </form>
    </div>
  );
};

export default CreateCapsule;
