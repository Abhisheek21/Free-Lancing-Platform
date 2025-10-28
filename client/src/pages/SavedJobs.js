import React, { useState, useEffect } from "react";
import "./SavedJobs.css"; // Ensure you create this CSS file

const SavedJobs = () => {
    const [savedJobs, setSavedJobs] = useState([]);

    useEffect(() => {
        const storedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];
        setSavedJobs(storedJobs);
    }, []);

    // Function to remove a saved job
    const removeSavedJob = (id) => {
        const updatedJobs = savedJobs.filter(job => job.id !== id);
        setSavedJobs(updatedJobs);
        localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));
    };

    return (
        <div className="saved-jobs-container">
            <h2>Saved Jobs</h2>

            {savedJobs.length > 0 ? (
                <div className="saved-jobs-list">
                    {savedJobs.map(job => (
                        <div key={job.id} className="saved-job-card">
                            <h3>{job.title}</h3>
                            <p><strong>Company:</strong> {job.company}</p>
                            <p><strong>Location:</strong> {job.location}</p>
                            <p><strong>Salary:</strong> {job.salary}</p>
                            <button className="remove-btn" onClick={() => removeSavedJob(job.id)}>
                                Remove from Saved
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <p>No saved jobs yet.</p>
            )}
        </div>
    );
};

export default SavedJobs;
