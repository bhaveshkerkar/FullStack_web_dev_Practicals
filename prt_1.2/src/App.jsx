import React, { useState } from "react";
import UserCard from "./UserCard";

function App() {
  // Step 1: create state
  const [user, setUser] = useState({
    name: "Bhavesh Kerkar",
    age: 20,
    course: "BSc IT",
  });

  // Step 2: function to update state dynamically
  const updateUser = () => {
    setUser({
      name: "Rohit Kerkar",
      age: 24,
      course: "MSc CS",
    });
  };

  return (
    <div className="app">
      <h1>Practical 2 – State & Props Example</h1>
      {/* Step 3: pass data as props */}
      <UserCard userData={user} />

      {/* Step 4: update state dynamically */}
      <button onClick={updateUser}>Change User</button>
    </div>
  );
}

export default App;
