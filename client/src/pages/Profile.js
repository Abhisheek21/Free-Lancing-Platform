import React from "react";
import "./Profile.css";

const Profile = () => {
  return (
    <div className="profile-container">
      {/* Centered Team Title at the Top */}
      <h1 className="team-title"><strong>TEAM</strong></h1>

      <div className="profile-section">
        <div className="profile-card">
          <img src="/images/image.jpg" alt="Raghavendra" className="profile-img" />
          <h2>ABC</h2>
          <p><strong>Role:</strong> Backend Developer</p>
          <p><strong>Experience:</strong> 6 years</p>
          <p><strong>Passionate:</strong> App Development</p>
        </div>

        <div className="profile-card">
          <img src="/images/image.jpg" alt="Abhishek" className="profile-img" />
          <h2>XYZ</h2>
          <p><strong>Role:</strong> Frontend Developer</p>
          <p><strong>Experience:</strong> 5 years</p>
          <p><strong>Passionate:</strong> UI/UX Development</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
