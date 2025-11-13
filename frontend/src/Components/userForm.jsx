import React, { useState, useEffect } from "react";
import { createUser, updateUser } from "../api/userApi";

function UserForm({ selectedUser, onSuccess }) {

  const [user, setUser] = useState({ name: "", email: "", password: "" });

  useEffect(() => {
    // ✅ If editing user, fill form
    if (selectedUser) {
      setUser({
        id: selectedUser.id,
        name: selectedUser.name,
        email: selectedUser.email,
        password: selectedUser.password || "" // if no password coming from backend
      });
    } else {
      // ✅ If adding new, reset fields
      setUser({ name: "", email: "", password: "" });
    }
  }, [selectedUser]);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (user.id) {
      // ✅ Update existing
      updateUser(user.id, user).then(() => {
        onSuccess();
        setUser({ name: "", email: "", password: "" });
      });
    } else {
      // ✅ Create new
      createUser(user).then(() => {
        onSuccess();
        setUser({ name: "", email: "", password: "" });
      });
    }
  };

  return (
    <div>
      <h2>{user.id ? "Edit User" : "Add User"}</h2>

      <form onSubmit={handleSubmit}>
        <input
  type="text"
  name="name"
  value={user.name || ""}
  placeholder="Enter name"
  onChange={handleChange}
  required
/>
<br /><br />

<input
  type="email"
  name="email"
  value={user.email || ""}
  placeholder="Enter email"
  onChange={handleChange}
  required
/>
<br /><br />

<input
  type="password"
  name="password"
  value={user.password || ""}
  placeholder="Enter password"
  onChange={handleChange}
  required
/>

        <br /><br />

        <button type="submit">
          {user.id ? "Update" : "Add"}
        </button>
      </form>
    </div>
  );
}

export default UserForm;
