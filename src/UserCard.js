import React from "react";

function UserCard(props) {
  return (
    <div style={{ border: "1px solid black", margin: "10px" }}>
      {/* BUG: Wrong prop name (userData vs user) */}
      <p>Name: {props.user.name}</p>
      <p>Age: {props.user.age}</p>
    </div>
  );
}

export default UserCard;