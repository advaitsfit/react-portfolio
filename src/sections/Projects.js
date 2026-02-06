import React from "react";
import ProjectCard from "../components/ProjectCard";

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <ul>
        <li>React Portfolio Website</li>
        <li>Task Management App</li>
        <li>E-commerce Cart Application</li>
      </ul>
      <ProjectCard
        title="Portfolio Website"
        description="Personal portfolio built using React."
        image="/images/project1.png"
      />
    </section>
  );
}

export default Projects;
