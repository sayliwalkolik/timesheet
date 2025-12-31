import React, { useState } from "react";
import { createActivity } from "../../services/activities";

export const Activity = () => {
  const [data, setFormData] = useState({
    activityName: "",
    allocatedHours: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Activity Created:", data);
    const response = await createActivity(data);
    if (response) {
      alert("Activity created successfully!");
      setFormData({ activityName: "", allocatedHours: "" });
    } else {
      alert("Error creating activity. Please try again.");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Create New Activity</h2>
      
      <form onSubmit={handleSubmit} style={styles.form}>

        <label style={styles.label}>Activity Name</label>
        <input
          type="text"
          name="activityName"
          value={data.activityName}
          onChange={handleChange}
          style={styles.input}
          required
        />

         <label style={styles.label}>Allocated Hours</label>
        <input
          type="number"
          name="allocatedHours"
          value={data.allocatedHours}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.button}>
          Create Activity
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

export default Activity;
