import React, { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../api/userApi";

function UserList({ onEdit, reload }) {


  const [users, setUsers] = useState([]);

  const loadUsers = () => {
    getUsers().then(response => {
      setUsers(response.data);
    });
  };

  useEffect(() => {
    loadUsers();
  }, [reload]);

  const handleDelete = (id) => {
    deleteUser(id).then(() => {
      loadUsers();
    });

  };

  return (
    <div>
      <h2>User List</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>

              <td>
                <button onClick={() => onEdit(user)}>Edit</button>
                &nbsp;
                <button onClick={() => handleDelete(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default UserList;
