import React, { useState, useRef } from "react";
import api from "../services/api";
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
import "../styles/resume.css";

const SAMPLE_RESUME = {
  personal: {
    fullName: "Alex Morgan",
    jobTitle: "Senior Full Stack Software Engineer",
    email: "alex.morgan@example.com",
    phone: "+1 (555) 234-5678",
    linkedin: "linkedin.com/in/alexmorgan",
    github: "github.com/alexmorgan",
    portfolio: "alexmorgan.dev",
    address: "San Francisco, CA, USA",
  },
  objective: "Results-driven Software Engineer with 4+ years of experience designing scalable microservices, high-performance web applications, and AI-powered interfaces. Passionate about writing clean code and improving system architecture.",
  education: [
    {
      college: "Stanford University",
      degree: "B.S. in Computer Science",
      year: "2018 - 2022",
      cgpa: "3.9 / 4.0",
    },
  ],
  skills: [
    "JavaScript (ES6+)", "TypeScript", "React.js", "Node.js", "Python",
    "TailwindCSS", "PostgreSQL", "Docker", "REST APIs", "Git & CI/CD"
  ],
  projects: [
    {
      title: "Placement Prep AI Portal",
      tech: "React, Node.js, OpenAI API, PostgreSQL",
      description: "Built an intelligent student placement preparation platform featuring live AI mock interviews, resume optimization, and real-time ATS scoring.",
      github: "github.com/alexmorgan/placement-prep",
    },
    {
      title: "Distributed Task Scheduler",
      tech: "Go, Redis, Docker, gRPC",
      description: "Designed a high-throughput async task queue system capable of handling 50,000+ jobs/minute with automated retry logic and metrics dashboard.",
      github: "github.com/alexmorgan/task-scheduler",
    },
  ],
  experience: [
    {
      company: "TechNova Solutions",
      role: "Full Stack Engineer",
      duration: "2022 - Present",
      description: "Led frontend architecture refactoring reducing load times by 45%. Implemented robust backend microservices handling 1M+ daily requests.",
    },
    {
      company: "Innovate Labs",
      role: "Software Engineering Intern",
      duration: "Summer 2021",
      description: "Developed interactive data visualization dashboards using React and Chart.js, boosting user engagement metrics by 30%.",
    },
  ],
  certificates: [
    {
      name: "AWS Certified Solutions Architect",
      organization: "Amazon Web Services",
      year: "2023",
    },
    {
      name: "Meta Front-End Developer Professional Certificate",
      organization: "Coursera",
      year: "2022",
    },
  ],
  achievements: [
    {
      title: "1st Place - Stanford AI Hackathon",
      description: "Built a real-time accessibility voice translation app among 120 competing engineering teams.",
    },
  ],
  languages: ["English (Native)", "Spanish (Professional)", "German (Basic)"],
};

