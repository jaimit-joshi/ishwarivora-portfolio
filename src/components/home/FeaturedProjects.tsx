import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  images: string[];
  slug: string;
}

interface FeaturedProjectsProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
}

const FeaturedProjects = ({ projects, onProjectClick }: FeaturedProjectsProps) => {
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
      <div className="w-full">
        {/* Section Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 container-fashion transition-all duration-700 ${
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-1 gap-y-10">
          {projects.map((project, index) => (
            <Button
              variant="ghost"
              key={project.id}
              className={`group block h-auto w-full min-w-0 rounded-none p-0 whitespace-normal text-left hover:bg-transparent cursor-pointer transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
              onClick={() => onProjectClick(project)}
            >
              {/* Project Card */}
              <div className="relative aspect-[4/5] overflow-hidden bg-muted/5">
                <div className="h-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain transition-opacity duration-700"
                  />
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">
                      View Collection
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {project.images.length} images
                    </p>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="mt-5 px-6 md:px-8 space-y-2">
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body">
                  {project.category}
                </p>
                <h3 className="heading-sm group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
              </div>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
