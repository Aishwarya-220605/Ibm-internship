import React, { useState, useEffect } from "react";

function App() {
  const [students, setStudents] = useState([]);

  // Fetch data when page loads
  useEffect(() => {
    fetch("http://localhost:5000/students")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.error("Error connecting:", err));
  }, []);

  return (
    <div style={{ padding: "50px", fontFamily: "Arial", textAlign: "center" }}>
      <h2>Student List</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {students.map((student) => (
          <li
            key={student.id}
            style={{
              margin: "10px",
              padding: "15px",
              borderRadius: "8px",
              boxShadow: "0px 0px 10px #ccc",
            }}
          >
            <strong>Name:</strong> {student.name}
            <br />
            <strong>Age:</strong> {student.age}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

