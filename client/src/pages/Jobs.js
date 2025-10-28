import React, { useState, useEffect } from "react";
import "./Jobs.css"; // Ensure you have CSS for styling

const Jobs = () => {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [savedJobs, setSavedJobs] = useState([]);

    // Load saved jobs from localStorage on component mount
    useEffect(() => {
        const storedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];
        setSavedJobs(storedJobs);
    }, []);

    const jobList = [
        { id: 1, title: "Frontend Developer", company: "Google", location: "Remote", salary: "$90k - $120k" },
        { id: 2, title: "Backend Developer", company: "Amazon", location: "New York", salary: "$100k - $130k" },
        { id: 3, title: "UI/UX Designer", company: "Microsoft", location: "San Francisco", salary: "$80k - $100k" },
        { id: 4, title: "Full Stack Developer", company: "Meta", location: "Remote", salary: "$110k - $140k" }
    ];

    const filteredJobs = jobList.filter(job =>
        (filter === "All" || job.title.includes(filter)) &&
        job.title.toLowerCase().includes(search.toLowerCase())
    );

    // Save job function
    const saveJob = (job) => {
        const updatedSavedJobs = [...savedJobs, job];
        setSavedJobs(updatedSavedJobs);
        localStorage.setItem("savedJobs", JSON.stringify(updatedSavedJobs));
        alert("✅ Job saved successfully!");
    };

    // Apply Now function (confirmation only)
    const applyForJob = (job) => {
        alert(`🎉 You have successfully applied for ${job.title} at ${job.company}!`);
    };

    return (
        <div className="jobs-container">
            <h2>Find Your Dream Job</h2>

            {/* Search and Filter */}
            <div className="job-controls">
                <input 
                    type="text" 
                    placeholder="Search for jobs..." 
                    value={search} 
                    onChange={(e) => setSearch(e.target.value)} 
                />
                <select onChange={(e) => setFilter(e.target.value)}>
                    <option value="All">All Jobs</option>
                    <option value="Frontend">Frontend Developer</option>
                    <option value="Backend">Backend Developer</option>
                    <option value="UI/UX">UI/UX Designer</option>
                    <option value="Full Stack">Full Stack Developer</option>
                </select>
            </div>

            {/* Job Listings */}
            <div className="job-list">
                {filteredJobs.length > 0 ? (
                    filteredJobs.map(job => (
                        <div key={job.id} className="job-card">
                            <h3>{job.title}</h3>
                            <p><strong>Company:</strong> {job.company}</p>
                            <p><strong>Location:</strong> {job.location}</p>
                            <p><strong>Salary:</strong> {job.salary}</p>
                            <button className="apply-btn" onClick={() => applyForJob(job)}>Apply Now</button>
                            <button className="save-btn" onClick={() => saveJob(job)}>Save Job</button>
                        </div>
                    ))
                ) : (
                    <p>No jobs found.</p>
                )}
            </div>
        </div>
    );
};

export default Jobs;
