import React from "react";

const CapsuleCard = ({ capsule }) => {
  const isUnlocked = new Date(capsule.unlockDate) <= new Date();

  return (
    <div className="card shadow-lg rounded">
      {capsule.fileUrl && (
        capsule.fileUrl.endsWith(".mp4") ? (
          <video className="card-img-top" controls src={capsule.fileUrl}></video>
        ) : (
          <img src={capsule.fileUrl} className="card-img-top" alt="Capsule Media" />
        )
      )}
      <div className="card-body">
        <h5 className="card-title fw-bold">{capsule.title}</h5>
        <p className="card-text">
          {isUnlocked ? capsule.content : "🔒 Locked until " + capsule.unlockDate}
        </p>
        <p className="text-muted small">Unlock Date: {capsule.unlockDate}</p>
      </div>
    </div>
  );
};

export default CapsuleCard;
