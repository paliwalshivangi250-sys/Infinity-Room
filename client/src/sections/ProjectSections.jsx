import React from "react";
import ProjectCard from "../components/ProjectCard";

function ProjectsSection() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>✨ Exhibition Rooms</h1>

      <ProjectCard 
        title="Infinity Light" 
        description="Infinite reflections of light and space"
        link="/infinity-light"
      />

      <ProjectCard 
        title="Pile of Thoughts" 
        description="Anonymous thoughts flowing as ink"
        link="/pile-of-thoughts"
      />

      <ProjectCard 
        title="Alter Egos" 
        description="AI mirror of alternate identities"
        link="/alter-egos"
      />

      <ProjectCard 
        title="Fashion Bleed" 
        description="Patterns flowing from garments to you"
        link="/fashion-bleed"
      />

      <ProjectCard 
        title="Float Room" 
        description="Walk through blooming stillness"
        link="/float-room"
      />
    </div>
  );
}

export default ProjectsSection;
