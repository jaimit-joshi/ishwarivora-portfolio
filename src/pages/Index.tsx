import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import heroImage from "@/assets/homepage-cover.png.asset.json";

const Index = () => {
  return (
    <Layout>
      <HeroSection heroImage={heroImage.url} />
    </Layout>
  );
};

export default Index;
