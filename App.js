import React from "react";
import "./App.css";

function Card(props) {
  return (
    <div className="card">
      <h1>{props.emoji}</h1>
      <h2>{props.name}</h2>
      <p>{props.role}</p>
      <button>+ Follow</button>
    </div>
  );
}

function App() {
  return (
    <div className="container">
      <Card
        emoji="👨‍💻"
        name="Sharath"
        role="Full Stack Developer"
      />

      <Card
        emoji="🎨"
        name="Janu"
        role="UI Designer"
      />
    </div>
  );
}

export default App;
