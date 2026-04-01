import React, { useState } from "react";
import UserList from "./UserList";
import Counter from "./Counter";

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "Alice", age: 25 },
    { id: 2, name: "Bob", age: 30 },
    { id: 3, name: "Charlie", age: 28 }
  ]);

  return (
    <div>
      <h1>Debugging Practice App</h1>
      <Counter />
      <UserList users={users} />
    </div>
  );
}

export default App;