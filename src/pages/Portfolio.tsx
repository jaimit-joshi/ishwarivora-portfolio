import { useState, useRef, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import ProjectCard from "@/components/ui/ProjectCard";
import contemporaryTop1 from "@/assets/contemporary-top-1.jpg";
import contemporaryTop2 from "@/assets/contemporary-top-2.jpg";
import contemporaryTop3 from "@/assets/contemporary-top-3.jpg";

const categories = [{
  id: "all",
  name: "All Work"
}, {
  id: "collections",
  name: "Collections"
}, {
  id: "technical",
  name: "Technical"
}, {
  id: "concepts",
  name: "Concepts"
}, {
  id: "illustrations",
  name: "Illustrations"
}];

const projects = [{
  id: "1",
  title: "The Contemporary Top",
  category: "collections",
  image: contemporaryTop3,
  slug: "contemporary-top"
}, {
  id: "2",
  title: "The Contemporary Top - Back Detail",
  category: "technical",
  image: contemporaryTop1,
  slug: "contemporary-top-back"
}, {
  id: "3",
  title: "The Contemporary Top - Full View",
  category: "technical",
  image: contemporaryTop2,
  slug: "contemporary-top-full"
}];
const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [isVisible, setIsVisible] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setIsVisible(true);
  }, []);
  const filteredProjects = activeCategory === "all" ? projects : projects.filter(p => p.category === activeCategory);
  return <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-background">
        <div className="container-fashion">
          <div ref={headerRef} className={`max-w-3xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-4">
              Portfolio
            </p>
            <h1 className="display-heading-lg mb-6">SELECTED WORK</h1>
            <p className="body-text text-muted-foreground max-w-xl">
              A curated collection of fashion design projects spanning collections, 
              technical construction, concept development, and illustration work.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Navigation */}
      <section className="py-8 border-y border-border bg-background sticky top-20 md:top-24 z-30">
        <div className="container-fashion">
          <div className="flex flex-wrap gap-4 md:gap-8">
            {categories.map(category => <button key={category.id} onClick={() => setActiveCategory(category.id)} className={`text-xs tracking-[0.15em] uppercase font-body transition-all duration-300 pb-1 border-b ${activeCategory === category.id ? "text-foreground border-primary" : "text-muted-foreground border-transparent hover:text-foreground"}`}>
                {category.name}
              </button>)}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-spacing bg-background">
        <div className="container-fashion">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {filteredProjects.map((project, index) => <div key={project.id} className={`transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{
            transitionDelay: `${index * 100}ms`
          }}>
                <ProjectCard title={project.title} category={categories.find(c => c.id === project.category)?.name || ""} image={project.image} slug={project.slug} aspectRatio={index % 3 === 0 ? "landscape" : "portrait"} />
              </div>)}
          </div>
        </div>
      </section>
    </Layout>;
};
export default Portfolio;