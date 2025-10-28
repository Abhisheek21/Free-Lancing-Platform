import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/Sidebar"; // Import Sidebar
import "./ProjectDetails.css";

const ProjectDetails = () => {
    const { projectId } = useParams();
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProjectDetails = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/projects/${projectId}`);
                setProject(response.data);
            } catch (err) {
                console.error("Error fetching project details:", err);
                setError("Failed to load project details.");
            } finally {
                setLoading(false);
            }
        };

        fetchProjectDetails();
    }, [projectId]);

    if (loading) return <p>Loading project details...</p>;
    if (error) return <p>{error}</p>;
    if (!project) return <p>Project not found.</p>;

    return (
        <div className="project-container">
            {/* Sidebar */}
            <Sidebar />

            {/* Project Details */}
            <div className="project-details">
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <p><strong>Budget:</strong> ${project.budget}</p>
            </div>
        </div>
    );
};

export default ProjectDetails;
