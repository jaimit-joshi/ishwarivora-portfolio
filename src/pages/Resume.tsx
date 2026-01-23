import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import Layout from "@/components/layout/Layout";
const Resume = () => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(true);
  }, []);
  return <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-background">
        <div className="container-fashion">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-4">
                Curriculum Vitae
              </p>
              <h1 className="display-heading-lg">Resume</h1>
            </div>
            <a 
              href="/Ishwari-Vora-Resume.pdf" 
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-editorial flex items-center gap-3 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <Download size={16} />
              View & Download PDF
            </a>
          </div>
        </div>
      </section>

      {/* Resume Content */}
      <section className="pb-20 md:pb-32 bg-background">
        <div className="container-fashion">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className={`pb-12 border-b border-border transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <h2 className="font-display text-4xl md:text-5xl tracking-wide mb-4">Ishwari Vora</h2>
              <p className="body-text text-muted-foreground mb-6">Fashion Design Student </p>
              <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                <span>Boston, MA</span>
                <span>•</span>
                <span>vora.ishwari.11@gmail.com</span>
                <span>•</span>
                <span>+1 (617) 388 1033</span>
              </div>
            </div>

            {/* Education */}
            <div className={`py-12 border-b border-border transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <h3 className="text-xs tracking-[0.2em] uppercase text-primary font-body font-medium mb-8">
                Education
              </h3>
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4">
                  <p className="text-sm text-muted-foreground">2023 — Present</p>
                  <div>
                    <h4 className="font-display text-xl mb-1">
                      Bachelor of Fine Arts, Fashion Design
                    </h4>
                    <p className="text-muted-foreground mb-2">Massachusetts College of Art & Design</p>
                    
                  </div>
                </div>
                
              </div>
            </div>

            {/* Experience */}
            <div className={`py-12 border-b border-border transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <h3 className="text-xs tracking-[0.2em] uppercase text-primary font-body font-medium mb-8">
                Experience
              </h3>
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4">
                  <p className="text-sm text-muted-foreground">September 2025 - December 2025</p>
                  <div>
                    <h4 className="font-display text-xl mb-1">Fashion Design Intern</h4>
                    <p className="text-muted-foreground mb-3">Bondij Inc. DBA Bondij Clothing </p>
                    <ul className="space-y-2 body-text-sm text-muted-foreground">
                      <li>Contribute to the development of reworked vintage and custom collections through fashion illustration, pattern making, garment construction, while supporting creative direction, styling, merchandising, and sustainable retail displays. Enhanced boutique operations by assisting with visual merchandising, customer engagement, inventory management, digital content, marketing campaigns, and event promotions, while gaining professional exposure in entrepreneurship, retail scaling, and industry practices.</li>
                      
                      
                    </ul>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4">
                  <p className="text-sm text-muted-foreground">March 2020 - January 2021</p>
                  <div>
                    <h4 className="font-display text-xl mb-1">Fashion Stylist</h4>
                    <p className="text-muted-foreground mb-3">Sheher ki Ladki (online platform active from 2020 - 2021)</p>
                    <ul className="space-y-2 body-text-sm text-muted-foreground">
                      <li>Directed and styled editorial fashion shoots and thematic visual narratives by overseeing wardrobe, makeup, hair, and location curation. Collaborated with photographers, models, brands, and influencers to achieve cohesive, high-quality outcomes, while managing digital platforms through curated content, trend analysis, and audience engagement.</li>
                      
                      
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className={`py-12 border-b border-border transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <h3 className="text-xs tracking-[0.2em] uppercase text-primary font-body font-medium mb-8">
                Skills
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-display text-lg mb-4">Design & Technical</h4>
                  <ul className="space-y-2 body-text-sm text-muted-foreground">
                    <li>Pattern Making & Draping</li>
                    <li>Garment Construction</li>
                    <li>Textile Development</li>
                    <li>Fashion Illustration</li>
                    <li>Material & Fabric Analysis</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-display text-lg mb-4">Software</h4>
                  <ul className="space-y-2 body-text-sm text-muted-foreground">
                    <li>Adobe Photoshop</li>
                    <li>Adobe Illustrator</li>
                    <li>Adobe InDesign</li>
                    <li>Canva</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Awards */}
            <div className={`py-12 transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <h3 className="text-xs tracking-[0.2em] uppercase text-primary font-body font-medium mb-8">
                Awards & Recognition
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4">
                  <p className="text-sm text-muted-foreground">2023</p>
                  <p className="font-display text-lg">Studio Foundation Award - For academic excellence</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4">
                  
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>;
};
export default Resume;