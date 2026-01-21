import { Link } from "react-router-dom";

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  slug: string;
  aspectRatio?: "portrait" | "landscape" | "square";
}

const ProjectCard = ({
  title,
  category,
  image,
  slug,
  aspectRatio = "portrait",
}: ProjectCardProps) => {
  const aspectClasses = {
    portrait: "aspect-[3/4]",
    landscape: "aspect-[4/3]",
    square: "aspect-square",
  };

  return (
    <Link to={`/portfolio/${slug}`} className="group block">
      <article className="project-card">
        <div className={`relative overflow-hidden ${aspectClasses[aspectRatio]}`}>
          <img
            src={image}
            alt={title}
            className="project-card-image"
            loading="lazy"
          />
          <div className="project-card-overlay flex items-center justify-center">
            <span className="text-xs tracking-[0.2em] uppercase text-foreground font-body">
              View Project
            </span>
          </div>
        </div>
        <div className="mt-4 space-y-1">
          <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground font-body">
            {category}
          </p>
          <h3 className="font-display text-lg md:text-xl tracking-wide text-foreground group-hover:text-primary transition-colors duration-300">
            {title}
          </h3>
        </div>
      </article>
    </Link>
  );
};

export default ProjectCard;
