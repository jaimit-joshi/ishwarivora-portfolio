import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import PhilosophySection from "@/components/home/PhilosophySection";
import heroImage from "@/assets/hero-image.jpg";
import geometricGarment1 from "@/assets/geometric-garment-1.jpg";
import animalPrints1 from "@/assets/animal-prints-1.jpg";

const featuredProjects = [
  {
    id: "geometric-garment",
    title: "The Geometric Garment",
    category: "Collections",
    image: geometricGarment1,
    slug: "geometric-garment",
  },
  {
    id: "digital-textile-animal-prints",
    title: "Digital Textile Design-Animal Prints",
    category: "Technical",
    image: animalPrints1,
    slug: "digital-textile-animal-prints",
  },
];

const Index = () => {
  return (
    <Layout>
      <HeroSection heroImage={heroImage} />
      <FeaturedProjects projects={featuredProjects} />
      <PhilosophySection />
    </Layout>
  );
};

export default Index;
