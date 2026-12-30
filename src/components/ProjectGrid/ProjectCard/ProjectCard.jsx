
function ProjectCard({ project }) {
  return (
    <article
      className={`project-grid__item project-grid__item--${project.size}`}
      key={project.id}
    >
      <a
        href={`/project/${project.id}`}
        className="project-grid__link"
      >
        <img
          src={project.cover}
          alt={`${project.title} photography`}
          loading="lazy"
        />

        <div className="project-grid__overlay">
          <span>{project.category}</span>
          <h2>{project.title}</h2>
        </div>
      </a>
    </article>
  );
}

export default ProjectCard;
