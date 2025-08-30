import React from "react";
import ServiceList from "./ServiceList";

function App() {
  return (
    <div style={{
      padding: "60px 20px",
      fontFamily: "'Poppins', sans-serif",
      backgroundColor: "#f0f4f8",
      minHeight: "100vh"
    }}>
      <h1 style={{
        textAlign: "center",
        marginBottom: "50px",
        color: "#1e3a8a",
        fontSize: "2.5rem",
        fontWeight: "600"
      }}>
        Our Services
      </h1>
      <ServiceList />
    </div>
  );
}

export default App;
