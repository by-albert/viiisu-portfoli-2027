
import { useParams, Link } from "react-router-dom";
import projects from "../../data/projects";
import "./ProjectDetail.scss";

function ProjectDetail() {
  const { id } = useParams();

  // Buscamos el proyecto seleccionado
  const project = projects.find(
    (item) => item.id === id
  );

  // Si no existe el proyecto
  if (!project) {
    return (
      <section className="project-detail">
        <h1>Project not found</h1>
        <Link to="/">Back to home</Link>
      </section>
    );
  }

  return (
    <main className="project-detail">
      <header className="project-detail__header">
        <span>{project.category} / {project.subcategory}</span>
        <h1>{project.title}</h1>
      </header>

      <Link to="/" className="project-detail__back">
        ← Back to projects
      </Link>

      <section className="project-detail__gallery">
        {project.images.map((image, index) => (
          <figure
            className="project-detail__image"
            key={`${project.id}-${index}`}
          >
            <img
              src={image}
              alt={`${project.title} photography ${index + 1}`}
              loading="lazy"
            />
          </figure>
        ))}
      </section>

    </main>
  );
}

export default ProjectDetail;
