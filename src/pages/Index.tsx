import MainLayout from "@/components/layout/MainLayout";
import HeroSection from "@/components/home/HeroSection";
import ProductCard from "@/components/product/ProductCard";
import { products } from "@/data/products";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const Index = () => {
  // Group products by category
  const categories = Array.from(new Set(products.map((p) => p.category)));

  return (
    <MainLayout>
      <HeroSection />

      {categories.map((category, catIdx) => {
        const categoryProducts = products.filter((p) => p.category === category).slice(0, 4);

        return (
          <section
            key={category}
            className={`py-16 md:py-24 ${catIdx % 2 !== 0 ? "bg-secondary/30" : ""}`}
          >
            <div className="container mx-auto px-4">
              <div className="flex items-end justify-between mb-10">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <p className="text-primary font-bold tracking-[0.2em] uppercase mb-2 text-xs">Explore Our</p>
                  <h2 className="font-serif text-3xl md:text-5xl font-semibold capitalize">{category}</h2>
                </motion.div>
                <Button variant="ghost" className="hover:bg-primary/5 group" asChild>
                  <Link to={`/shop?category=${category}`} className="flex items-center gap-2">
                    View Entire Collection
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                {categoryProducts.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Brand Values / Experience Section */}
      <section className="py-24 bg-burgundy text-cream overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gold font-bold tracking-[0.3em] uppercase mb-6 text-sm"
            >
              The Eleven Experience
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-4xl md:text-6xl font-medium mb-10 leading-tight"
            >
              Crafting Timeless Elegance for the Modern Individual
            </motion.h2>
            <div className="grid md:grid-cols-3 gap-12 text-left">
              <div className="space-y-4">
                <h3 className="font-serif text-xl border-b border-cream/20 pb-4">French Heritage</h3>
                <p className="text-cream/70 text-sm leading-relaxed">Inspired by the effortless chic of Parisian streets, brought to life with precision.</p>
              </div>
              <div className="space-y-4">
                <h3 className="font-serif text-xl border-b border-cream/20 pb-4">Artisanal Quality</h3>
                <p className="text-cream/70 text-sm leading-relaxed">Each piece is a testament to superior craftsmanship and premium material selection.</p>
              </div>
              <div className="space-y-4">
                <h3 className="font-serif text-xl border-b border-cream/20 pb-4">Global Vision</h3>
                <p className="text-cream/70 text-sm leading-relaxed">A modern approach to fashion that transcends borders and speaks to every style.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Index;
