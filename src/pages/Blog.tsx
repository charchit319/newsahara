import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { blogPosts } from "@/data/blog";

const Blog = () => (
  <Layout>
    <PageHero
      title="Blog & Resources"
      subtitle="Expert insights, guides, and stories from the Sahara Care community."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
    />

    <section className="py-20 md:py-28">
      <div className="container">
        {/* Featured post */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <Link to={`/blog/${blogPosts[0].slug}`} className="group">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-shadow">
              <div className="aspect-[16/10] lg:aspect-auto overflow-hidden">
                <img
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <Badge variant="secondary" className="font-body text-xs w-fit mb-4">{blogPosts[0].category}</Badge>
                <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4 group-hover:text-primary transition-colors">
                  {blogPosts[0].title}
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">{blogPosts[0].excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground font-body">
                  <span className="flex items-center gap-1.5"><User size={14} /> {blogPosts[0].author}</span>
                  <span className="flex items-center gap-1.5"><Calendar size={14} /> {new Date(blogPosts[0].date).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" })}</span>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Post grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.slice(1).map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link to={`/blog/${post.slug}`} className="group">
                <div className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <Badge variant="secondary" className="font-body text-xs w-fit mb-3">{post.category}</Badge>
                    <h3 className="font-heading text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground font-body">
                      <span>{post.author}</span>
                      <span>{new Date(post.date).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Blog;
