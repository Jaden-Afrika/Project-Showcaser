import ProjectCard from "./ProjectCard";

function ProjectList({ projects, onDelete }) {
  return (
    <div className="list">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default ProjectList;