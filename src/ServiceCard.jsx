import React from "react";

const ServiceCard = ({ title, description, icon }) => {
  return (
    <div style={{
      background: "linear-gradient(135deg, #ffffff, #e0e7ff)",
      borderRadius: "20px",
      padding: "30px 25px",
      margin: "15px",
      minWidth: "260px",
      maxWidth: "300px",
      flex: "1",
      textAlign: "center",
      boxShadow: "0 12px 25px rgba(0,0,0,0.1)",
      transition: "transform 0.3s, box-shadow 0.3s",
      cursor: "pointer"
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = "translateY(-8px)";
      e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.15)";
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.1)";
    }}>
      <div style={{ fontSize: "3rem", color: "#4f46e5", marginBottom: "15px" }}>{icon}</div>
      <h2 style={{ color: "#1e3a8a", marginBottom: "12px", fontSize: "1.4rem" }}>{title}</h2>
      <p style={{ color: "#4b5563", fontSize: "0.95rem", lineHeight: "1.6" }}>{description}</p>
    </div>
  );
};

export default ServiceCard;
