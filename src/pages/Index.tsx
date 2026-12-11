import { useState } from "react";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import PhilosophySection from "@/components/home/PhilosophySection";
import ProjectLightbox from "@/components/ui/ProjectLightbox";
import heroImage from "@/assets/homepage-cover.png.asset.json";

// Geometric Garment collection images
import geometricGarment1 from "@/assets/geometric-garment-1.jpg";
import geometricGarment2 from "@/assets/geometric-garment-2.jpg";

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

const featuredProjects = [
  {
    id: "geometric-garment",
    title: "The Geometric Garment",
    category: "Collections",
    image: geometricGarment1,
    images: [geometricGarment1, geometricGarment2],
    slug: "geometric-garment",
  },
  {
    id: "digital-textile-animal-prints",
    title: "Digital Textile Design-Animal Prints",
    category: "Technical",
    image: animalPrints1,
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
    slug: "digital-textile-animal-prints",
  },
];

const Index = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<typeof featuredProjects[0] | null>(null);

  const openLightbox = (project: typeof featuredProjects[0]) => {
    setSelectedProject(project);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedProject(null);
  };

  return (
    <Layout>
      <HeroSection heroImage={heroImage.url} />
      <FeaturedProjects projects={featuredProjects} onProjectClick={openLightbox} />
      <PhilosophySection />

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

export default Index;
