import React from "react";
import { useNavigate } from "react-router-dom";

function ProjectCard({ title, description, link }) {
  const navigate = useNavigate();

  return (
    <div 
      className="card"
      onClick={() => navigate(link)}
      style={{
        border: "1px solid white",
        margin: "20px",
        padding: "20px",
        cursor: "pointer"
      }}
    >
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default ProjectCard;
