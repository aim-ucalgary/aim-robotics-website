import TechnicalLabel from "./TechnicalLabel";
import type { EngineeringProject } from "../content/types";
import "./ProjectFeature.css";

interface ProjectFeatureProps {
  project: EngineeringProject;
  /** Mirrors the band: image on the left, text on the right. */
  reversed: boolean;
}

/** Full-width image band that fades to black behind the text, for one engineering project. */
function ProjectFeature({ project, reversed }: ProjectFeatureProps) {
  const bandClasses = [
    "project-feature",
    "reveal",
    reversed ? "project-feature--reversed" : "",
    project.mediaFit === "contain" ? "project-feature--contain" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const imageClasses = [
    "project-feature__image",
    project.mediaInvert ? "project-feature__image--invert" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={bandClasses}>
      <figure className="project-feature__media">
        {project.mediaImage ? (
          <img src={project.mediaImage} alt={project.title} className={imageClasses} />
        ) : (
          <span className="project-feature__placeholder">[ {project.mediaLabel} ]</span>
        )}

        {project.mediaSource ? (
          <figcaption className="project-feature__source">
            <a href={project.mediaSource.href} target="_blank" rel="noreferrer">
              Source: {project.mediaSource.label} ↗
            </a>
          </figcaption>
        ) : null}
      </figure>

      <div className="container project-feature__inner">
        <div className="project-feature__body">
          <div className="project-feature__meta">
            <span className="project-feature__number">{project.number}</span>
            <TechnicalLabel accent>{project.tag}</TechnicalLabel>
          </div>
          <h3 className="project-feature__title">{project.title}</h3>
          <p className="project-feature__description">{project.description}</p>
        </div>
      </div>
    </article>
  );
}

export default ProjectFeature;
