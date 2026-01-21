import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProjectCard from "../ui/ProjectCard";
import { ArrowRight } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  slug: string;
}

interface FeaturedProjectsProps {
  projects: Project[];
}

const FeaturedProjects = ({ projects }: FeaturedProjectsProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="featured-projects"
      ref={sectionRef}
      className="section-spacing bg-background"
    >
      <div className="container-fashion">
        {/* Section Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="space-y-4">
            <p className="text-xs tracking-[0.3em] uppercase text-primary font-body">
              Selected Works
            </p>
            <h2 className="display-heading-md">
              Featured Projects
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="group flex items-center gap-2 text-sm tracking-[0.1em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300 font-body"
          >
            View All
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </Link>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              <ProjectCard
                title={project.title}
                category={project.category}
                image={project.image}
                slug={project.slug}
                aspectRatio={index === 0 ? "landscape" : "portrait"}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
