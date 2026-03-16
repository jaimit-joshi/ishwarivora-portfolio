import { useState, useRef, useEffect } from "react";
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

// Bandhani Lehenga collection images
import bandhaniLehenga1 from "@/assets/bandhani-lehenga-1.jpg";
import bandhaniLehenga2 from "@/assets/bandhani-lehenga-2.jpg";

// Block Print Dress collection images
import blockPrintDress1 from "@/assets/block-print-dress-1.jpg";
import blockPrintDress2 from "@/assets/block-print-dress-2.jpg";
import blockPrintDress3 from "@/assets/block-print-dress-3.jpg";
import blockPrintDress4 from "@/assets/block-print-dress-4.jpg";

// Denim Project (Technical) collection images
import denimProject1 from "@/assets/denim-project-1.jpg";
import denimProject2 from "@/assets/denim-project-2.jpg";
import denimProject3 from "@/assets/denim-project-3.jpg";
import denimProject4 from "@/assets/denim-project-4.jpg";
import denimProject5 from "@/assets/denim-project-5.jpg";
import denimProject6 from "@/assets/denim-project-6.jpg";
import denimProject7 from "@/assets/denim-project-7.jpg";
import denimProject8 from "@/assets/denim-project-8.jpg";
import denimProject9 from "@/assets/denim-project-9.jpg";
import denimProject10 from "@/assets/denim-project-10.jpg";
import denimProject11 from "@/assets/denim-project-11.jpg";

// Trucker Jacket Tech Pack images
import truckerJacket1 from "@/assets/trucker-jacket-1.jpg";
import truckerJacket2 from "@/assets/trucker-jacket-2.jpg";
import truckerJacket3 from "@/assets/trucker-jacket-3.jpg";
import truckerJacket4 from "@/assets/trucker-jacket-4.jpg";
import truckerJacket5 from "@/assets/trucker-jacket-5.jpg";
import truckerJacket6 from "@/assets/trucker-jacket-6.jpg";
import truckerJacket7 from "@/assets/trucker-jacket-7.jpg";
import truckerJacket8 from "@/assets/trucker-jacket-8.jpg";
import truckerJacket9 from "@/assets/trucker-jacket-9.jpg";
import truckerJacket10 from "@/assets/trucker-jacket-10.jpg";

// The Lace Jeans Tech Pack images
import laceJeansNew1 from "@/assets/lace-jeans-new-1.jpg";
import laceJeansNew2 from "@/assets/lace-jeans-new-2.jpg";
import laceJeansNew3 from "@/assets/lace-jeans-new-3.jpg";
import laceJeansNew4 from "@/assets/lace-jeans-new-4.jpg";
import laceJeansNew5 from "@/assets/lace-jeans-new-5.jpg";
import laceJeansNew6 from "@/assets/lace-jeans-new-6.jpg";
import laceJeansNew7 from "@/assets/lace-jeans-new-7.jpg";
import laceJeansNew8 from "@/assets/lace-jeans-new-8.jpg";
import laceJeansNew9 from "@/assets/lace-jeans-new-9.jpg";
import laceJeansNew10 from "@/assets/lace-jeans-new-10.jpg";
import laceJeansNew11 from "@/assets/lace-jeans-new-11.jpg";

// Womenswear RTW Illustrations images
import womenswearRtw1 from "@/assets/womenswear-rtw-1.jpg";
import womenswearRtw2 from "@/assets/womenswear-rtw-2.jpg";
import womenswearRtw3 from "@/assets/womenswear-rtw-3.jpg";

// Digital Textile Design-Animal Prints images
import animalPrints1 from "@/assets/animal-prints-1.jpg";
import animalPrints2 from "@/assets/animal-prints-2.jpg";
import animalPrints3 from "@/assets/animal-prints-3.jpg";
import animalPrints4 from "@/assets/animal-prints-4.jpg";
import animalPrints5 from "@/assets/animal-prints-5.jpg";
import animalPrints6 from "@/assets/animal-prints-6.jpg";
import animalPrints7 from "@/assets/animal-prints-7.jpg";
import animalPrints8 from "@/assets/animal-prints-8.jpg";
import animalPrints9 from "@/assets/animal-prints-9.jpg";
import animalPrints10 from "@/assets/animal-prints-10.jpg";

// Digital Textile Design-Jaipur images
import jaipurTextile1 from "@/assets/jaipur-textile-1.jpg";
import jaipurTextile2 from "@/assets/jaipur-textile-2.jpg";
import jaipurTextile3 from "@/assets/jaipur-textile-3.jpg";
import jaipurTextile4 from "@/assets/jaipur-textile-4.jpg";
import jaipurTextile5 from "@/assets/jaipur-textile-5.jpg";

