import React, { useState, useEffect } from "react";
import { assignLeaderToUser, allUsers } from "../../services/atou";

export const AtoU = () => {
  const [users, setUserOptions] = useState([]);
  const [usersLeaders, setUserLeaders] = useState([]);
  const [selectedLeader, setSelectedRoleUser] = useState("");
  const [selectedUser, setSelectedUser] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const resp = await allUsers();
      if (resp) {
        setUserOptions(resp.users?.filter(((u) => u.Role === 'Team Player')));
        setUserLeaders(resp.users?.filter(((u) => u.Role === 'Team Leader')));
      } else {
        setUserOptions([]);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const resp = await assignLeaderToUser({
      playerId : selectedUser, leaderId : selectedLeader
    });

    if (resp) {
      alert(resp?.message);
      setSelectedUser("");
      setSelectedRoleUser("");
    } else {
      alert("Error creating mapping.");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Map Team  to User</h2>

      {/* First Dropdown */}
      <div style={styles.group}>
        <label style={styles.label}>Select User</label>
        <select
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
          style={styles.input}
          required
        >
          <option value="">-- Select User --</option>
          {users?.map((u) => (
            <option key={u.UserID} value={u.UserID}>
              {u.Fullname}
            </option>
          ))}
        </select>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        {/* Second Dropdown (Role) */}
        <div style={styles.group}>
          <label style={styles.label}>Select User Leader</label>
          <select
            value={selectedLeader}
            onChange={(e) => setSelectedRoleUser(e.target.value)}
            style={styles.input}
            required
          >
            <option value="">-- Select User Leader --</option>
           {usersLeaders?.map((u) => (
            <option key={u.UserID} value={u.UserID}>
              {u.Fullname}
            </option>
          ))}
          </select>
        </div>

        <button type="submit" style={styles.button}>
          Create Mapping
        </button>
      </form>
    </div>
  );
};

// ========== SHARED CSS FOR BOTH DROPDOWNS ==========
const styles = {
  container: {
    width: "50%",
    margin: "40px auto",
    padding: "30px",
    borderRadius: "12px",
    border: "1px solid #e0e0e0",
    background: "#ffffff",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
  },

  title: {
    textAlign: "center",
    marginBottom: "25px",
    fontSize: "22px",
    fontWeight: "700",
    color: "#000000ff",
  },

  group: {
    marginBottom: "20px",
  },

  label: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#000000ff",
    marginBottom: "6px",
    display: "block",
  },

  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #cfcfcf",
    fontSize: "14px",
    color: "#000000ff",
    outline: "none",
    transition: "0.2s ease",
  },

  form: {
    display: "flex",
    flexDirection: "column",
  },

  button: {
    marginTop: "15px",
    padding: "14px",
    width: "100%",
    border: "none",
    borderRadius: "6px",
    background: "#007bff",
    color: "white",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.2s ease",
  },
};

export default AtoU;
