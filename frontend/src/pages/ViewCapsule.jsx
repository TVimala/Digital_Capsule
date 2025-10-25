import React, { useEffect, useState } from "react";
import axios from "axios";
import CapsuleCard from "../components/CapsuleCard";
// import "./ViewCapsule.css";

const ViewCapsule = () => {
  const [capsules, setCapsules] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/capsules").then((res) => {
      setCapsules(res.data);
    });
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="fw-bold text-center mb-4">Your Capsules</h2>
      <div className="row">
        {capsules.map((cap) => (
          <div className="col-md-4 mb-4" key={cap._id}>
            <CapsuleCard capsule={cap} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewCapsule;
