import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import ProjectLightbox from "@/components/ui/ProjectLightbox";

// Contemporary Top collection images
import contemporaryTop1 from "@/assets/contemporary-top-1.jpg";
import contemporaryTop2 from "@/assets/contemporary-top-2.jpg";
import contemporaryTop3 from "@/assets/contemporary-top-3.jpg";

// Flared Skirt collection images
import flaredSkirt1 from "@/assets/flared-skirt-1.jpg";
import flaredSkirt2 from "@/assets/flared-skirt-2.jpg";
import flaredSkirt3 from "@/assets/flared-skirt-3.jpg";
import flaredSkirt4 from "@/assets/flared-skirt-4.jpg";
import flaredSkirt5 from "@/assets/flared-skirt-5.jpg";
import flaredSkirt6 from "@/assets/flared-skirt-6.jpg";

// Geometric Garment collection images
import geometricGarment1 from "@/assets/geometric-garment-1.jpg";
import geometricGarment2 from "@/assets/geometric-garment-2.jpg";

// Non-Textile Project collection images
import nonTextile1 from "@/assets/non-textile-1.jpg";
import nonTextile2 from "@/assets/non-textile-2.jpg";
import nonTextile3 from "@/assets/non-textile-3.jpg";

// Block Print Dress collection images
import blockPrintDress1 from "@/assets/block-print-dress-1.jpg";
import blockPrintDress2 from "@/assets/block-print-dress-2.jpg";
import blockPrintDress3 from "@/assets/block-print-dress-3.jpg";
import blockPrintDress4 from "@/assets/block-print-dress-4.jpg";

// Uploaded PDF pages, kept in their original order.
import safar1 from "@/assets/safar-page-1.jpg.asset.json";
import safar2 from "@/assets/safar-page-2.jpg.asset.json";
import safar3 from "@/assets/safar-page-3.jpg.asset.json";
import safar4 from "@/assets/safar-page-4.jpg.asset.json";
import safar5 from "@/assets/safar-page-5.jpg.asset.json";
import safar6 from "@/assets/safar-page-6.jpg.asset.json";
import safar7 from "@/assets/safar-page-7.jpg.asset.json";
import safar8 from "@/assets/safar-page-8.jpg.asset.json";
import safar9 from "@/assets/safar-page-9.jpg.asset.json";
import safar10 from "@/assets/safar-page-10.jpg.asset.json";
import safar11 from "@/assets/safar-page-11.jpg.asset.json";
import safar12 from "@/assets/safar-page-12.jpg.asset.json";
import bridal1 from "@/assets/bridal-page-1.jpg.asset.json";
import bridal2 from "@/assets/bridal-page-2.jpg.asset.json";
import bridal3 from "@/assets/bridal-page-3.jpg.asset.json";
import bridal4 from "@/assets/bridal-page-4.jpg.asset.json";
import bridal5 from "@/assets/bridal-page-5.jpg.asset.json";
import bridal6 from "@/assets/bridal-page-6.jpg.asset.json";
import hiveColony1 from "@/assets/hive-colony-page-1.jpg.asset.json";
import hiveColony2 from "@/assets/hive-colony-page-2.jpg.asset.json";
import hiveColony3 from "@/assets/hive-colony-page-3.jpg.asset.json";
import hiveColony4 from "@/assets/hive-colony-page-4.jpg.asset.json";
import hiveColony5 from "@/assets/hive-colony-page-5.jpg.asset.json";
import hiveColony6 from "@/assets/hive-colony-page-6.jpg.asset.json";
import hiveColony7 from "@/assets/hive-colony-page-7.jpg.asset.json";
import levisFinal1 from "@/assets/levis-final-page-1.jpg.asset.json";
import levisFinal2 from "@/assets/levis-final-page-2.jpg.asset.json";
import levisFinal3 from "@/assets/levis-final-page-3.jpg.asset.json";
import levisFinal4 from "@/assets/levis-final-page-4.jpg.asset.json";
import levisFinal5 from "@/assets/levis-final-page-5.jpg.asset.json";
import levisFinal6 from "@/assets/levis-final-page-6.jpg.asset.json";
import levisFinal7 from "@/assets/levis-final-page-7.jpg.asset.json";
import levisFinal8 from "@/assets/levis-final-page-8.jpg.asset.json";
import levisFinal9 from "@/assets/levis-final-page-9.jpg.asset.json";
import levisFinal10 from "@/assets/levis-final-page-10.jpg.asset.json";
import levisFinal11 from "@/assets/levis-final-page-11.jpg.asset.json";
import levisFinal12 from "@/assets/levis-final-page-12.jpg.asset.json";
import levisFinal13 from "@/assets/levis-final-page-13.jpg.asset.json";
import levisFinal14 from "@/assets/levis-final-page-14.jpg.asset.json";

