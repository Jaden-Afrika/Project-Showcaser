function ProjectCard({ project, onDelete }) {
  return (
    <div className="card">
      <div className="icon" onClick={() => onDelete(project.id)}>✖</div>
      <div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </div>
  );
}

export default ProjectCard;