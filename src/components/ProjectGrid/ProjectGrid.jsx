
import projects from "../../data/projects";
import ProjectCard from "./ProjectCard/ProjectCard";
import "./ProjectGrid.scss";

function ProjectGrid() {
  return (
    <section className="project-grid" id="work">
      {projects.map((project) => (
        <ProjectCard
          project={project}
          key={project.id}
        />
      ))}
    </section>
  );
}

export default ProjectGrid;
