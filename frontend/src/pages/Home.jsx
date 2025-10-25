import React from "react";

const Home = () => {
  return (
    <div className="home-container text-center">
      <h1 className="display-4 fw-bold mb-3">Welcome to Your Digital Time Capsule 🚀</h1>
      <p className="lead text-muted mb-5">
        Create, lock, and relive your memories in the future. Upload text, photos, and videos — all sealed until your chosen date.
      </p>
      <img
        src="https://cdn-icons-png.flaticon.com/512/807/807255.png"
        alt="time capsule"
        className="home-img"
      />
    </div>
  );
};

export default Home;
