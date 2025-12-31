import React, { useState } from "react";
import { createProject } from "../../services/projects";
import { createDepartment } from "../../services/depts";

export const Department = () => {
  const [Data, setFormData] = useState({
    DepartmentName: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...Data,
      [e.target.name]: e.target.value,
    });
  };

  // Submit handler
  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log("Project Created:", Data);
    const resp = await createDepartment(Data);
    if (resp) {
      alert("department created successfully!");
      setFormData({ DepartmentName: "" });
    } else {
      alert("Error creating department. Please try again.");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Create New Department</h2>
      
      <form onSubmit={handleSubmit} style={styles.form}>

        <label style={styles.label}>Department Name</label>
        <input
          type="text"
          name="DepartmentName"
          value={Data.DepartmentName}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.button}>
          Create Department
        </button>
      </form>
    </div>
  );
};

// Simple inline styles
const styles = {
  container: {
    width: "40%",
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
  textarea: {
    padding: "10px",
    marginTop: "5px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    minHeight: "80px",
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

export default Department;
