
import ProjectGrid from "../ProjectGrid/ProjectGrid";

import "./Galleries.scss";

function Galleries() {
  return (
    <section className="galleries" id="galleries">

      <div className="galleries__header">
        <span className="galleries__subtitle">
          PORTFOLIO / 2026
        </span>

        <h2 className="galleries__title">
          Selected Work
        </h2>
      </div>

      <div className="galleries__content">
        <ProjectGrid />
      </div>

    </section>
  );
}

export default Galleries;
