import React, { useState, useEffect } from "react";
import { assignProjectToDept, createPtoD, getMappingData } from "../../services/ptod";
import { allProjects } from "../../services/projects";
import { depts } from "../../services/depts";

export const PtoD = () => {
  const [projects, setProjectOptions] = useState([]);
  const [departments, setDepartmentOptions] = useState([]);

  const [selectedProject, setSelectedProject] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');

  useEffect(() => {
    fetchDepts();
    fetchProjects();
  }, []);

  const fetchDepts = async () => {
    try {
      const resp = await depts();
      if (resp) {
        setDepartmentOptions(resp.departments);
      } else {
        setDepartmentOptions([]);
      }
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };


  const fetchProjects = async () => {
    try {
      const resp = await allProjects();
      if (resp) {
        setProjectOptions(resp.projects);
      } else {
        setProjectOptions([]);
      }
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const resp = await assignProjectToDept({ projectId: selectedProject, departmentId: selectedDepartment });

    if (resp) {
      alert(resp?.message);
      setSelectedProject("");
      setSelectedDepartment("");
    } else {
      alert("Error creating mapping.");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Map Project to Department</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>Select Project ID</label>
        <select
          name="projectID"
          value={selectedProject}
          onChange={(e) => setSelectedProject(e.target.value)}
          style={styles.input}
          required
        >
          <option value="">-- Select Project --</option>
          {projects.map((p) => (
            <option key={p.ProjectID} value={p.ProjectID}>
              {p.ProjectName}
            </option>
          ))}
        </select>

        <label style={styles.label}>Select Department ID</label>
        <select
          name="departmentID"
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
          style={styles.input}
          required
        >
          <option value="">-- Select Department --</option>
          {departments.map((d) => (
            <option key={d.departmentid} value={d.departmentid}>
              {d.departmentname}
            </option>
          ))}
        </select>

        <button type="submit" style={styles.button}>
          Create Mapping
        </button>
      </form>
    </div>
  );
};

// Styles
const styles = {
  container: {
    width: "50%",
    margin: "40px auto",
    padding: "20px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    background: "#fff",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginTop: "10px",
    fontWeight: "bold",
  },
  input: {
    padding: "10px",
    marginTop: "5px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    marginTop: "20px",
    padding: "12px",
    border: "none",
    borderRadius: "5px",
    background: "#007bff",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
  },
};

export default PtoD;
