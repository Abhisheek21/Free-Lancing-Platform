import React, { useState, useEffect } from "react";
import "./AppliedJobs.css"; // Ensure you have CSS for styling

const AppliedJobs = () => {
    // Default job applications
    const defaultJobs = [
        { id: 1, title: "Frontend Development", company: "Google", status: "Pending" },
        { id: 2, title: "Backend Development", company: "Amazon", status: "Under Review" },
        { id: 3, title: "UI/UX Designing", company: "Microsoft", status: "Rejected" },
        { id: 4, title: "Full Stack Development", company: "Meta", status: "Accepted" },
        { id: 5, title: "Data Analyst", company: "IBM", status: "Pending" },
        { id: 6, title: "Cyber Security Specialist", company: "Cisco", status: "Under Review" }
    ];

    // Load jobs from localStorage OR use default if empty
    const [appliedJobs, setAppliedJobs] = useState(() => {
        const savedJobs = JSON.parse(localStorage.getItem("appliedJobs"));
        return savedJobs && savedJobs.length > 0 ? savedJobs : defaultJobs;
    });

    // Load withdrawn jobs from localStorage
    const [withdrawnJobs, setWithdrawnJobs] = useState(() => {
        return JSON.parse(localStorage.getItem("withdrawnJobs")) || [];
    });

    // Function to withdraw application
    const withdrawApplication = (id) => {
        const jobToWithdraw = appliedJobs.find(job => job.id === id);
        if (jobToWithdraw) {
            const updatedJobs = appliedJobs.filter(job => job.id !== id);
            const updatedWithdrawn = [...withdrawnJobs, jobToWithdraw];

            setAppliedJobs(updatedJobs);
            setWithdrawnJobs(updatedWithdrawn);

            localStorage.setItem("appliedJobs", JSON.stringify(updatedJobs));
            localStorage.setItem("withdrawnJobs", JSON.stringify(updatedWithdrawn));
        }
    };

    // Function to restore a withdrawn job
    const restoreApplication = (id) => {
        const jobToRestore = withdrawnJobs.find(job => job.id === id);
        if (jobToRestore) {
            const updatedWithdrawn = withdrawnJobs.filter(job => job.id !== id);
            const updatedApplied = [...appliedJobs, jobToRestore];

            setAppliedJobs(updatedApplied);
            setWithdrawnJobs(updatedWithdrawn);

            localStorage.setItem("appliedJobs", JSON.stringify(updatedApplied));
            localStorage.setItem("withdrawnJobs", JSON.stringify(updatedWithdrawn));
        }
    };

    // Ensure localStorage updates when appliedJobs or withdrawnJobs change
    useEffect(() => {
        localStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));
        localStorage.setItem("withdrawnJobs", JSON.stringify(withdrawnJobs));
    }, [appliedJobs, withdrawnJobs]);

    return (
        <div className="applied-jobs-container">
            <h2>Applied Jobs</h2>

            {appliedJobs.length > 0 ? (
                <div className="applied-jobs-list">
                    {appliedJobs.map(job => (
                        <div key={job.id} className="applied-job-card">
                            <h3>{job.title}</h3>
                            <p><strong>Company:</strong> {job.company}</p>
                            <p><strong>Status:</strong> 
                                <span className={`status ${job.status.toLowerCase()}`}> {job.status}</span>
                            </p>
                            <button className="withdraw-btn" onClick={() => withdrawApplication(job.id)}>
                                Withdraw Application
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="no-jobs">You haven’t applied for any jobs yet.</p>
            )}

            {/* Withdrawn Jobs Section */}
            {withdrawnJobs.length > 0 && (
                <div className="withdrawn-jobs-container">
                    <h2>Withdrawn Applications</h2>
                    <div className="withdrawn-jobs-list">
                        {withdrawnJobs.map(job => (
                            <div key={job.id} className="withdrawn-job-card">
                                <h3>{job.title}</h3>
                                <p><strong>Company:</strong> {job.company}</p>
                                <button className="restore-btn" onClick={() => restoreApplication(job.id)}>
                                    Restore Application
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AppliedJobs;
