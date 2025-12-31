import React, { useState, useEffect } from "react";
import { assignProjectToDept, createPtoD, getMappingData } from "../../services/ptod";
import { allProjects } from "../../services/projects";
import { depts } from "../../services/depts";
import { allUsers, assignProjectToUser } from "../../services/ptou";

export const PtoU = () => {
  const [projects, setProjectOptions] = useState([]);
  const [users, setUserOptions] = useState([]);

  const [selectedProject, setSelectedProject] = useState("");
  const [selectedUser, setSelectedUser] = useState("");

  useEffect(() => {
    fetchProjects();
    fetchUsers();
  }, []);

  // Load Projects
  const fetchProjects = async () => {
    try {
      const resp = await allProjects();
      if (resp) {
        setProjectOptions(resp.projects);
      } else {
        setProjectOptions([]);
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
    }
  };

  // Load Users
  const fetchUsers = async () => {
    try {
      const resp = await allUsers();
      if (resp) {
        setUserOptions(resp.users);
      } else {
        setUserOptions([]);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    const resp = await assignProjectToUser({
      projectId: selectedProject,
      userId: selectedUser,
    });

    if (resp) {
      alert(resp?.message);
      setSelectedProject("");
      setSelectedUser("");
    } else {
      alert("Error creating mapping.");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Map Project to User</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        {/* Project Selection */}
        <label style={styles.label}>Select Project</label>
        <select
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

        {/* User Selection */}
        <label style={styles.label}>Select User</label>
        <select
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
          style={styles.input}
          required
        >
          <option value="">-- Select User --</option>
          {users.map((u) => (
            <option key={u.UserID} value={u.UserID}>
              {u.Fullname}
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

// Styles (same as yours)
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
};

export default PtoU;