// Digital Textile Design-Noor-E-Ajrakh images
import noorEAjrakh1 from "@/assets/noor-e-ajrakh-1.jpg";
import noorEAjrakh2 from "@/assets/noor-e-ajrakh-2.jpg";
import noorEAjrakh3 from "@/assets/noor-e-ajrakh-3.jpg";
import noorEAjrakh4 from "@/assets/noor-e-ajrakh-4.jpg";
import noorEAjrakh5 from "@/assets/noor-e-ajrakh-5.jpg";
import noorEAjrakh6 from "@/assets/noor-e-ajrakh-6.jpg";
import noorEAjrakh7 from "@/assets/noor-e-ajrakh-7.jpg";

// Digital Textile Design-Swimwear images
import swimwear1 from "@/assets/swimwear-1.jpg";
import swimwear2 from "@/assets/swimwear-2.jpg";
import swimwear3 from "@/assets/swimwear-3.jpg";
import swimwear4 from "@/assets/swimwear-4.jpg";
import swimwear5 from "@/assets/swimwear-5.jpg";
import swimwear6 from "@/assets/swimwear-6.jpg";
import swimwear7 from "@/assets/swimwear-7.jpg";
import swimwear8 from "@/assets/swimwear-8.jpg";
import swimwear9 from "@/assets/swimwear-9.jpg";
import swimwear10 from "@/assets/swimwear-10.jpg";
import noorEAjrakh8 from "@/assets/noor-e-ajrakh-8.jpg";

// Menswear Jacket Illustration images
import menswearJacket1 from "@/assets/menswear-jacket-1.jpg";
import menswearJacket2 from "@/assets/menswear-jacket-2.jpg";
import menswearJacket3 from "@/assets/menswear-jacket-3.jpg";
import menswearJacket4 from "@/assets/menswear-jacket-4.jpg";

// Womenswear Streetwear Illustrations images
import streetwearIllus1 from "@/assets/streetwear-illus-1.jpg";
import streetwearIllus2 from "@/assets/streetwear-illus-2.jpg";

// The Brawny Denim concept images
import brawnyDenim1 from "@/assets/brawny-denim-1.jpg";
import brawnyDenim2 from "@/assets/brawny-denim-2.jpg";
import brawnyDenim3 from "@/assets/brawny-denim-3.jpg";
import brawnyDenim4 from "@/assets/brawny-denim-4.jpg";

// The Fond Princess concept images
import fondPrincess1 from "@/assets/fond-princess-1.jpg";
import fondPrincess2 from "@/assets/fond-princess-2.jpg";
import fondPrincess3 from "@/assets/fond-princess-3.jpg";

// The Vibe Wild concept images
import vibeWild1 from "@/assets/vibe-wild-1.jpg";
import vibeWild2 from "@/assets/vibe-wild-2.jpg";
import vibeWild3 from "@/assets/vibe-wild-3.jpg";

// Footwear Design - Floral Sandal
import floralSandal1 from "@/assets/floral-sandal-1.jpg";
import floralSandal2 from "@/assets/floral-sandal-2.jpg";
import floralSandal3 from "@/assets/floral-sandal-3.jpg";
import floralSandal4 from "@/assets/floral-sandal-4.jpg";
import floralSandal5 from "@/assets/floral-sandal-5.jpg";
import floralSandal6 from "@/assets/floral-sandal-6.jpg";
import floralSandal7 from "@/assets/floral-sandal-7.jpg";
import floralSandal8 from "@/assets/floral-sandal-8.jpg";

// Footwear Design - Bow Sandal
import bowSandal1 from "@/assets/bow-sandal-1.jpg";
import bowSandal2 from "@/assets/bow-sandal-2.jpg";
import bowSandal3 from "@/assets/bow-sandal-3.jpg";
import bowSandal4 from "@/assets/bow-sandal-4.jpg";
import bowSandal5 from "@/assets/bow-sandal-5.jpg";
import bowSandal6 from "@/assets/bow-sandal-6.jpg";
import bowSandal7 from "@/assets/bow-sandal-7.jpg";

// Footwear Design - Butterfly Strap Sandal
import butterflySandal1 from "@/assets/butterfly-sandal-1.jpg";
import butterflySandal2 from "@/assets/butterfly-sandal-2.jpg";
import butterflySandal3 from "@/assets/butterfly-sandal-3.jpg";
import butterflySandal4 from "@/assets/butterfly-sandal-4.jpg";
import butterflySandal5 from "@/assets/butterfly-sandal-5.jpg";
import butterflySandal6 from "@/assets/butterfly-sandal-6.jpg";
import butterflySandal7 from "@/assets/butterfly-sandal-7.jpg";
import butterflySandal8 from "@/assets/butterfly-sandal-8.jpg";

