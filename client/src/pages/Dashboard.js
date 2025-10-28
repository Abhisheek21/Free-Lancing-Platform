import React, { useState } from "react";
import "./Dashboard.css"; 
import Profile from "./Profile";
import Jobs from "./Jobs";
import AppliedJobs from "./AppliedJobs";
import EditProfile from "./EditProfile";
import JobDetails from "./JobDetails";
import Bidding from "./Bidding"; // Import Bidding Component

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("profile"); // Default to Profile Page
  const [bids, setBids] = useState([]); // Store placed bids

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Job Portal</h2>
        <ul>
          <li>
            <a href="#" onClick={() => setActiveTab("profile")}>Profile</a>
          </li>
          <li>
            <a href="#" onClick={() => setActiveTab("editProfile")}>Edit Profile</a>
          </li>
          <li>
            <a href="#" onClick={() => setActiveTab("jobs")}>Jobs</a>
          </li>
          <li>
            <a href="#" onClick={() => setActiveTab("appliedJobs")}>Applied Jobs</a>
          </li>
          <li>
            <a href="#" onClick={() => setActiveTab("jobDetails")}>Job Details</a>    
          </li>
          <li>
            <a href="#" onClick={() => setActiveTab("bidding")}>Bidding</a>    
          </li>
          <li className="logout">
            <a href="#">Logout</a>
          </li>
        </ul>
      </div>

      {/* Main Content (Changes Based on Sidebar Selection) */}
      <div className="main-content">
        {activeTab === "profile" && <Profile />}
        {activeTab === "editProfile" && <EditProfile />}
        {activeTab === "jobs" && <Jobs />}
        {activeTab === "appliedJobs" && <AppliedJobs bids={bids} />}
        {activeTab === "jobDetails" && <JobDetails />}
        {activeTab === "bidding" && <Bidding setBids={setBids} />}
      </div>
    </div>
  );
};

export default Dashboard;
