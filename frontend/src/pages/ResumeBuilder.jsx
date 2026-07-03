import React, { useState, useRef } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
  Document,
  Packer,
  Paragraph,
  HeadingLevel,
  TextRun,
} from "docx";

import { saveAs } from "file-saver";

export default function ResumeBuilder() {

  const resumeRef = useRef(null);

  const [skill, setSkill] = useState("");
  const [language, setLanguage] = useState("");

  const [education, setEducation] = useState({
    college: "",
    degree: "",
    year: "",
    cgpa: "",
  });

  const [project, setProject] = useState({
    title: "",
    tech: "",
    description: "",
    github: "",
  });

  const [experience, setExperience] = useState({
    company: "",
    role: "",
    duration: "",
    description: "",
  });

  const [certificate, setCertificate] = useState({
    name: "",
    organization: "",
    year: "",
  });

  const [achievement, setAchievement] = useState({
    title: "",
    description: "",
  });

  const [resume, setResume] = useState({
    personal: {
      fullName: "",
      jobTitle: "",
      email: "",
      phone: "",
      linkedin: "",
      github: "",
      portfolio: "",
      address: "",
    },

    objective: "",

    education: [],
    skills: [],
    projects: [],
    experience: [],
    certificates: [],
    achievements: [],
    languages: [],
  });

  const saveResume = async () => {
    try {
      await axios.post(
        "http://localhost:4000/api/resumebuilder/save",
        resume
      );

      alert("Resume Saved Successfully!");
    } catch (err) {
      console.log(err);

      if (err.response) {
        alert(err.response.data.message);
      } else {
        alert(err.message);
      }
    }
  };
  const loadResume = async () => {
  try {
    const res = await axios.get(
      "http://localhost:4000/api/resumebuilder"
    );

    if (res.data.length > 0) {
      setResume(res.data[res.data.length - 1]);

      alert("Resume Loaded Successfully!");
    } else {
      alert("No Resume Found");
    }
  } catch (err) {
    console.log(err);
    alert("Error Loading Resume");
  }
};

  const improveResume = async () => {

  try {

    const res = await axios.post(

      "http://localhost:4000/api/resumebuilder/improve",

      resume

    );

    console.log("SUCCESS:", res.data);

    setResume(res.data.improved);

    alert("Resume Improved Successfully!");

  } catch (err) {

    console.log("FULL ERROR:", err);

    if (err.response) {

      console.log("Backend Response:", err.response.data);

      alert(err.response.data.message);

    } else {

      alert(err.message);

    }

  }

};

  const downloadPDF = async () => {
    const input = resumeRef.current;

    const canvas = await html2canvas(input, {
      scale: 2,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();

    const pdfHeight =
      (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(
      imgData,
      "PNG",
      0,
      0,
      pdfWidth,
      pdfHeight
    );

    pdf.save("Resume.pdf");
  };
    const downloadDOCX = async () => {
  const doc = new Document({
    sections: [
      {
        children: [

          new Paragraph({
            heading: HeadingLevel.TITLE,
            children: [
              new TextRun({
                text: resume.personal.fullName || "Resume",
                bold: true,
                size: 36,
              }),
            ],
          }),

          new Paragraph(
            `${resume.personal.jobTitle}`
          ),

          new Paragraph(
            `${resume.personal.email} | ${resume.personal.phone}`
          ),

          new Paragraph(
            `${resume.personal.linkedin}`
          ),

          new Paragraph(
            `${resume.personal.github}`
          ),

          new Paragraph(
            `${resume.personal.portfolio}`
          ),

          new Paragraph(
            `${resume.personal.address}`
          ),

          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            text: "Career Objective",
          }),

          new Paragraph(resume.objective),

          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            text: "Education",
          }),

          ...resume.education.flatMap((edu) => [
            new Paragraph({
              children: [
                new TextRun({
                  text: edu.degree,
                  bold: true,
                }),
              ],
            }),
            new Paragraph(edu.college),
            new Paragraph(edu.year),
            new Paragraph(`CGPA: ${edu.cgpa}`),
          ]),

          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            text: "Skills",
          }),

          ...resume.skills.map(
            (skill) => new Paragraph(`• ${skill}`)
          ),

          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            text: "Projects",
          }),

          ...resume.projects.flatMap((pro) => [
            new Paragraph({
              children: [
                new TextRun({
                  text: pro.title,
                  bold: true,
                }),
              ],
            }),
            new Paragraph(pro.tech),
            new Paragraph(pro.description),
            new Paragraph(pro.github),
          ]),

          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            text: "Experience",
          }),

          ...resume.experience.flatMap((exp) => [
            new Paragraph({
              children: [
                new TextRun({
                  text: exp.role,
                  bold: true,
                }),
              ],
            }),
            new Paragraph(exp.company),
            new Paragraph(exp.duration),
            new Paragraph(exp.description),
          ]),

          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            text: "Certificates",
          }),

          ...resume.certificates.map(
            (cert) =>
              new Paragraph(
                `${cert.name} - ${cert.organization} (${cert.year})`
              )
          ),

          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            text: "Achievements",
          }),

          ...resume.achievements.map(
            (ach) =>
              new Paragraph(
                `${ach.title} - ${ach.description}`
              )
          ),

          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            text: "Languages",
          }),

          ...resume.languages.map(
            (lang) => new Paragraph(lang)
          ),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);

  saveAs(blob, "Resume.docx");
};

    return (
      <div
        style={{
          display: "flex",
          height: "100vh",
          background: "#1e1e1e",
          color: "white",
        }}
      >
        {/* Left Panel */}

        <div
          style={{
            width: "40%",
            padding: "20px",
            overflowY: "auto",
            borderRight: "1px solid #444",
          }}
        >
          <h2>Resume Builder</h2>

          <hr />

          <h3>👤 Personal</h3>

          <input
    type="text"
    placeholder="Full Name"
    value={resume.personal.fullName}
    onChange={(e) =>
      setResume({
        ...resume,
        personal: {
          ...resume.personal,
          fullName: e.target.value,
        },
      })
    }
    style={{
      width: "100%",
      padding: "10px",
    }}
  />
          <br /><br />

          <input
    type="text"
    placeholder="Job Title"
    value={resume.personal.jobTitle}
    onChange={(e) =>
      setResume({
        ...resume,
        personal: {
          ...resume.personal,
          jobTitle: e.target.value,
        },
      })
    }
    style={{
      width: "100%",
      padding: "10px",
    }}
  />
          <br /><br />

          <input
    type="email"
    placeholder="Email"
    value={resume.personal.email}
    onChange={(e) =>
      setResume({
        ...resume,
        personal: {
          ...resume.personal,
          email: e.target.value,
        },
      })
    }
    style={{
      width: "100%",
      padding: "10px",
    }}
  />
          <br /><br />

          <input
    type="text"
    placeholder="Phone"
    value={resume.personal.phone}
    onChange={(e) =>
      setResume({
        ...resume,
        personal: {
          ...resume.personal,
          phone: e.target.value,
        },
      })
    }
    style={{
      width: "100%",
      padding: "10px",
    }}
  />
          <br /><br />

          <input
    type="text"
    placeholder="LinkedIn"
    value={resume.personal.linkedin}
    onChange={(e) =>
      setResume({
        ...resume,
        personal: {
          ...resume.personal,
          linkedin: e.target.value,
        },
      })
    }
    style={{
      width: "100%",
      padding: "10px",
    }}
  />
          <br /><br />

          <input
    type="text"
    placeholder="Github"
    value={resume.personal.github}
    onChange={(e) =>
      setResume({
        ...resume,
        personal: {
          ...resume.personal,
          github: e.target.value,
        },
      })
    }
    style={{
      width: "100%",
      padding: "10px",
    }}
  />
          <br /><br />

          <input
    type="text"
    placeholder="Portfolio"
    value={resume.personal.portfolio}
    onChange={(e) =>
      setResume({
        ...resume,
        personal: {
          ...resume.personal,
          portfolio: e.target.value,
        },
      })
    }
    style={{
      width: "100%",
      padding: "10px",
    }}
  />
          <br /><br />

          <textarea
    rows={3}
    placeholder="Address"
    value={resume.personal.address}
    onChange={(e) =>
      setResume({
        ...resume,
        personal: {
          ...resume.personal,
          address: e.target.value,
        },
      })
    }
    style={{
      width: "100%",
      padding: "10px",
    }}
  />

          <hr />

          <h3>🎯 Objective</h3>

          <textarea
    rows={5}
    placeholder="Career Objective"
    value={resume.objective}
    onChange={(e) =>
      setResume({
        ...resume,
        objective: e.target.value,
      })
    }
    style={{
      width: "100%",
      padding: "10px",
    }}
  />

          <hr />

          <h3>🎓 Education</h3>

  <input
    placeholder="College"
    value={education.college}
    onChange={(e) =>
      setEducation({
        ...education,
        college: e.target.value,
      })
    }
    style={{ width: "100%", padding: "10px" }}
  />

  <br /><br />

  <input
    placeholder="Degree"
    value={education.degree}
    onChange={(e) =>
      setEducation({
        ...education,
        degree: e.target.value,
      })
    }
    style={{ width: "100%", padding: "10px" }}
  />

  <br /><br />

  <input
    placeholder="Passing Year"
    value={education.year}
    onChange={(e) =>
      setEducation({
        ...education,
        year: e.target.value,
      })
    }
    style={{ width: "100%", padding: "10px" }}
  />

  <br /><br />

  <input
    placeholder="CGPA"
    value={education.cgpa}
    onChange={(e) =>
      setEducation({
        ...education,
        cgpa: e.target.value,
      })
    }
    style={{ width: "100%", padding: "10px" }}
  />

  <br /><br />

  <button
    onClick={() => {

      setResume({
        ...resume,
        education: [
          ...resume.education,
          education,
        ],
      });

      setEducation({
        college: "",
        degree: "",
        year: "",
        cgpa: "",
      });

    }}
  >
  ➕ Add Education
  </button>
          <div style={{ marginTop: "15px" }}>
    {resume.education.map((edu, index) => (
      <div
        key={index}
        style={{
          background: "#333",
          padding: "10px",
          marginBottom: "10px",
          borderRadius: "8px",
        }}
      >
        <strong>{edu.degree}</strong>

        <br />

        {edu.college}

        <br />

        {edu.year}

        <br />

        CGPA : {edu.cgpa}
      </div>
    ))}
  </div>
          <hr />

          <h3>💻 Skills</h3>

  <input
    type="text"
    placeholder="Enter Skill"
    value={skill}
    onChange={(e) => setSkill(e.target.value)}
    style={{
      width: "100%",
      padding: "10px",
    }}
  />

  <br /><br />

  <button
    onClick={() => {

      if (!skill.trim()) return;

      setResume({
        ...resume,
        skills: [...resume.skills, skill],
      });

      setSkill("");

    }}
  >
  ➕ Add Skill
  </button>
          <div
    style={{
      display: "flex",
      flexWrap: "wrap",
      gap: "10px",
      marginTop: "15px",
    }}
  >

    {resume.skills.map((item, index) => (

      <span
        key={index}
        style={{
          background: "#4caf50",
          color: "white",
          padding: "6px 12px",
          borderRadius: "20px",
        }}
      >
        {item}
      </span>

    ))}

  </div>

          <hr />

          <h3>🚀 Projects</h3>

  <input
    placeholder="Project Title"
    value={project.title}
    onChange={(e) =>
      setProject({
        ...project,
        title: e.target.value,
      })
    }
    style={{ width: "100%", padding: "10px" }}
  />

  <br /><br />

  <input
    placeholder="Technologies Used"
    value={project.tech}
    onChange={(e) =>
      setProject({
        ...project,
        tech: e.target.value,
      })
    }
    style={{ width: "100%", padding: "10px" }}
  />

  <br /><br />

  <textarea
    rows={4}
    placeholder="Project Description"
    value={project.description}
    onChange={(e) =>
      setProject({
        ...project,
        description: e.target.value,
      })
    }
    style={{ width: "100%", padding: "10px" }}
  />

  <br /><br />

  <input
    placeholder="GitHub Link"
    value={project.github}
    onChange={(e) =>
      setProject({
        ...project,
        github: e.target.value,
      })
    }
    style={{ width: "100%", padding: "10px" }}
  />

  <br /><br />

  <button
    onClick={() => {
      setResume({
        ...resume,
        projects: [...resume.projects, project],
      });

      setProject({
        title: "",
        tech: "",
        description: "",
        github: "",
      });
    }}
  >
  ➕ Add Project
  </button>

  <div style={{ marginTop: "15px" }}>
    {resume.projects.map((pro, index) => (
      <div
        key={index}
        style={{
          background: "#333",
          padding: "10px",
          marginBottom: "10px",
          borderRadius: "8px",
        }}
      >
        <strong>{pro.title}</strong>

        <br />

        {pro.tech}

        <br />

        {pro.description}

        <br />

        {pro.github}
      </div>
    ))}
  </div>

          <hr />

          <h3>💼 Experience</h3>

  <input
    placeholder="Company Name"
    value={experience.company}
    onChange={(e) =>
      setExperience({
        ...experience,
        company: e.target.value,
      })
    }
    style={{ width: "100%", padding: "10px" }}
  />

  <br /><br />

  <input
    placeholder="Role"
    value={experience.role}
    onChange={(e) =>
      setExperience({
        ...experience,
        role: e.target.value,
      })
    }
    style={{ width: "100%", padding: "10px" }}
  />

  <br /><br />

  <input
    placeholder="Duration"
    value={experience.duration}
    onChange={(e) =>
      setExperience({
        ...experience,
        duration: e.target.value,
      })
    }
    style={{ width: "100%", padding: "10px" }}
  />

  <br /><br />

  <textarea
    rows={4}
    placeholder="Work Description"
    value={experience.description}
    onChange={(e) =>
      setExperience({
        ...experience,
        description: e.target.value,
      })
    }
    style={{ width: "100%", padding: "10px" }}
  />

  <br /><br />

  <button
    onClick={() => {
      setResume({
        ...resume,
        experience: [...resume.experience, experience],
      });

      setExperience({
        company: "",
        role: "",
        duration: "",
        description: "",
      });
    }}
  >
  ➕ Add Experience
  </button>

  <div style={{ marginTop: "15px" }}>
    {resume.experience.map((exp, index) => (
      <div
        key={index}
        style={{
          background: "#333",
          padding: "10px",
          marginBottom: "10px",
          borderRadius: "8px",
        }}
      >
        <strong>{exp.role}</strong>

        <br />

        {exp.company}

        <br />

        {exp.duration}
      </div>
    ))}
  </div>

          <hr />

          <h3>📜 Certificates</h3>

  <input
    placeholder="Certificate Name"
    value={certificate.name}
    onChange={(e) =>
      setCertificate({
        ...certificate,
        name: e.target.value,
      })
    }
    style={{ width: "100%", padding: "10px" }}
  />

  <br /><br />

  <input
    placeholder="Organization"
    value={certificate.organization}
    onChange={(e) =>
      setCertificate({
        ...certificate,
        organization: e.target.value,
      })
    }
    style={{ width: "100%", padding: "10px" }}
  />

  <br /><br />

  <input
    placeholder="Year"
    value={certificate.year}
    onChange={(e) =>
      setCertificate({
        ...certificate,
        year: e.target.value,
      })
    }
    style={{ width: "100%", padding: "10px" }}
  />

  <br /><br />

  <button
    onClick={() => {
      setResume({
        ...resume,
        certificates: [
          ...resume.certificates,
          certificate,
        ],
      });

      setCertificate({
        name: "",
        organization: "",
        year: "",
      });
    }}
  >
  ➕ Add Certificate
  </button>

  <div style={{ marginTop: "15px" }}>
    {resume.certificates.map((cert, index) => (
      <div
        key={index}
        style={{
          background: "#333",
          padding: "10px",
          borderRadius: "8px",
          marginBottom: "10px",
        }}
      >
        <strong>{cert.name}</strong>

        <br />

        {cert.organization}

        <br />

        {cert.year}
      </div>
    ))}
  </div>

          <hr />

          <h3>🏆 Achievements</h3>

  <input
    placeholder="Achievement Title"
    value={achievement.title}
    onChange={(e) =>
      setAchievement({
        ...achievement,
        title: e.target.value,
      })
    }
    style={{ width: "100%", padding: "10px" }}
  />

  <br /><br />

  <textarea
    rows={4}
    placeholder="Achievement Description"
    value={achievement.description}
    onChange={(e) =>
      setAchievement({
        ...achievement,
        description: e.target.value,
      })
    }
    style={{ width: "100%", padding: "10px" }}
  />

  <br /><br />

  <button
    onClick={() => {
      setResume({
        ...resume,
        achievements: [
          ...resume.achievements,
          achievement,
        ],
      });

      setAchievement({
        title: "",
        description: "",
      });
    }}
  >
  ➕ Add Achievement
  </button>

  <div style={{ marginTop: "15px" }}>
    {resume.achievements.map((ach, index) => (
      <div
        key={index}
        style={{
          background: "#333",
          padding: "10px",
          borderRadius: "8px",
          marginBottom: "10px",
        }}
      >
        <strong>{ach.title}</strong>

        <br />

        {ach.description}
      </div>
    ))}
  </div>

          <hr />

          <h3>🌍 Languages</h3>

  <input
    type="text"
    placeholder="Enter Language"
    value={language}
    onChange={(e) => setLanguage(e.target.value)}
    style={{
      width: "100%",
      padding: "10px",
    }}
  />

  <br /><br />

  <button
    onClick={() => {

      if (!language.trim()) return;

      setResume({
        ...resume,
        languages: [
          ...resume.languages,
          language,
        ],
      });

      setLanguage("");

    }}
  >
  ➕ Add Language
  </button>

  <div
    style={{
      display: "flex",
      flexWrap: "wrap",
      gap: "10px",
      marginTop: "15px",
    }}
  >

    {resume.languages.map((lang, index) => (

      <span
        key={index}
        style={{
          background: "#2196f3",
          color: "white",
          padding: "6px 12px",
          borderRadius: "20px",
        }}
      >
        {lang}
      </span>

    ))}

  </div>

          <hr />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <button onClick={saveResume}>
    💾 Save Resume
  </button>
            <button onClick={loadResume}>
  📂 Load Resume
</button>
            <button onClick={improveResume}>
    ✨ Improve Resume
  </button>
            <button onClick={downloadPDF}>
    📄 Download PDF
  </button>
            <button onClick={downloadDOCX}>
  📝 Download DOCX
</button>
          </div>
        </div>

        {/* Right Panel */}

        <div
    ref={resumeRef}
    style={{
      width: "60%",
      padding: "30px",
      overflowY: "auto",
      background: "#ffffff",
      color: "#000",
    }}
  >
          <h2 style={{ textAlign: "center" }}>📄 Live Resume Preview</h2>

          <hr />

          <h1>{resume.personal.fullName || "Your Name"}</h1>

  <h3>{resume.personal.jobTitle}</h3>

  <p>
  📧 {resume.personal.email} |
  📞 {resume.personal.phone}
  </p>

  <p>
  🔗 {resume.personal.linkedin}
  </p>

  <p>
  💻 {resume.personal.github}
  </p>

  <p>
  🌐 {resume.personal.portfolio}
  </p>
  <p>{resume.personal.address}</p>

  <hr />

  <h2>Career Objective</h2>

  <p>{resume.objective}</p>
  <hr />

  <h2>Education</h2>

  {resume.education.map((edu, index) => (

    <div key={index}>

      <h4>{edu.degree}</h4>

      <p>{edu.college}</p>

      <p>{edu.year}</p>

      <p>CGPA: {edu.cgpa}</p>

    </div>

  ))}

  <hr />

  <h2>Skills</h2>
  <hr />

  <ul>

    {resume.skills.map((skill, index) => (

      <li key={index}>{skill}</li>

    ))}

  </ul>
  <hr />

  <h2>Projects</h2>

  {resume.projects.map((pro, index) => (
    <div key={index} style={{ marginBottom: "20px" }}>
      <h3>{pro.title}</h3>

      <strong>{pro.tech}</strong>

      <p>{pro.description}</p>

      <p>{pro.github}</p>
    </div>
  ))}
  <hr />

  <h2>Experience</h2>

  {resume.experience.map((exp, index) => (
    <div key={index} style={{ marginBottom: "20px" }}>
      <h3>{exp.role}</h3>

      <strong>{exp.company}</strong>

      <p>{exp.duration}</p>

      <p>{exp.description}</p>
    </div>
  ))}
  <hr />

  <h2>Certificates</h2>

  {resume.certificates.map((cert, index) => (
    <div key={index}>
      <h4>{cert.name}</h4>

      <p>{cert.organization}</p>

      <p>{cert.year}</p>
    </div>
  ))}
  <hr />

  <h2>Achievements</h2>

  {resume.achievements.map((ach, index) => (
    <div key={index} style={{ marginBottom: "15px" }}>
      <h4>{ach.title}</h4>

      <p>{ach.description}</p>
    </div>
  ))}
  <hr />

  <h2>Languages</h2>

  <ul>

    {resume.languages.map((lang, index) => (

      <li key={index}>{lang}</li>

    ))}

  </ul>
        </div>
      </div>
    );
  }