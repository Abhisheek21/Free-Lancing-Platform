import React from "react";

const JobDetails = () => {
  return (
    <div className="job-details">
      <h2>Job Details</h2> {/* Removed (ID: {id}) from the heading */}

      {/* Company Description Section */}
      <section>
        <h3>About Our Company</h3>
        <p>
          We are a leading freelancing platform connecting skilled professionals with businesses worldwide.  
          Our mission is to provide high-quality freelance opportunities in various domains, including UI/UX,  
          web development, graphic design, and more.  
          We believe in flexibility, creativity, and empowering freelancers to achieve their career goals.
        </p>
      </section>

      {/* Project Type & Duration Criteria */}
      <section>
        <h3>Project Requirements</h3>
        <ul>
          <li>We accept projects in <strong>UI/UX design, web development, graphic design, and content writing</strong>.</li>
          <li>Projects must align with our platform’s quality standards and client needs.</li>
          <li>Short-term and long-term projects are both accepted, with durations ranging from <strong>1 week to 6 months</strong>.</li>
          <li>Freelancers should have prior experience or a strong portfolio to showcase their skills.</li>
          <li>Projects requiring team collaboration should specify the required skill set in advance.</li>
        </ul>
      </section>
    </div>
  );
};

export default JobDetails;
