import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import PhilosophySection from "@/components/home/PhilosophySection";
import heroImage from "@/assets/hero-image.jpg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";

const featuredProjects = [
  {
    id: "1",
    title: "Metamorphosis Collection",
    category: "Ready-to-Wear",
    image: project1,
    slug: "metamorphosis-collection",
  },
  {
    id: "2",
    title: "Sculptural Draping Study",
    category: "Technical Work",
    image: project2,
    slug: "sculptural-draping",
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
