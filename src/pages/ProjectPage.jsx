import Sticker from '../components/Sticker.jsx';

const stickerColors = [
  'coral',
  'sky',
  'sage',
  'mustard',
  'pink',
  'lavender'
];

function ProjectNote({ project, index }) {
  return (
    <article className="project-note">

      {/* tape */}
      <span className="project-note__tape" />

      {/* number */}
      <span className="project-note__number">
        {String(index + 1).padStart(2, '0')}
      </span>

      {/* project image */}
      <div className="project-note__image-wrap">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="project-note__image"
          />
        ) : (
          <div className="project-note__placeholder">
            <span>🖼️</span>
            <small>add project image</small>
          </div>
        )}
      </div>

      {/* title + date */}
      <div className="project-note__header">
        <h3>{project.title}</h3>

        {project.date && (
          <span className="project-note__date">
            {project.date}
          </span>
        )}
      </div>

      {/* description */}
      <p className="project-note__description">
        {project.description}
      </p>

      {/* tech stack */}
      {project.techStack?.length > 0 && (
        <div className="project-note__tech">
          {project.techStack.map((tech, i) => (
            <Sticker
              key={tech}
              label={tech}
              color={stickerColors[i % stickerColors.length]}
              rotate={i % 2 === 0 ? -2 : 2}
            />
          ))}
        </div>
      )}

      {/* footer */}
      <div className="project-note__footer">

        <div className="project-note__links">

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
            >
              Live ↗
            </a>
          )}

        </div>

        {project.annotation && (
          <span className="project-note__annotation">
            {project.annotation}
          </span>
        )}

      </div>

    </article>
  );
}


export function ProjectNotesPage({ page }) {
  return (
    <div className="page page--project-notes">

      <div className="project-notes-heading">

  {page.showSmallHeading && (
    <span className="project-notes-heading__small">
      little things I've built ❤︎
    </span>
  )}

  {page.showMainHeading && (
    <div className="project-notes-heading__main">
      <h2>My Projects</h2>
      <span className="project-notes-heading__folder">🗂️💻</span>
    </div>
  )}

</div>


      <div className="project-notes-list">

        {page.items.map((project, index) => (
          <ProjectNote
            key={project.title}
            project={project}
            index={page.startIndex + index}
/>
        ))}

      </div>


      {page.isLastPage && (
        <div className="projects-end-note">
          more projects on GitHub ↗
        </div>
      )}

    </div>
  );
}