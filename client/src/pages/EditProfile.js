import React, { useState } from "react";
import "./EditProfile.css"; // Import CSS

const EditProfile = () => {
  const [profilePic, setProfilePic] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [password, setPassword] = useState("");

  // Function to handle file upload
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setProfilePic(URL.createObjectURL(file));
  };

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!name || !email || !phone || !bio || !password) {
      alert("All fields are required!");
      return;
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address!");
      return;
    }

    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
      alert("Phone number must be 10 digits!");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters long!");
      return;
    }

    alert("Changes successfully made! ✅");
  };

  return (
    <div className="edit-profile-container">
      <h1>Edit Profile</h1>

      <form onSubmit={handleSubmit}>
        {/* Profile Picture Upload */}
        <div className="profile-pic-container">
          <label className="profile-pic-label">
            <input type="file" accept="image/*" onChange={handleFileChange} />
            {profilePic ? (
              <img src={profilePic} alt="Profile Preview" className="profile-pic" />
            ) : (
              <div className="profile-placeholder">Upload Profile Picture</div>
            )}
          </label>
        </div>

        {/* Name */}
        <label>Name:</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />

        {/* Email */}
        <label>Email:</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

        {/* Phone */}
        <label>Phone Number:</label>
        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />

        {/* Bio */}
        <label>Bio:</label>
        <textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Tell us about yourself..."></textarea>

        {/* Password */}
        <label>New Password:</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

        {/* Save Button */}
        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
};

export default EditProfile;