import animalPrintPdf1 from "@/assets/animal-print-pdf-page-1.jpg.asset.json";
import animalPrintPdf2 from "@/assets/animal-print-pdf-page-2.jpg.asset.json";
import animalPrintPdf3 from "@/assets/animal-print-pdf-page-3.jpg.asset.json";
import animalPrintPdf4 from "@/assets/animal-print-pdf-page-4.jpg.asset.json";
import animalPrintPdf5 from "@/assets/animal-print-pdf-page-5.jpg.asset.json";
import animalPrintPdf6 from "@/assets/animal-print-pdf-page-6.jpg.asset.json";
import animalPrintPdf7 from "@/assets/animal-print-pdf-page-7.jpg.asset.json";
import animalPrintPdf8 from "@/assets/animal-print-pdf-page-8.jpg.asset.json";
import animalPrintPdf9 from "@/assets/animal-print-pdf-page-9.jpg.asset.json";
import animalPrintPdf10 from "@/assets/animal-print-pdf-page-10.jpg.asset.json";

export const categories = [
  { id: "projects", name: "Projects" },
  { id: "sewing", name: "Sewing" },
];

// Projects grouped by collection - each project contains multiple related images
export const projects = [
  {
    id: "safar",
    title: "Safar",
    category: "projects",
    coverImage: safar1.url,
    images: [safar1.url, safar2.url, safar3.url, safar4.url, safar5.url, safar6.url, safar7.url, safar8.url, safar9.url, safar10.url, safar11.url, safar12.url],
    year: "",
  },
  {
    id: "bridal",
    title: "Rajsi - The Bridal Project",
    category: "projects",
    coverImage: bridal1.url,
    images: [bridal1.url, bridal2.url, bridal3.url, bridal4.url, bridal5.url, bridal6.url],
    year: "",
  },
  {
    id: "hive-colony",
    title: "Hive & Colony",
    category: "projects",
    coverImage: hiveColony1.url,
    images: [hiveColony1.url, hiveColony2.url, hiveColony3.url, hiveColony4.url, hiveColony5.url, hiveColony6.url, hiveColony7.url],
    year: "",
  },
  {
    id: "levis-final",
    title: "Levis - Form in Blue (Tech Packs)",
    category: "projects",
    coverImage: levisFinal1.url,
    images: [levisFinal1.url, levisFinal2.url, levisFinal3.url, levisFinal4.url, levisFinal5.url, levisFinal6.url, levisFinal7.url, levisFinal8.url, levisFinal9.url, levisFinal10.url, levisFinal11.url, levisFinal12.url, levisFinal13.url, levisFinal14.url],
    year: "",
  },
  {
    id: "animal-print-pdf",
    title: "Digital Textile Design-Animal Prints",
    category: "projects",
    coverImage: animalPrintPdf1.url,
    images: [animalPrintPdf1.url, animalPrintPdf2.url, animalPrintPdf3.url, animalPrintPdf4.url, animalPrintPdf5.url, animalPrintPdf6.url, animalPrintPdf7.url, animalPrintPdf8.url, animalPrintPdf9.url, animalPrintPdf10.url],
    year: "",
  },
  // 2025
  {
    id: "non-textile-project",
    title: "The Non-Textile Project",
    category: "projects",
    coverImage: nonTextile1,
    images: [nonTextile1, nonTextile2, nonTextile3],
    year: "2025",
  },
  // 2024
  {
    id: "geometric-garment",
    title: "The Geometric Garment",
    category: "sewing",
    coverImage: geometricGarment1,
    images: [geometricGarment1, geometricGarment2],
    year: "2024",
  },
  // 2023
  {
    id: "contemporary-top",
    title: "The Contemporary Top",
    category: "sewing",
    coverImage: contemporaryTop3,
    images: [contemporaryTop3, contemporaryTop1, contemporaryTop2],
    year: "2023",
  },
  {
    id: "flared-skirt",
    title: "The Flared Skirt",
    category: "sewing",
    coverImage: flaredSkirt1,
    images: [flaredSkirt1, flaredSkirt2, flaredSkirt3, flaredSkirt4, flaredSkirt5, flaredSkirt6],
    year: "2023",
  },
  {
    id: "block-print-dress",
    title: "The Block Print Dress",
    category: "sewing",
    coverImage: blockPrintDress1,
    images: [blockPrintDress1, blockPrintDress2, blockPrintDress3, blockPrintDress4],
    year: "2023",
  },
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("projects");
  const [isVisible, setIsVisible] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const filteredProjects = projects.filter((p) => p.category === activeCategory);

  const openLightbox = (project: typeof projects[0]) => {
    setSelectedProject(project);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedProject(null);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-12 pb-10 md:pt-14 md:pb-12 bg-background">
        <div className="container-fashion">
          <div
            ref={headerRef}
            className={`max-w-4xl mx-auto text-center transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-4">
              Portfolio
            </p>
            <h1 className="display-heading-md mb-5">SELECTED WORK</h1>
            <p className="body-text text-muted-foreground max-w-xl mx-auto">
              A curated collection of fashion design projects spanning collections,
              technical construction, concept development, and illustration work.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Navigation */}
      <section className="py-5 border-y border-border bg-background sticky top-20 md:top-32 z-30">
        <div className="container-fashion">
          <div className="flex justify-center flex-wrap gap-x-6 gap-y-3 md:gap-8">
            {categories.map((category) => (
              <Button
                variant="ghost"
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={activeCategory === category.id}
                className={`h-auto rounded-none px-0 py-1 hover:bg-transparent text-xs tracking-[0.15em] uppercase font-body transition-all duration-300 pb-1 border-b ${
                  activeCategory === category.id
                    ? "text-foreground border-primary"
                    : "text-muted-foreground border-transparent hover:text-foreground"
                }`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pt-5 pb-16 bg-background">
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-x-1 gap-y-6 md:gap-y-8">
            {filteredProjects.map((project, index) => (
              <Button
                variant="ghost"
                key={project.id}
                className={`group block h-auto w-full min-w-0 rounded-none p-0 whitespace-normal text-left hover:bg-transparent cursor-pointer transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onClick={() => openLightbox(project)}
              >
                {/* Project title above the cover */}
                <div className="mb-3 px-6 md:px-8 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body">
                      {categories.find((c) => c.id === project.category)?.name}
                    </p>
                    <p className="text-xs tracking-[0.15em] text-muted-foreground font-body">
                      {project.year}
                    </p>
                  </div>
                  <h3 className="text-lg font-display tracking-wide text-foreground group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                </div>
                {/* Project Card */}
                <div className={`relative overflow-hidden bg-muted/5 ${project.category === "sewing" ? "aspect-[4/5]" : ""}`}>
                  <div className="h-full overflow-hidden">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className={`w-full object-contain transition-opacity duration-700 ${project.category === "sewing" ? "h-full" : "h-auto"}`}
                      width={project.category === "projects" && project.id !== "non-textile-project" ? (project.id === "safar" ? 2000 : project.id === "animal-print-pdf" ? 1415 : 1572) : undefined}
                      height={project.category === "projects" && project.id !== "non-textile-project" ? (project.id === "safar" ? 1125 : 2000) : undefined}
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

              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedProject && (
        <ProjectLightbox
          isOpen={lightboxOpen}
          onClose={closeLightbox}
          images={selectedProject.images}
          projectTitle={selectedProject.title}
        />
      )}
    </Layout>
  );
};

export default Portfolio;
