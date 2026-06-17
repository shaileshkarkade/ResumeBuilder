import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [template, setTemplate] = useState("template1");

  const [personal, setPersonal] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    linkedin: "",
    github: "",
    summary: "",
  });

  const [education, setEducation] = useState([
    {
      institution: "",
      degree: "",
      branch: "",
      startDate: "",
      endDate: "",
      cgpa: "",
    },
  ]);

  const [experience, setExperience] = useState([
    {
      company: "",
      designation: "",
      startDate: "",
      endDate: "",
      responsibilities: "",
      achievements: "",
    },
  ]);

  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem("resumeData");

    if (saved) {
      const data = JSON.parse(saved);

      setPersonal(data.personal || personal);
      setEducation(data.education || education);
      setExperience(data.experience || experience);
      setSkills(data.skills || []);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "resumeData",
      JSON.stringify({
        personal,
        education,
        experience,
        skills,
      })
    );
  }, [personal, education, experience, skills]);

  const handlePersonalChange = (e) => {
    setPersonal({
      ...personal,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let temp = {};

    if (!personal.name) {
      temp.name = "Name Required";
    }

    if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
        personal.email
      )
    ) {
      temp.email = "Invalid Email";
    }

    if (!/^[0-9]{10}$/.test(personal.phone)) {
      temp.phone = "Invalid Phone";
    }

    setErrors(temp);
  };

  // EDUCATION

  const addEducation = () => {
    setEducation([
      ...education,
      {
        institution: "",
        degree: "",
        branch: "",
        startDate: "",
        endDate: "",
        cgpa: "",
      },
    ]);
  };

  const removeEducation = (index) => {
    const temp = [...education];
    temp.splice(index, 1);
    setEducation(temp);
  };

  const handleEducationChange = (index, e) => {
    const temp = [...education];
    temp[index][e.target.name] = e.target.value;
    setEducation(temp);
  };

  // EXPERIENCE

  const addExperience = () => {
    setExperience([
      ...experience,
      {
        company: "",
        designation: "",
        startDate: "",
        endDate: "",
        responsibilities: "",
        achievements: "",
      },
    ]);
  };

  const removeExperience = (index) => {
    const temp = [...experience];
    temp.splice(index, 1);
    setExperience(temp);
  };

  const handleExperienceChange = (index, e) => {
    const temp = [...experience];
    temp[index][e.target.name] = e.target.value;
    setExperience(temp);
  };

  // SKILLS

  const addSkill = () => {
    if (skillInput.trim() !== "") {
      setSkills([...skills, skillInput]);
      setSkillInput("");
    }
  };

  const removeSkill = (index) => {
    const temp = [...skills];
    temp.splice(index, 1);
    setSkills(temp);
  };

  const downloadPDF = () => {
  window.print();
};

  return (
    <div className="container">

      <div className="form-section">

        <h1>Resume Builder</h1>

        <select
          value={template}
          onChange={(e) =>
            setTemplate(e.target.value)
          }
        >
          <option value="template1">
            Professional
          </option>

          <option value="template2">
            Sidebar
          </option>

          <option value="template3">
            Minimal
          </option>
        </select>

        <h2>Personal Information</h2>

        <input
          type="text"
          placeholder="Full Name"
          name="name"
          value={personal.name}
          onChange={handlePersonalChange}
        />

        {errors.name && <p>{errors.name}</p>}

        <input
          type="email"
          placeholder="Email"
          name="email"
          value={personal.email}
          onChange={handlePersonalChange}
        />

        {errors.email && <p>{errors.email}</p>}

        <input
          type="text"
          placeholder="Phone"
          name="phone"
          value={personal.phone}
          onChange={handlePersonalChange}
        />

        {errors.phone && <p>{errors.phone}</p>}

        <input
          type="text"
          placeholder="Address"
          name="address"
          value={personal.address}
          onChange={handlePersonalChange}
        />

        <input
          type="text"
          placeholder="LinkedIn"
          name="linkedin"
          value={personal.linkedin}
          onChange={handlePersonalChange}
        />

        <input
          type="text"
          placeholder="GitHub"
          name="github"
          value={personal.github}
          onChange={handlePersonalChange}
        />

        <textarea
          placeholder="Professional Summary"
          name="summary"
          value={personal.summary}
          onChange={handlePersonalChange}
        />

        <button onClick={validate}>
          Validate
        </button>

        <h2>Education</h2>

        {education.map((edu, index) => (
          <div key={index} className="box">

            <input
              type="text"
              name="institution"
              placeholder="Institution"
              value={edu.institution}
              onChange={(e) =>
                handleEducationChange(index, e)
              }
            />

            <input
              type="text"
              name="degree"
              placeholder="Degree"
              value={edu.degree}
              onChange={(e) =>
                handleEducationChange(index, e)
              }
            />

            <input
              type="text"
              name="branch"
              placeholder="Branch"
              value={edu.branch}
              onChange={(e) =>
                handleEducationChange(index, e)
              }
            />

            <input
              type="date"
              name="startDate"
              value={edu.startDate}
              onChange={(e) =>
                handleEducationChange(index, e)
              }
            />

            <input
              type="date"
              name="endDate"
              value={edu.endDate}
              onChange={(e) =>
                handleEducationChange(index, e)
              }
            />

            <input
              type="text"
              name="cgpa"
              placeholder="CGPA"
              value={edu.cgpa}
              onChange={(e) =>
                handleEducationChange(index, e)
              }
            />

            <button
              onClick={() =>
                removeEducation(index)
              }
            >
              Delete
            </button>

          </div>
        ))}

        <button onClick={addEducation}>
          Add Education
        </button>
      

{/* EXPERIENCE */}

<h2>Work Experience</h2>

{experience.map((exp, index) => (
  <div key={index} className="box">

    <input
      type="text"
      name="company"
      placeholder="Company Name"
      value={exp.company}
      onChange={(e) =>
        handleExperienceChange(index, e)
      }
    />

    <input
      type="text"
      name="designation"
      placeholder="Designation"
      value={exp.designation}
      onChange={(e) =>
        handleExperienceChange(index, e)
      }
    />

    <input
      type="date"
      name="startDate"
      value={exp.startDate}
      onChange={(e) =>
        handleExperienceChange(index, e)
      }
    />

    <input
      type="date"
      name="endDate"
      value={exp.endDate}
      onChange={(e) =>
        handleExperienceChange(index, e)
      }
    />

    <textarea
      name="responsibilities"
      placeholder="Responsibilities"
      value={exp.responsibilities}
      onChange={(e) =>
        handleExperienceChange(index, e)
      }
    />

    <textarea
      name="achievements"
      placeholder="Achievements"
      value={exp.achievements}
      onChange={(e) =>
        handleExperienceChange(index, e)
      }
    />

    <button
      onClick={() =>
        removeExperience(index)
      }
    >
      Delete
    </button>

  </div>
))}

<button onClick={addExperience}>
  Add Experience
</button>

{/* SKILLS */}

<h2>Skills</h2>

<input
  type="text"
  placeholder="Enter Skill"
  value={skillInput}
  onChange={(e) =>
    setSkillInput(e.target.value)
  }
/>

<button onClick={addSkill}>
  Add Skill
</button>

<div className="skills-container">
  {skills.map((skill, index) => (
    <span
      key={index}
      className="skill-item"
    >
      {skill}

      <button
        onClick={() =>
          removeSkill(index)
        }
      >
        X
      </button>
    </span>
  ))}
</div>

</div>

{/* PREVIEW */}

<div className={`preview ${template}`}>

  <h1>{personal.name}</h1>

  <p>{personal.email}</p>
  <p>{personal.phone}</p>
  <p>{personal.address}</p>

  <p>{personal.linkedin}</p>
  <p>{personal.github}</p>

  <h2>Professional Summary</h2>
  <p>{personal.summary}</p>

  <h2>Education</h2>

  {education.map((edu, index) => (
    <div key={index}>
      <h3>{edu.institution}</h3>

      <p>{edu.degree}</p>

      <p>{edu.branch}</p>

      <p>
        {edu.startDate} - {edu.endDate}
      </p>

      <p>{edu.cgpa}</p>

      <hr />
    </div>
  ))}

  <h2>Work Experience</h2>

  {experience.map((exp, index) => (
    <div key={index}>
      <h3>{exp.company}</h3>

      <p>{exp.designation}</p>

      <p>
        {exp.startDate} - {exp.endDate}
      </p>

      <p>{exp.responsibilities}</p>

      <p>{exp.achievements}</p>

      <hr />
    </div>
  ))}

  <h2>Skills</h2>

  <ul>
    {skills.map((skill, index) => (
      <li key={index}>{skill}</li>
    ))}
  </ul>

</div>
      <button onClick={downloadPDF}>
  Download PDF
</button>
</div>
);
}
 
export default App;