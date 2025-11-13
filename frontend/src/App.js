import React, { useState } from "react";
import UserList from "./Components/userList";
import UserForm from "./Components/userForm";
import LoginPage from "./Components/loginPage";

function App() {

  const [loggedInUser, setLoggedInUser] = useState(null);
  const [reload, setReload] = useState(false);
  const [editUser, setEditUser] = useState(null);

  const triggerReload = () => {
    setReload(prev => !prev);
  };

  const handleEdit = (user) => {
    setEditUser(user);
  };

  // ✅ if not logged in, show login page
  if (!loggedInUser) {
    return <LoginPage onLoginSuccess={setLoggedInUser} />;
  }

  // ✅ after login, show dashboard
  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome, {loggedInUser.name}</h1>

      <UserForm onSuccess={triggerReload} selectedUser={editUser} />
      <hr />
      <UserList onEdit={handleEdit} reload={reload} />
    </div>
  );
}

export default App;
