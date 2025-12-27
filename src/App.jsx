import React, { useState } from "react";
import LevelOne from "./Components/LevelOne";
import "./App.css";

function App() {
  const [message, setMessage] = useState("Hello from Parent Component");

  return (
    <div className="app">
      <h2>Parent Component</h2>
      <p><strong>Message:</strong> {message}</p>

      <LevelOne message={message} setMessage={setMessage} />
    </div>
  );
}

export default App;