// Footwear Design - Ruffle Sandal
import ruffleSandal1 from "@/assets/ruffle-sandal-1.jpg";
import ruffleSandal2 from "@/assets/ruffle-sandal-2.jpg";
import ruffleSandal3 from "@/assets/ruffle-sandal-3.jpg";
import ruffleSandal4 from "@/assets/ruffle-sandal-4.jpg";
import ruffleSandal5 from "@/assets/ruffle-sandal-5.jpg";
import ruffleSandal6 from "@/assets/ruffle-sandal-6.jpg";
import ruffleSandal7 from "@/assets/ruffle-sandal-7.jpg";
import ruffleSandal8 from "@/assets/ruffle-sandal-8.jpg";

const categories = [
  { id: "all", name: "All Work" },
  { id: "collections", name: "Collections" },
  { id: "technical", name: "Technical" },
  { id: "footwear", name: "Footwear Design" },
  { id: "concepts", name: "Concepts" },
  { id: "illustrations", name: "Illustrations" },
];

// Projects grouped by collection - each project contains multiple related images
const projects = [
  {
    id: "contemporary-top",
    title: "The Contemporary Top",
    category: "collections",
    coverImage: contemporaryTop3,
    images: [contemporaryTop3, contemporaryTop1, contemporaryTop2],
    year: "2023",
  },
  {
    id: "flared-skirt",
    title: "The Flared Skirt",
    category: "collections",
    coverImage: flaredSkirt1,
    images: [flaredSkirt1, flaredSkirt2, flaredSkirt3, flaredSkirt4, flaredSkirt5, flaredSkirt6],
    year: "2023",
  },
  {
    id: "geometric-garment",
    title: "The Geometric Garment",
    category: "collections",
    coverImage: geometricGarment1,
    images: [geometricGarment1, geometricGarment2],
    year: "2024",
  },
  {
    id: "non-textile-project",
    title: "The Non-Textile Project",
    category: "collections",
    coverImage: nonTextile1,
    images: [nonTextile1, nonTextile2, nonTextile3],
    year: "2025",
  },
  {
    id: "bandhani-lehenga",
    title: "The Bandhani Lehenga",
    category: "collections",
    coverImage: bandhaniLehenga1,
    images: [bandhaniLehenga1, bandhaniLehenga2],
    year: "2025",
  },
  {
    id: "block-print-dress",
    title: "The Block Print Dress",
    category: "collections",
    coverImage: blockPrintDress1,
    images: [blockPrintDress1, blockPrintDress2, blockPrintDress3, blockPrintDress4],
    year: "2023",
  },
  {
    id: "levis-brand-analysis",
    title: "Levi's Project - Illustrations and Flats",
    category: "technical",
    coverImage: denimProject1,
    images: [
      denimProject1,
      denimProject2,
      denimProject3,
      denimProject4,
      denimProject5,
      denimProject6,
      denimProject7,
      denimProject8,
      denimProject9,
      denimProject10,
      denimProject11,
    ],
    year: "2025",
  },
  {
    id: "levis-illustrations-flats",
    title: "Levi's Project - The Trucker Jacket Tech Pack",
    category: "technical",
    coverImage: truckerJacket1,
    images: [
      truckerJacket1,
      truckerJacket2,
      truckerJacket3,
      truckerJacket4,
      truckerJacket5,
      truckerJacket6,
      truckerJacket7,
      truckerJacket8,
      truckerJacket9,
      truckerJacket10,
    ],
    year: "2025",
  },
  {
    id: "levis-lace-jeans-tech-pack",
    title: "Levi's Project - The Lace Jeans Tech Pack",
    category: "technical",
    coverImage: laceJeansNew1,
    images: [
      laceJeansNew1,
      laceJeansNew2,
      laceJeansNew3,
      laceJeansNew4,
      laceJeansNew5,
      laceJeansNew6,
      laceJeansNew7,
      laceJeansNew8,
      laceJeansNew9,
      laceJeansNew10,
      laceJeansNew11,
    ],
    year: "2025",
  },
  {
    id: "digital-textile-animal-prints",
    title: "Digital Textile Design-Animal Prints",
    category: "technical",
    coverImage: animalPrints1,
    images: [
      animalPrints1,
      animalPrints2,
      animalPrints3,
      animalPrints4,
      animalPrints5,
      animalPrints6,
      animalPrints7,
      animalPrints8,
      animalPrints9,
      animalPrints10,
    ],
    year: "2024",
  },
  {
    id: "digital-textile-jaipur",
    title: "Digital Textile Design-Jaipur",
    category: "technical",
    coverImage: jaipurTextile1,
    images: [
      jaipurTextile1,
      jaipurTextile2,
      jaipurTextile3,
      jaipurTextile4,
      jaipurTextile5,
    ],
    year: "2024",
  },
  {
    id: "digital-textile-noor-e-ajrakh",
    title: "Digital Textile Design-Noor-E-Ajrakh",
    category: "technical",
    coverImage: noorEAjrakh1,
    images: [
      noorEAjrakh1,
      noorEAjrakh2,
      noorEAjrakh3,
      noorEAjrakh4,
      noorEAjrakh5,
      noorEAjrakh6,
      noorEAjrakh7,
    ],
    year: "2024",
  },
  {
    id: "digital-textile-swimwear",
    title: "Digital Textile Design-Swimwear",
    category: "technical",
    coverImage: swimwear1,
    images: [
      swimwear1,
      swimwear2,
      swimwear3,
      swimwear4,
      swimwear5,
      swimwear6,
      swimwear7,
      swimwear8,
      swimwear9,
      swimwear10,
    ],
    year: "2024",
  },
  {
    id: "menswear-jacket-illustration",
    title: "Menswear Jacket Illustration",
    category: "illustrations",
    coverImage: menswearJacket1,
    images: [
      menswearJacket1,
      menswearJacket2,
      menswearJacket3,
      menswearJacket4,
    ],
    year: "2024",
  },
  {
    id: "womenswear-rtw-illustrations",
    title: "Womenswear RTW Illustrations",
    category: "illustrations",
    coverImage: womenswearRtw1,
    images: [womenswearRtw1, womenswearRtw2, womenswearRtw3],
    year: "2025",
  },
  {
    id: "womenswear-streetwear-illustrations",
    title: "Womenswear Streetwear Illustrations",
    category: "illustrations",
    coverImage: streetwearIllus1,
    images: [streetwearIllus1, streetwearIllus2],
    year: "2023",
  },
  {
    id: "brawny-denim",
    title: "The Brawny Denim",
    category: "concepts",
    coverImage: brawnyDenim1,
    images: [brawnyDenim1, brawnyDenim2, brawnyDenim3, brawnyDenim4],
    year: "2023",
  },
  {
    id: "fond-princess",
    title: "The Fond Princess (Plus Size Collection)",
    category: "concepts",
    coverImage: fondPrincess1,
    images: [fondPrincess1, fondPrincess2, fondPrincess3],
    year: "2023",
  },
  {
    id: "vibe-wild",
    title: "The Vibe Wild",
    category: "concepts",
    coverImage: vibeWild1,
    images: [vibeWild1, vibeWild2, vibeWild3],
    year: "2023",
  },
  {
    id: "floral-sandal",
    title: "The Floral Sandal",
    category: "footwear",
    coverImage: floralSandal1,
    images: [floralSandal1, floralSandal2, floralSandal3, floralSandal4, floralSandal5, floralSandal6, floralSandal7, floralSandal8],
    year: "2026",
  },
  {
    id: "bow-sandal",
    title: "The Bow Sandal",
    category: "footwear",
    coverImage: bowSandal1,
    images: [bowSandal1, bowSandal2, bowSandal3, bowSandal4, bowSandal5, bowSandal6, bowSandal7],
    year: "2026",
  },
  {
    id: "butterfly-strap-sandal",
    title: "The Butterfly Strap Sandal",
    category: "footwear",
    coverImage: butterflySandal1,
    images: [butterflySandal1, butterflySandal2, butterflySandal3, butterflySandal4, butterflySandal5, butterflySandal6, butterflySandal7, butterflySandal8],
    year: "2026",
  },
  {
    id: "ruffle-sandal",
    title: "The Ruffle Sandal",
    category: "footwear",
    coverImage: ruffleSandal1,
    images: [ruffleSandal1, ruffleSandal2, ruffleSandal3, ruffleSandal4, ruffleSandal5, ruffleSandal6, ruffleSandal7, ruffleSandal8],
    year: "2026",
  },
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [isVisible, setIsVisible] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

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
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-background">
        <div className="container-fashion">
          <div
            ref={headerRef}
            className={`max-w-3xl transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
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
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`text-xs tracking-[0.15em] uppercase font-body transition-all duration-300 pb-1 border-b ${
                  activeCategory === category.id
                    ? "text-foreground border-primary"
                    : "text-muted-foreground border-transparent hover:text-foreground"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-spacing bg-background">
        <div className="container-fashion">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className={`group cursor-pointer transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onClick={() => openLightbox(project)}
              >
                {/* Project Card */}
                <div className="relative overflow-hidden bg-muted/5">
                  <div className="overflow-hidden">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-105"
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
                <div className="mt-6 space-y-2">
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
              </div>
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
