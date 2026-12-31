
import { useParams, Link } from "react-router-dom";
import projects from "../../data/projects";
import "./ProjectDetail.scss";

function ProjectDetail() {
  const { id } = useParams();

  // Buscamos el proyecto mediante su identificador.
  const project = projects.find((item) => item.id === id);

  // Si el proyecto no existe.
  if (!project) {
    return (
      <main className="project-detail">
        <h1>Project not found</h1>
        <Link to="/">Back to projects</Link>
      </main>
    );
  }

  return (
    <main className="project-detail">
      <header className="project-detail__header">
        <span>
          {project.category} / {project.subcategory}
        </span>

        <h1>{project.title}</h1>
      </header>

      <Link to="/" className="project-detail__back">
        ← Back to projects
      </Link>

      {project.images?.length > 0 ? (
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
                onError={(event) => {
                  console.error("No se pudo cargar la imagen:", image);
                  event.currentTarget.style.display = "none";
                }}
              />
            </figure>
          ))}
        </section>
      ) : (
        <p className="project-detail__empty">
          No photographs available for this project.
        </p>
      )}
    </main>
  );
}

export default ProjectDetail;
