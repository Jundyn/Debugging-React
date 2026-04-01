import React from "react";
import UserCard from "./UserCard";

function UserList({ users }) {
  return (
    <div>
      <h2>User List</h2>
      {users.map((user) => (
        // BUG: Missing key prop
        <UserCard userData={user} />
      ))}
    </div>
  );
}

export default UserList;