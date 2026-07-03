import React from "react";

export default function Jobs() {

  const jobs = [

    {
      company: "Amazon",
      role: "SDE Intern",
      location: "Hyderabad",
      stipend: "₹40,000/month"
    },

    {
      company: "Microsoft",
      role: "Software Engineer Intern",
      location: "Bangalore",
      stipend: "₹50,000/month"
    },

    {
      company: "Adobe",
      role: "Frontend Intern",
      location: "Noida",
      stipend: "₹30,000/month"
    }

  ];

  return (

    <div
      style={{
        padding: "30px",
        background: "#1e1e1e",
        minHeight: "100vh",
        color: "white"
      }}
    >

      <h1>💼 Jobs & Internships</h1>

      {jobs.map((job, index) => (

        <div
          key={index}
          style={{
            background: "#222",
            padding: "20px",
            borderRadius: "10px",
            marginBottom: "15px"
          }}
        >

          <h3>{job.role}</h3>

          <p>🏢 {job.company}</p>

          <p>📍 {job.location}</p>

          <p>💰 {job.stipend}</p>

          <button
            style={{
              padding: "10px 20px",
              background: "#28a745",
              color: "white",
              border: "none",
              cursor: "pointer"
            }}
          >
            Apply
          </button>

        </div>

      ))}

    </div>

  );

}