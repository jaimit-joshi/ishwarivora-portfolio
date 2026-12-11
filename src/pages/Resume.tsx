import Layout from "@/components/layout/Layout";
import resumeAsset from "@/assets/updated-resume.pdf.asset.json";

const Resume = () => (
  <Layout>
    <section className="pt-12 pb-10 md:pt-14 md:pb-12 bg-background">
      <div className="container-fashion">
        <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-4">
          Curriculum Vitae
        </p>
        <h1 className="display-heading-lg">Resume</h1>
      </div>
    </section>
    <section className="pb-20 md:pb-32 bg-background">
      <div className="container-fashion">
        <iframe
          src={`${resumeAsset.url}#toolbar=0&navpanes=0&view=FitH`}
          title="Ishwari Vora Resume"
          className="w-full max-w-5xl mx-auto h-[80vh] min-h-[600px] border border-border bg-card"
        />
      </div>
    </section>
  </Layout>
);

export default Resume;