export default function ResumeBuilder() {
  const resumeRef = useRef(null);

  const [activeTab, setActiveTab] = useState("personal");
  const [template, setTemplate] = useState("modern"); // 'modern' | 'classic' | 'minimal'
  const [isImproving, setIsImproving] = useState(false);

  // Sub-item draft state
  const [skillInput, setSkillInput] = useState("");
  const [languageInput, setLanguageInput] = useState("");

  const [educationDraft, setEducationDraft] = useState({
    college: "",
    degree: "",
    year: "",
    cgpa: "",
  });

  const [projectDraft, setProjectDraft] = useState({
    title: "",
    tech: "",
    description: "",
    github: "",
  });

  const [experienceDraft, setExperienceDraft] = useState({
    company: "",
    role: "",
    duration: "",
    description: "",
  });

  const [certificateDraft, setCertificateDraft] = useState({
    name: "",
    organization: "",
    year: "",
  });

  const [achievementDraft, setAchievementDraft] = useState({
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

  // Load sample data helper
  const handleLoadSample = () => {
    setResume(SAMPLE_RESUME);
  };

  const handleClearAll = () => {
    setResume({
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
  };

  const saveResume = async () => {
    try {
      await api.post("/api/resumebuilder/save", resume);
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
      const res = await api.get("/api/resumebuilder");
      if (res.data && res.data.length > 0) {
        setResume(res.data[res.data.length - 1]);
        alert("Resume Loaded Successfully!");
      } else {
        alert("No saved resume found");
      }
    } catch (err) {
      console.log(err);
      alert("Error Loading Resume");
    }
  };

  const improveResume = async () => {
    setIsImproving(true);
    try {
      const res = await api.post("/api/resumebuilder/improve", resume);
      if (res.data && res.data.improved) {
        setResume(res.data.improved);
        alert("✨ Resume Improved Successfully!");
      }
    } catch (err) {
      console.log("FULL ERROR:", err);
      if (err.response) {
        alert(err.response.data.message);
      } else {
        alert(err.message || "Failed to improve resume");
      }
    } finally {
      setIsImproving(false);
    }
  };

  const downloadPDF = async () => {
    const input = resumeRef.current;
    if (!input) return;
    try {
      const canvas = await html2canvas(input, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${resume.personal.fullName || "Resume"}.pdf`);
    } catch (e) {
      console.error(e);
      alert("Error generating PDF");
    }
  };

  const downloadDOCX = async () => {
    try {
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

              new Paragraph(resume.personal.jobTitle || ""),
              new Paragraph(`${resume.personal.email || ""} | ${resume.personal.phone || ""}`),
              new Paragraph(resume.personal.linkedin || ""),
              new Paragraph(resume.personal.github || ""),
              new Paragraph(resume.personal.portfolio || ""),
              new Paragraph(resume.personal.address || ""),

              new Paragraph({
                heading: HeadingLevel.HEADING_1,
                text: "Career Objective",
              }),
              new Paragraph(resume.objective || ""),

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
              ...resume.skills.map((s) => new Paragraph(`• ${s}`)),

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
                (cert) => new Paragraph(`${cert.name} - ${cert.organization} (${cert.year})`)
              ),

              new Paragraph({
                heading: HeadingLevel.HEADING_1,
                text: "Achievements",
              }),
              ...resume.achievements.map((ach) => new Paragraph(`${ach.title} - ${ach.description}`)),

              new Paragraph({
                heading: HeadingLevel.HEADING_1,
                text: "Languages",
              }),
              ...resume.languages.map((lang) => new Paragraph(lang)),
            ],
          },
        ],
      });

      const blob = await Packer.toBlob(doc);
      saveAs(blob, `${resume.personal.fullName || "Resume"}.docx`);
    } catch (e) {
      console.error(e);
      alert("Error generating DOCX");
    }
  };

  // Input Change Helper for Personal Info
  const handlePersonalChange = (field, value) => {
    setResume((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        [field]: value,
      },
    }));
  };

  // Helper to remove item from array field
  const removeItem = (field, index) => {
    setResume((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  // Check if draft has content for live drafting preview
  const hasEduDraft = Boolean(educationDraft.college || educationDraft.degree);
  const hasProjectDraft = Boolean(projectDraft.title || projectDraft.description);
  const hasExpDraft = Boolean(experienceDraft.company || experienceDraft.role);
  const hasCertDraft = Boolean(certificateDraft.name || certificateDraft.organization);
  const hasAchDraft = Boolean(achievementDraft.title || achievementDraft.description);

  const tabs = [
    { id: "personal", label: "👤 Personal", count: null },
    { id: "objective", label: "🎯 Objective", count: null },
    { id: "education", label: "🎓 Education", count: resume.education.length },
    { id: "skills", label: "💻 Skills", count: resume.skills.length },
    { id: "projects", label: "🚀 Projects", count: resume.projects.length },
    { id: "experience", label: "💼 Experience", count: resume.experience.length },
    { id: "certificates", label: "📜 Certificates", count: resume.certificates.length },
    { id: "achievements", label: "🏆 Achievements", count: resume.achievements.length },
    { id: "languages", label: "🌍 Languages", count: resume.languages.length },
  ];

  return (
    <div className="resume-builder-container flex h-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* LEFT PANEL: Form Builder Controls */}
      <div className="w-1/2 flex flex-col border-r border-slate-800 bg-slate-900">
        {/* Header & Quick Toolbar */}
        <div className="p-4 border-b border-slate-800 bg-slate-900/90 backdrop-blur">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-xl font-bold text-slate-100 tracking-tight flex items-center gap-2">
                <span>📝</span> Resume Builder
              </h2>
              <p className="text-xs text-slate-400">Fill in your details — Live preview updates in real-time as you type.</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleLoadSample}
                className="px-2.5 py-1 text-xs font-medium bg-indigo-900/40 text-indigo-300 border border-indigo-700/50 rounded-lg hover:bg-indigo-800/50 transition"
                title="Populate with realistic sample data"
              >
                ✨ Sample Data
              </button>
              <button
                onClick={handleClearAll}
                className="px-2.5 py-1 text-xs font-medium bg-slate-800 text-slate-400 border border-slate-700 rounded-lg hover:bg-red-900/30 hover:text-red-300 transition"
              >
                🗑️ Clear
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-5 gap-2">
            <button
              onClick={saveResume}
              className="px-2 py-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white rounded-md transition shadow"
            >
              💾 Save
            </button>
            <button
              onClick={loadResume}
              className="px-2 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-md transition"
            >
              📂 Load
            </button>
            <button
              onClick={improveResume}
              disabled={isImproving}
              className="px-2 py-1.5 text-xs font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-md transition shadow flex items-center justify-center gap-1 disabled:opacity-50"
            >
              {isImproving ? "AI..." : "✨ AI Fix"}
            </button>
            <button
              onClick={downloadPDF}
              className="px-2 py-1.5 text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white rounded-md transition shadow"
            >
              📄 PDF
            </button>
            <button
              onClick={downloadDOCX}
              className="px-2 py-1.5 text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 text-white rounded-md transition shadow"
            >
              📝 DOCX
            </button>
          </div>
        </div>

        {/* Section Navigation Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-950 overflow-x-auto custom-scrollbar px-2 py-1 gap-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition flex items-center gap-1.5 ${
                activeTab === t.id
                  ? "bg-indigo-600 text-white shadow"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              }`}
            >
              <span>{t.label}</span>
              {t.count !== null && t.count > 0 && (
                <span className="ml-1 px-1.5 py-0.2 bg-slate-900/60 text-indigo-200 rounded-full text-[10px]">
                  {t.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Form Content */}
        <div className="flex-1 overflow-y-auto p-5 custom-scrollbar space-y-4">
          {/* PERSONAL INFO TAB */}
          {activeTab === "personal" && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider">Personal Information</h3>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. John Doe"
                    value={resume.personal.fullName}
                    onChange={(e) => handlePersonalChange("fullName", e.target.value)}
                    className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2.5 text-sm outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Job Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Software Engineer"
                    value={resume.personal.jobTitle}
                    onChange={(e) => handlePersonalChange("jobTitle", e.target.value)}
                    className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2.5 text-sm outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={resume.personal.email}
                    onChange={(e) => handlePersonalChange("email", e.target.value)}
                    className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2.5 text-sm outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Phone Number</label>
                  <input
                    type="text"
                    placeholder="+1 (555) 000-0000"
                    value={resume.personal.phone}
                    onChange={(e) => handlePersonalChange("phone", e.target.value)}
                    className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2.5 text-sm outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">LinkedIn Profile</label>
                  <input
                    type="text"
                    placeholder="linkedin.com/in/username"
                    value={resume.personal.linkedin}
                    onChange={(e) => handlePersonalChange("linkedin", e.target.value)}
                    className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2.5 text-sm outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">GitHub Profile</label>
                  <input
                    type="text"
                    placeholder="github.com/username"
                    value={resume.personal.github}
                    onChange={(e) => handlePersonalChange("github", e.target.value)}
                    className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2.5 text-sm outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Portfolio / Website</label>
                <input
                  type="text"
                  placeholder="myportfolio.com"
                  value={resume.personal.portfolio}
                  onChange={(e) => handlePersonalChange("portfolio", e.target.value)}
                  className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2.5 text-sm outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Location / Address</label>
                <textarea
                  rows={2}
                  placeholder="City, State, Country"
                  value={resume.personal.address}
                  onChange={(e) => handlePersonalChange("address", e.target.value)}
                  className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2.5 text-sm outline-none transition"
                />
              </div>
            </div>
          )}

          {/* OBJECTIVE TAB */}
          {activeTab === "objective" && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider">Career Objective / Summary</h3>
              <p className="text-xs text-slate-400">Write a brief executive summary highlighting your top strengths and career goals.</p>
              <textarea
                rows={6}
                placeholder="Highly motivated software engineer with experience building scalable applications..."
                value={resume.objective}
                onChange={(e) => setResume({ ...resume, objective: e.target.value })}
                className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-3 text-sm outline-none transition"
              />
            </div>
          )}

          {/* EDUCATION TAB */}
          {activeTab === "education" && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider">Education</h3>
              
              <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700 space-y-3">
                <p className="text-xs text-slate-400 font-medium">Add Education Entry (Live typing shown in preview):</p>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    placeholder="College / University Name"
                    value={educationDraft.college}
                    onChange={(e) => setEducationDraft({ ...educationDraft, college: e.target.value })}
                    className="bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2 text-xs outline-none"
                  />
                  <input
                    placeholder="Degree (e.g. B.Tech CS)"
                    value={educationDraft.degree}
                    onChange={(e) => setEducationDraft({ ...educationDraft, degree: e.target.value })}
                    className="bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2 text-xs outline-none"
                  />
                  <input
                    placeholder="Year (e.g. 2020 - 2024)"
                    value={educationDraft.year}
                    onChange={(e) => setEducationDraft({ ...educationDraft, year: e.target.value })}
                    className="bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2 text-xs outline-none"
                  />
                  <input
                    placeholder="CGPA / Percentage"
                    value={educationDraft.cgpa}
                    onChange={(e) => setEducationDraft({ ...educationDraft, cgpa: e.target.value })}
                    className="bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2 text-xs outline-none"
                  />
                </div>
                <button
                  onClick={() => {
                    if (!educationDraft.college && !educationDraft.degree) return;
                    setResume({ ...resume, education: [...resume.education, educationDraft] });
                    setEducationDraft({ college: "", degree: "", year: "", cgpa: "" });
                  }}
                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition"
                >
                  ➕ Add Education
                </button>
              </div>

              {/* Added Education List */}
              <div className="space-y-2">
                {resume.education.map((edu, idx) => (
                  <div key={idx} className="bg-slate-800 p-3 rounded-lg border border-slate-700 flex justify-between items-start">
                    <div>
                      <h4 className="text-xs font-bold text-indigo-300">{edu.degree}</h4>
                      <p className="text-xs text-slate-300">{edu.college}</p>
                      <p className="text-[11px] text-slate-400">{edu.year} • CGPA: {edu.cgpa}</p>
                    </div>
                    <button
                      onClick={() => removeItem("education", idx)}
                      className="text-xs text-red-400 hover:text-red-300 p-1"
                    >
                      ❌
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SKILLS TAB */}
          {activeTab === "skills" && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider">Skills & Technologies</h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter skill (e.g. React, Python, Docker)"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && skillInput.trim()) {
                      setResume({ ...resume, skills: [...resume.skills, skillInput.trim()] });
                      setSkillInput("");
                    }
                  }}
                  className="flex-1 bg-slate-800 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2.5 text-sm outline-none"
                />
                <button
                  onClick={() => {
                    if (!skillInput.trim()) return;
                    setResume({ ...resume, skills: [...resume.skills, skillInput.trim()] });
                    setSkillInput("");
                  }}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold"
                >
                  ➕ Add
                </button>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {resume.skills.map((s, idx) => (
                  <span
                    key={idx}
                    className="bg-indigo-900/50 text-indigo-200 border border-indigo-700/60 px-3 py-1 rounded-full text-xs flex items-center gap-1.5"
                  >
                    <span>{s}</span>
                    <button onClick={() => removeItem("skills", idx)} className="hover:text-red-400 text-[10px]">✕</button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* PROJECTS TAB */}
          {activeTab === "projects" && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider">Projects</h3>
              
              <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700 space-y-3">
                <input
                  placeholder="Project Title"
                  value={projectDraft.title}
                  onChange={(e) => setProjectDraft({ ...projectDraft, title: e.target.value })}
                  className="w-full bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2 text-xs outline-none"
                />
                <input
                  placeholder="Tech Stack Used (e.g. React, Node.js, MongoDB)"
                  value={projectDraft.tech}
                  onChange={(e) => setProjectDraft({ ...projectDraft, tech: e.target.value })}
                  className="w-full bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2 text-xs outline-none"
                />
                <textarea
                  rows={3}
                  placeholder="Project Description / Impact"
                  value={projectDraft.description}
                  onChange={(e) => setProjectDraft({ ...projectDraft, description: e.target.value })}
                  className="w-full bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2 text-xs outline-none"
                />
                <input
                  placeholder="GitHub / Live Link"
                  value={projectDraft.github}
                  onChange={(e) => setProjectDraft({ ...projectDraft, github: e.target.value })}
                  className="w-full bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2 text-xs outline-none"
                />
                <button
                  onClick={() => {
                    if (!projectDraft.title) return;
                    setResume({ ...resume, projects: [...resume.projects, projectDraft] });
                    setProjectDraft({ title: "", tech: "", description: "", github: "" });
                  }}
                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition"
                >
                  ➕ Add Project
                </button>
              </div>

              <div className="space-y-2">
                {resume.projects.map((pro, idx) => (
                  <div key={idx} className="bg-slate-800 p-3 rounded-lg border border-slate-700 flex justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-indigo-300">{pro.title}</h4>
                      <p className="text-[11px] font-medium text-emerald-400">{pro.tech}</p>
                      <p className="text-xs text-slate-300">{pro.description}</p>
                    </div>
                    <button onClick={() => removeItem("projects", idx)} className="text-xs text-red-400 hover:text-red-300 p-1">❌</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EXPERIENCE TAB */}
          {activeTab === "experience" && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider">Work Experience</h3>
              
              <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700 space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    placeholder="Company Name"
                    value={experienceDraft.company}
                    onChange={(e) => setExperienceDraft({ ...experienceDraft, company: e.target.value })}
                    className="bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2 text-xs outline-none"
                  />
                  <input
                    placeholder="Role / Title"
                    value={experienceDraft.role}
                    onChange={(e) => setExperienceDraft({ ...experienceDraft, role: e.target.value })}
                    className="bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2 text-xs outline-none"
                  />
                </div>
                <input
                  placeholder="Duration (e.g. Jan 2022 - Present)"
                  value={experienceDraft.duration}
                  onChange={(e) => setExperienceDraft({ ...experienceDraft, duration: e.target.value })}
                  className="w-full bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2 text-xs outline-none"
                />
                <textarea
                  rows={3}
                  placeholder="Key Responsibilities & Accomplishments"
                  value={experienceDraft.description}
                  onChange={(e) => setExperienceDraft({ ...experienceDraft, description: e.target.value })}
                  className="w-full bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2 text-xs outline-none"
                />
                <button
                  onClick={() => {
                    if (!experienceDraft.company && !experienceDraft.role) return;
                    setResume({ ...resume, experience: [...resume.experience, experienceDraft] });
                    setExperienceDraft({ company: "", role: "", duration: "", description: "" });
                  }}
                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition"
                >
                  ➕ Add Experience
                </button>
              </div>

              <div className="space-y-2">
                {resume.experience.map((exp, idx) => (
                  <div key={idx} className="bg-slate-800 p-3 rounded-lg border border-slate-700 flex justify-between items-start">
                    <div>
                      <h4 className="text-xs font-bold text-indigo-300">{exp.role} @ {exp.company}</h4>
                      <p className="text-[11px] text-slate-400">{exp.duration}</p>
                      <p className="text-xs text-slate-300 mt-1">{exp.description}</p>
                    </div>
                    <button onClick={() => removeItem("experience", idx)} className="text-xs text-red-400 hover:text-red-300 p-1">❌</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CERTIFICATES TAB */}
          {activeTab === "certificates" && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider">Certifications</h3>
              
              <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700 space-y-3">
                <input
                  placeholder="Certificate Name"
                  value={certificateDraft.name}
                  onChange={(e) => setCertificateDraft({ ...certificateDraft, name: e.target.value })}
                  className="w-full bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2 text-xs outline-none"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    placeholder="Organization (e.g. AWS, Coursera)"
                    value={certificateDraft.organization}
                    onChange={(e) => setCertificateDraft({ ...certificateDraft, organization: e.target.value })}
                    className="bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2 text-xs outline-none"
                  />
                  <input
                    placeholder="Year Issued"
                    value={certificateDraft.year}
                    onChange={(e) => setCertificateDraft({ ...certificateDraft, year: e.target.value })}
                    className="bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2 text-xs outline-none"
                  />
                </div>
                <button
                  onClick={() => {
                    if (!certificateDraft.name) return;
                    setResume({ ...resume, certificates: [...resume.certificates, certificateDraft] });
                    setCertificateDraft({ name: "", organization: "", year: "" });
                  }}
                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition"
                >
                  ➕ Add Certificate
                </button>
              </div>

              <div className="space-y-2">
                {resume.certificates.map((cert, idx) => (
                  <div key={idx} className="bg-slate-800 p-3 rounded-lg border border-slate-700 flex justify-between items-center">
                    <div>
                      <h4 className="text-xs font-bold text-indigo-300">{cert.name}</h4>
                      <p className="text-[11px] text-slate-400">{cert.organization} ({cert.year})</p>
                    </div>
                    <button onClick={() => removeItem("certificates", idx)} className="text-xs text-red-400 hover:text-red-300 p-1">❌</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ACHIEVEMENTS TAB */}
          {activeTab === "achievements" && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider">Achievements</h3>
              
              <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700 space-y-3">
                <input
                  placeholder="Achievement Title"
                  value={achievementDraft.title}
                  onChange={(e) => setAchievementDraft({ ...achievementDraft, title: e.target.value })}
                  className="w-full bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2 text-xs outline-none"
                />
                <textarea
                  rows={2}
                  placeholder="Details / Description"
                  value={achievementDraft.description}
                  onChange={(e) => setAchievementDraft({ ...achievementDraft, description: e.target.value })}
                  className="w-full bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2 text-xs outline-none"
                />
                <button
                  onClick={() => {
                    if (!achievementDraft.title) return;
                    setResume({ ...resume, achievements: [...resume.achievements, achievementDraft] });
                    setAchievementDraft({ title: "", description: "" });
                  }}
                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition"
                >
                  ➕ Add Achievement
                </button>
              </div>

              <div className="space-y-2">
                {resume.achievements.map((ach, idx) => (
                  <div key={idx} className="bg-slate-800 p-3 rounded-lg border border-slate-700 flex justify-between items-start">
                    <div>
                      <h4 className="text-xs font-bold text-indigo-300">{ach.title}</h4>
                      <p className="text-xs text-slate-300">{ach.description}</p>
                    </div>
                    <button onClick={() => removeItem("achievements", idx)} className="text-xs text-red-400 hover:text-red-300 p-1">❌</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LANGUAGES TAB */}
          {activeTab === "languages" && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider">Languages</h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. English (Fluent), Spanish (Basic)"
                  value={languageInput}
                  onChange={(e) => setLanguageInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && languageInput.trim()) {
                      setResume({ ...resume, languages: [...resume.languages, languageInput.trim()] });
                      setLanguageInput("");
                    }
                  }}
                  className="flex-1 bg-slate-800 text-slate-100 placeholder-slate-500 border border-slate-700 focus:border-indigo-500 rounded-lg p-2.5 text-sm outline-none"
                />
                <button
                  onClick={() => {
                    if (!languageInput.trim()) return;
                    setResume({ ...resume, languages: [...resume.languages, languageInput.trim()] });
                    setLanguageInput("");
                  }}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold"
                >
                  ➕ Add
                </button>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {resume.languages.map((l, idx) => (
                  <span
                    key={idx}
                    className="bg-blue-900/50 text-blue-200 border border-blue-700/60 px-3 py-1 rounded-full text-xs flex items-center gap-1.5"
                  >
                    <span>{l}</span>
                    <button onClick={() => removeItem("languages", idx)} className="hover:text-red-400 text-[10px]">✕</button>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT PANEL: Live Resume A4 Preview Document */}
      <div className="w-1/2 flex flex-col bg-slate-950 overflow-hidden">
        {/* Template Selector Top Header */}
        <div className="p-3 border-b border-slate-800 bg-slate-900/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-300">📄 Layout Template:</span>
            <select
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              className="bg-slate-800 text-xs text-indigo-300 font-semibold border border-slate-700 rounded-md px-2.5 py-1 outline-none"
            >
              <option value="modern">Modern Executive</option>
              <option value="classic">Harvard Classic</option>
              <option value="minimal">Minimal Tech</option>
            </select>
          </div>
          <span className="text-[11px] text-slate-400 flex items-center gap-1">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Live Canvas Sync
          </span>
        </div>

        {/* Printable Canvas Wrapper */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-slate-950 flex justify-center">
          <div
            ref={resumeRef}
            className={`resume-paper text-slate-900 p-8 shadow-2xl rounded-sm ${
              template === "classic"
                ? "font-serif text-slate-900"
                : template === "minimal"
                ? "font-mono text-slate-800"
                : "font-sans text-slate-900"
            }`}
            style={{ width: "210mm", minHeight: "297mm", backgroundColor: "#ffffff" }}
          >
            {/* TEMPLATE 1: MODERN EXECUTIVE */}
            {template === "modern" && (
              <div>
                {/* Header Banner */}
                <div className="border-b-2 border-indigo-600 pb-4 mb-4">
                  <h1 className="text-3xl font-extrabold tracking-tight text-indigo-900">
                    {resume.personal.fullName || "Your Full Name"}
                  </h1>
                  <h3 className="text-base font-semibold text-indigo-600 mt-0.5">
                    {resume.personal.jobTitle || "Your Professional Job Title"}
                  </h3>

                  {/* Contact Badges */}
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 mt-2">
                    {resume.personal.email && <span>📧 {resume.personal.email}</span>}
                    {resume.personal.phone && <span>📞 {resume.personal.phone}</span>}
                    {resume.personal.address && <span>📍 {resume.personal.address}</span>}
                    {resume.personal.linkedin && <span>🔗 {resume.personal.linkedin}</span>}
                    {resume.personal.github && <span>💻 {resume.personal.github}</span>}
                    {resume.personal.portfolio && <span>🌐 {resume.personal.portfolio}</span>}
                  </div>
                </div>

                {/* Career Objective */}
                {(resume.objective || activeTab === "objective") && (
                  <div className="mb-4">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b border-slate-200 pb-1 mb-1.5">
                      Professional Summary
                    </h2>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {resume.objective || "Your career summary will appear here..."}
                    </p>
                  </div>
                )}

                {/* Experience */}
                {(resume.experience.length > 0 || hasExpDraft) && (
                  <div className="mb-4">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b border-slate-200 pb-1 mb-2">
                      Work Experience
                    </h2>
                    <div className="space-y-3">
                      {resume.experience.map((exp, idx) => (
                        <div key={idx}>
                          <div className="flex justify-between items-baseline">
                            <h3 className="text-xs font-bold text-slate-900">{exp.role}</h3>
                            <span className="text-[11px] font-medium text-slate-500">{exp.duration}</span>
                          </div>
                          <p className="text-xs font-semibold text-indigo-700">{exp.company}</p>
                          {exp.description && <p className="text-xs text-slate-600 mt-1 leading-normal">{exp.description}</p>}
                        </div>
                      ))}
                      {/* Live Drafting Preview */}
                      {hasExpDraft && (
                        <div className="p-2 border border-dashed border-indigo-300 rounded bg-indigo-50/50">
                          <span className="text-[10px] text-indigo-500 font-bold uppercase">Typing...</span>
                          <div className="flex justify-between items-baseline">
                            <h3 className="text-xs font-bold text-slate-900">{experienceDraft.role || "Role"}</h3>
                            <span className="text-[11px] text-slate-500">{experienceDraft.duration}</span>
                          </div>
                          <p className="text-xs font-semibold text-indigo-700">{experienceDraft.company || "Company"}</p>
                          <p className="text-xs text-slate-600">{experienceDraft.description}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Projects */}
                {(resume.projects.length > 0 || hasProjectDraft) && (
                  <div className="mb-4">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b border-slate-200 pb-1 mb-2">
                      Key Projects
                    </h2>
                    <div className="space-y-2.5">
                      {resume.projects.map((pro, idx) => (
                        <div key={idx}>
                          <div className="flex justify-between items-baseline">
                            <h3 className="text-xs font-bold text-slate-900">{pro.title}</h3>
                            {pro.github && <span className="text-[11px] text-indigo-600">{pro.github}</span>}
                          </div>
                          {pro.tech && <p className="text-[11px] font-medium text-indigo-700">{pro.tech}</p>}
                          {pro.description && <p className="text-xs text-slate-600 mt-0.5">{pro.description}</p>}
                        </div>
                      ))}
                      {hasProjectDraft && (
                        <div className="p-2 border border-dashed border-indigo-300 rounded bg-indigo-50/50">
                          <span className="text-[10px] text-indigo-500 font-bold uppercase">Typing...</span>
                          <h3 className="text-xs font-bold text-slate-900">{projectDraft.title || "Project Title"}</h3>
                          <p className="text-[11px] text-indigo-700">{projectDraft.tech}</p>
                          <p className="text-xs text-slate-600">{projectDraft.description}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Education */}
                {(resume.education.length > 0 || hasEduDraft) && (
                  <div className="mb-4">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b border-slate-200 pb-1 mb-2">
                      Education
                    </h2>
                    <div className="space-y-2">
                      {resume.education.map((edu, idx) => (
                        <div key={idx} className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xs font-bold text-slate-900">{edu.degree}</h3>
                            <p className="text-xs text-slate-700">{edu.college}</p>
                          </div>
                          <div className="text-right">
                            <span className="text-xs text-slate-600 block">{edu.year}</span>
                            {edu.cgpa && <span className="text-[11px] font-semibold text-indigo-700">CGPA: {edu.cgpa}</span>}
                          </div>
                        </div>
                      ))}
                      {hasEduDraft && (
                        <div className="p-2 border border-dashed border-indigo-300 rounded bg-indigo-50/50 flex justify-between">
                          <div>
                            <h3 className="text-xs font-bold text-slate-900">{educationDraft.degree || "Degree"}</h3>
                            <p className="text-xs text-slate-700">{educationDraft.college || "College"}</p>
                          </div>
                          <div className="text-right">
                            <span className="text-xs text-slate-600">{educationDraft.year}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Skills & Languages */}
                {(resume.skills.length > 0 || resume.languages.length > 0) && (
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    {resume.skills.length > 0 && (
                      <div>
                        <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b border-slate-200 pb-1 mb-1.5">
                          Technical Skills
                        </h2>
                        <div className="flex flex-wrap gap-1">
                          {resume.skills.map((s, idx) => (
                            <span key={idx} className="bg-slate-100 text-slate-800 text-[11px] px-2 py-0.5 rounded font-medium border border-slate-200">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {resume.languages.length > 0 && (
                      <div>
                        <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b border-slate-200 pb-1 mb-1.5">
                          Languages
                        </h2>
                        <div className="flex flex-wrap gap-1">
                          {resume.languages.map((l, idx) => (
                            <span key={idx} className="bg-indigo-50 text-indigo-800 text-[11px] px-2 py-0.5 rounded font-medium border border-indigo-100">
                              {l}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Certificates & Achievements */}
                {(resume.certificates.length > 0 || resume.achievements.length > 0) && (
                  <div className="grid grid-cols-2 gap-4">
                    {resume.certificates.length > 0 && (
                      <div>
                        <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b border-slate-200 pb-1 mb-1.5">
                          Certifications
                        </h2>
                        <ul className="text-xs text-slate-700 space-y-1 list-disc list-inside">
                          {resume.certificates.map((c, idx) => (
                            <li key={idx}>
                              <span className="font-semibold text-slate-900">{c.name}</span> - {c.organization} ({c.year})
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {resume.achievements.length > 0 && (
                      <div>
                        <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b border-slate-200 pb-1 mb-1.5">
                          Achievements
                        </h2>
                        <ul className="text-xs text-slate-700 space-y-1 list-disc list-inside">
                          {resume.achievements.map((a, idx) => (
                            <li key={idx}>
                              <span className="font-semibold text-slate-900">{a.title}</span>: {a.description}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* TEMPLATE 2: HARVARD CLASSIC */}
            {template === "classic" && (
              <div className="text-slate-900">
                {/* Header */}
                <div className="text-center border-b-2 border-slate-900 pb-3 mb-4">
                  <h1 className="text-2xl font-bold tracking-normal uppercase">
                    {resume.personal.fullName || "YOUR FULL NAME"}
                  </h1>
                  <p className="text-xs font-semibold text-slate-700 uppercase tracking-wider mt-1">
                    {resume.personal.jobTitle}
                  </p>
                  <p className="text-[11px] text-slate-600 mt-1">
                    {[
                      resume.personal.address,
                      resume.personal.phone,
                      resume.personal.email,
                      resume.personal.linkedin,
                    ]
                      .filter(Boolean)
                      .join(" • ")}
                  </p>
                </div>

                {/* Objective */}
                {resume.objective && (
                  <div className="mb-3">
                    <h2 className="text-xs font-bold uppercase border-b border-slate-800 pb-0.5 mb-1 tracking-wider">
                      Objective
                    </h2>
                    <p className="text-xs text-slate-800 leading-normal">{resume.objective}</p>
                  </div>
                )}

                {/* Education */}
                {resume.education.length > 0 && (
                  <div className="mb-3">
                    <h2 className="text-xs font-bold uppercase border-b border-slate-800 pb-0.5 mb-1.5 tracking-wider">
                      Education
                    </h2>
                    {resume.education.map((edu, idx) => (
                      <div key={idx} className="flex justify-between items-baseline mb-1">
                        <div>
                          <strong className="text-xs">{edu.college}</strong>
                          <span className="text-xs italic"> — {edu.degree}</span>
                        </div>
                        <span className="text-xs text-slate-700">{edu.year}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Experience */}
                {resume.experience.length > 0 && (
                  <div className="mb-3">
                    <h2 className="text-xs font-bold uppercase border-b border-slate-800 pb-0.5 mb-1.5 tracking-wider">
                      Experience
                    </h2>
                    {resume.experience.map((exp, idx) => (
                      <div key={idx} className="mb-2">
                        <div className="flex justify-between items-baseline">
                          <strong className="text-xs">{exp.company}</strong>
                          <span className="text-xs text-slate-700">{exp.duration}</span>
                        </div>
                        <p className="text-xs italic font-medium">{exp.role}</p>
                        <p className="text-xs text-slate-800 mt-0.5">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Projects */}
                {resume.projects.length > 0 && (
                  <div className="mb-3">
                    <h2 className="text-xs font-bold uppercase border-b border-slate-800 pb-0.5 mb-1.5 tracking-wider">
                      Projects
                    </h2>
                    {resume.projects.map((pro, idx) => (
                      <div key={idx} className="mb-1.5">
                        <div className="flex justify-between items-baseline">
                          <strong className="text-xs">{pro.title}</strong>
                          <span className="text-[11px] text-slate-600">{pro.tech}</span>
                        </div>
                        <p className="text-xs text-slate-800">{pro.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Skills */}
                {resume.skills.length > 0 && (
                  <div className="mb-3">
                    <h2 className="text-xs font-bold uppercase border-b border-slate-800 pb-0.5 mb-1 tracking-wider">
                      Skills
                    </h2>
                    <p className="text-xs text-slate-800">{resume.skills.join(" • ")}</p>
                  </div>
                )}
              </div>
            )}

            {/* TEMPLATE 3: MINIMAL TECH */}
            {template === "minimal" && (
              <div className="text-slate-800 font-mono">
                <div className="border-l-4 border-slate-900 pl-4 py-1 mb-4">
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    {resume.personal.fullName || "Developer Name"}
                  </h1>
                  <p className="text-xs font-semibold text-slate-600">{resume.personal.jobTitle}</p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    {resume.personal.email} | {resume.personal.github} | {resume.personal.linkedin}
                  </p>
                </div>

                {resume.objective && (
                  <div className="mb-4">
                    <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-1">// SUMMARY</h2>
                    <p className="text-xs text-slate-700 leading-relaxed">{resume.objective}</p>
                  </div>
                )}

                {resume.skills.length > 0 && (
                  <div className="mb-4">
                    <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-1 hover:underline">// SKILLS</h2>
                    <div className="flex flex-wrap gap-1 text-xs">
                      {resume.skills.map((s, idx) => (
                        <span key={idx} className="bg-slate-200 text-slate-900 px-2 py-0.5 rounded text-[11px]">
                          [{s}]
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {resume.experience.length > 0 && (
                  <div className="mb-4">
                    <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-2">// EXPERIENCE</h2>
                    {resume.experience.map((exp, idx) => (
                      <div key={idx} className="mb-3 border-l-2 border-slate-300 pl-3">
                        <div className="flex justify-between items-baseline">
                          <h3 className="text-xs font-bold">{exp.role}</h3>
                          <span className="text-[10px] text-slate-500">{exp.duration}</span>
                        </div>
                        <p className="text-xs font-semibold text-slate-700">{exp.company}</p>
                        <p className="text-xs text-slate-600 mt-1">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {resume.projects.length > 0 && (
                  <div className="mb-4">
                    <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-2">// PROJECTS</h2>
                    {resume.projects.map((pro, idx) => (
                      <div key={idx} className="mb-2">
                        <h3 className="text-xs font-bold">{pro.title} <span className="text-[10px] font-normal text-slate-500">({pro.tech})</span></h3>
                        <p className="text-xs text-slate-600">{pro.description}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}