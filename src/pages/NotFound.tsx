import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";

const NotFound = () => (
  <Layout>
    <section className="min-h-[70vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-heading text-6xl md:text-8xl text-primary mb-4">404</h1>
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">Page Not Found</h2>
        <p className="font-body text-muted-foreground mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <Button className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-body font-semibold px-8">
            Back to Home
          </Button>
        </Link>
      </div>
    </section>
  </Layout>
);

export default NotFound;
