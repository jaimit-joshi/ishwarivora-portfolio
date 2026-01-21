import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "@/components/layout/Layout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <section className="min-h-screen flex items-center justify-center bg-background pt-20">
        <div className="container-fashion text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-4">
            404 Error
          </p>
          <h1 className="display-heading-lg mb-6">Page Not Found</h1>
          <p className="body-text text-muted-foreground max-w-md mx-auto mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link to="/" className="btn-editorial">
            Return Home
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;