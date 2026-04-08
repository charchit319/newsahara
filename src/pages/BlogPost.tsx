import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { blogPosts } from "@/data/blog";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) return <Navigate to="/blog" replace />;

  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <Layout>
      <PageHero
        title={post.title}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />

      <section className="py-20 md:py-28">
        <div className="container max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <Badge variant="secondary" className="font-body">{post.category}</Badge>
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground font-body">
                <User size={14} /> {post.author}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground font-body">
                <Calendar size={14} /> {new Date(post.date).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" })}
              </span>
            </div>

            <img
              src={post.image}
              alt={post.title}
              className="w-full rounded-2xl mb-10 aspect-[2/1] object-cover"
            />

            <div className="prose prose-lg max-w-none">
              {post.content.split("\n\n").map((para, i) => (
                <p key={i} className="font-body text-muted-foreground leading-relaxed mb-6">
                  {para}
                </p>
              ))}
            </div>

            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-primary hover:text-accent font-body font-semibold mt-10 transition-colors"
            >
              <ArrowLeft size={16} /> Back to All Articles
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Related */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-muted">
          <div className="container">
            <h2 className="font-heading text-2xl text-foreground mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rp) => (
                <Link key={rp.slug} to={`/blog/${rp.slug}`} className="group">
                  <div className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-[16/9] overflow-hidden">
                      <img src={rp.image} alt={rp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-heading text-base text-foreground group-hover:text-primary transition-colors">{rp.title}</h3>
                      <p className="font-body text-xs text-muted-foreground mt-2">{new Date(rp.date).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default BlogPost;
