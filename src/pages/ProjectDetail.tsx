import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";

const projectsData: Record<string, {
  title: string;
  category: string;
  year: string;
  description: string;
  details: string[];
  images: string[];
  materials?: string[];
  techniques?: string[];
}> = {
  "metamorphosis-collection": {
    title: "Metamorphosis Collection",
    category: "Ready-to-Wear",
    year: "2024",
    description: "A six-piece collection exploring themes of transformation and evolution through structured tailoring and fluid draping. Inspired by the lifecycle of the butterfly, each garment represents a stage of metamorphosis—from cocoon-like wrapped silhouettes to expansive, wing-inspired forms.",
    details: [
      "This collection was developed as part of my junior year thesis project, exploring the intersection of nature and fashion.",
      "The design process began with extensive research into biomimicry and natural patterns of transformation, resulting in a collection that speaks to personal growth and reinvention.",
    ],
    images: [project1, project2, project3],
    materials: ["Organic wool", "Silk charmeuse", "Recycled polyester"],
    techniques: ["Tailoring", "Draping", "Hand-finishing"],
  },
  "sculptural-draping": {
    title: "Sculptural Draping Study",
    category: "Technical Work",
    year: "2024",
    description: "An exploration of three-dimensional form through fabric manipulation. This study focuses on creating architectural structures using only draping techniques, without traditional pattern cutting.",
    details: [
      "Working directly on the dress form, this project challenged conventional construction methods by relying entirely on the natural behavior of fabric.",
      "Each piece was developed through hours of experimentation, allowing the material to guide the final form.",
    ],
    images: [project2, project1, project4],
    materials: ["Silk organza", "Cotton muslin", "Japanese crepe"],
    techniques: ["Zero-waste draping", "Pleating", "Sculptural techniques"],
  },
  "capsule-essentials": {
    title: "Capsule Essentials",
    category: "Collections",
    year: "2023",
    description: "A minimalist capsule wardrobe collection focusing on versatile, timeless pieces designed for longevity and sustainability.",
    details: [
      "This project addresses the environmental impact of fast fashion by creating investment pieces meant to last for years.",
      "Each garment is designed to work seamlessly with others in the collection, maximizing wearability with minimal pieces.",
    ],
    images: [project3, project1, project2],
    materials: ["GOTS certified organic cotton", "Tencel", "Deadstock wool"],
    techniques: ["Minimal seaming", "Modular design", "Natural dyeing"],
  },
  "evening-wear-sketches": {
    title: "Evening Wear Sketches",
    category: "Illustrations",
    year: "2024",
    description: "A collection of fashion illustrations exploring glamorous evening wear concepts, combining traditional hand-drawing techniques with digital enhancement.",
    details: [
      "These illustrations represent conceptual designs for a hypothetical haute couture evening wear line.",
      "The focus was on capturing movement, fabric behavior, and the emotional essence of each design.",
    ],
    images: [project4, project2, project3],
    techniques: ["Pencil rendering", "Watercolor", "Digital enhancement"],
  },
  "deconstruction-series": {
    title: "Deconstruction Series",
    category: "Concepts",
    year: "2023",
    description: "An experimental project deconstructing classic garment archetypes to understand their fundamental construction and reimagine their form.",
    details: [
      "By taking apart vintage garments piece by piece, this project examines the engineering behind classic design.",
      "The insights gained informed new designs that honor traditional construction while pushing creative boundaries.",
    ],
    images: [project1, project3, project4],
    techniques: ["Deconstruction", "Reconstruction", "Upcycling"],
  },
  "pattern-development": {
    title: "Pattern Development",
    category: "Technical",
    year: "2024",
    description: "Technical pattern-making studies exploring precision cutting, dart manipulation, and advanced construction techniques.",
    details: [
      "This body of work demonstrates proficiency in flat pattern making and the translation of design concepts into technical specifications.",
      "Each study includes full technical packages ready for production.",
    ],
    images: [project2, project4, project1],
    techniques: ["Flat pattern", "Dart manipulation", "Grading"],
  },
};

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, [slug]);

  const project = slug ? projectsData[slug] : null;

  if (!project) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="display-heading-md mb-4">Project Not Found</h1>
            <Link to="/portfolio" className="btn-editorial">
              Back to Portfolio
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  // Get adjacent projects for navigation
  const projectSlugs = Object.keys(projectsData);
  const currentIndex = projectSlugs.indexOf(slug || "");
  const prevSlug = currentIndex > 0 ? projectSlugs[currentIndex - 1] : null;
  const nextSlug = currentIndex < projectSlugs.length - 1 ? projectSlugs[currentIndex + 1] : null;

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-16 bg-background">
        <div className="container-fashion">
          <Link
            to="/portfolio"
            className={`inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300 mb-8 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <ArrowLeft size={16} />
            <span className="text-xs tracking-[0.15em] uppercase font-body">
              Back to Portfolio
            </span>
          </Link>

          <div
            className={`transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-4">
              {project.category} — {project.year}
            </p>
            <h1 className="display-heading-lg mb-6">{project.title}</h1>
            <p className="body-text text-muted-foreground max-w-3xl">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Image */}
      <section className="pb-16 md:pb-24 bg-background">
        <div className="container-fashion">
          <div
            className={`aspect-[16/9] overflow-hidden transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <img
              src={project.images[0]}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="pb-16 md:pb-24 bg-background">
        <div className="container-fashion">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Info Sidebar */}
            <div
              className={`space-y-8 transition-all duration-700 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {project.materials && (
                <div className="space-y-3">
                  <h3 className="text-xs tracking-[0.2em] uppercase text-primary font-body font-medium">
                    Materials
                  </h3>
                  <ul className="space-y-2">
                    {project.materials.map((material) => (
                      <li key={material} className="body-text-sm text-muted-foreground">
                        {material}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.techniques && (
                <div className="space-y-3">
                  <h3 className="text-xs tracking-[0.2em] uppercase text-primary font-body font-medium">
                    Techniques
                  </h3>
                  <ul className="space-y-2">
                    {project.techniques.map((technique) => (
                      <li key={technique} className="body-text-sm text-muted-foreground">
                        {technique}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Main Content */}
            <div
              className={`lg:col-span-2 space-y-6 transition-all duration-700 delay-400 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {project.details.map((paragraph, index) => (
                <p key={index} className="body-text text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="pb-20 md:pb-32 bg-background">
        <div className="container-fashion">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {project.images.slice(1).map((image, index) => (
              <div
                key={index}
                className={`overflow-hidden transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${500 + index * 100}ms` }}
              >
                <img
                  src={image}
                  alt={`${project.title} - Image ${index + 2}`}
                  className="w-full h-full object-cover aspect-[4/5]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Navigation */}
      <section className="py-12 border-t border-border bg-background">
        <div className="container-fashion">
          <div className="flex justify-between items-center">
            {prevSlug ? (
              <Link
                to={`/portfolio/${prevSlug}`}
                className="group flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                <ArrowLeft
                  size={16}
                  className="group-hover:-translate-x-1 transition-transform duration-300"
                />
                <span className="text-xs tracking-[0.15em] uppercase font-body">
                  Previous
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextSlug ? (
              <Link
                to={`/portfolio/${nextSlug}`}
                className="group flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                <span className="text-xs tracking-[0.15em] uppercase font-body">
                  Next
                </span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProjectDetail;
