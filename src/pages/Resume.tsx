import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import Layout from "@/components/layout/Layout";

const Resume = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-background">
        <div className="container-fashion">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div
              className={`transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-4">
                Curriculum Vitae
              </p>
              <h1 className="display-heading-lg">Resume</h1>
            </div>
            <button
              className={`btn-editorial flex items-center gap-3 transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <Download size={16} />
              Download PDF
            </button>
          </div>
        </div>
      </section>

      {/* Resume Content */}
      <section className="pb-20 md:pb-32 bg-background">
        <div className="container-fashion">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div
              className={`pb-12 border-b border-border transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="font-display text-4xl md:text-5xl tracking-wide mb-4">
                Alexandra Chen
              </h2>
              <p className="body-text text-muted-foreground mb-6">
                Fashion Design Student | Conceptual Designer | Sustainable Fashion Advocate
              </p>
              <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                <span>New York, NY</span>
                <span>•</span>
                <span>alexandra@atelier.com</span>
                <span>•</span>
                <span>+1 (555) 123-4567</span>
              </div>
            </div>

            {/* Education */}
            <div
              className={`py-12 border-b border-border transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h3 className="text-xs tracking-[0.2em] uppercase text-primary font-body font-medium mb-8">
                Education
              </h3>
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4">
                  <p className="text-sm text-muted-foreground">2022 — 2026</p>
                  <div>
                    <h4 className="font-display text-xl mb-1">
                      Bachelor of Fine Arts, Fashion Design
                    </h4>
                    <p className="text-muted-foreground mb-2">
                      Parsons School of Design, The New School
                    </p>
                    <p className="body-text-sm text-muted-foreground">
                      Dean's List, GPA 3.8 | Focus: Sustainable Fashion & Conceptual Design
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4">
                  <p className="text-sm text-muted-foreground">Summer 2023</p>
                  <div>
                    <h4 className="font-display text-xl mb-1">
                      Couture Techniques Intensive
                    </h4>
                    <p className="text-muted-foreground">
                      Central Saint Martins, University of the Arts London
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Experience */}
            <div
              className={`py-12 border-b border-border transition-all duration-700 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h3 className="text-xs tracking-[0.2em] uppercase text-primary font-body font-medium mb-8">
                Experience
              </h3>
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4">
                  <p className="text-sm text-muted-foreground">Jun — Aug 2024</p>
                  <div>
                    <h4 className="font-display text-xl mb-1">Design Intern</h4>
                    <p className="text-muted-foreground mb-3">
                      Studio Nicholson, London
                    </p>
                    <ul className="space-y-2 body-text-sm text-muted-foreground">
                      <li>• Assisted with pattern development for AW25 collection</li>
                      <li>• Conducted fabric research and material sourcing</li>
                      <li>• Supported sample development and fittings</li>
                    </ul>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4">
                  <p className="text-sm text-muted-foreground">Sep — Dec 2023</p>
                  <div>
                    <h4 className="font-display text-xl mb-1">
                      Costume Design Assistant
                    </h4>
                    <p className="text-muted-foreground mb-3">
                      New York City Ballet
                    </p>
                    <ul className="space-y-2 body-text-sm text-muted-foreground">
                      <li>• Assisted costume designer with production of The Nutcracker</li>
                      <li>• Managed costume inventory and fittings</li>
                      <li>• Performed alterations and repairs</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div
              className={`py-12 border-b border-border transition-all duration-700 delay-400 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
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
                    <li>Sustainable Design Practices</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-display text-lg mb-4">Software</h4>
                  <ul className="space-y-2 body-text-sm text-muted-foreground">
                    <li>Adobe Creative Suite</li>
                    <li>CLO 3D</li>
                    <li>Lectra Modaris</li>
                    <li>Procreate</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Awards */}
            <div
              className={`py-12 transition-all duration-700 delay-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h3 className="text-xs tracking-[0.2em] uppercase text-primary font-body font-medium mb-8">
                Awards & Recognition
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4">
                  <p className="text-sm text-muted-foreground">2024</p>
                  <p className="font-display text-lg">
                    CFDA Scholarship Recipient
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4">
                  <p className="text-sm text-muted-foreground">2023</p>
                  <p className="font-display text-lg">
                    Parsons Annual Fashion Benefit — Emerging Designer Award
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Resume;
