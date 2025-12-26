import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import ProductCardEnhanced from "@/components/ProductCardEnhanced";
import { useCart } from "@/context/CartContext";
import { getNewArrivals, getBestsellers } from "@/data/products";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const Index = () => {
  const { totalItems } = useCart();
  const newArrivals = getNewArrivals();
  const bestsellers = getBestsellers();

  return (
    <div className="min-h-screen bg-background">
      <Navbar cartCount={totalItems} />
      
      <main>
        <HeroSection />
        
        {/* New Arrivals */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-primary font-medium tracking-wider uppercase mb-2">Just Dropped</p>
                <h2 className="font-serif text-3xl md:text-4xl font-semibold">New Arrivals</h2>
              </div>
              <Button variant="ghost" asChild>
                <Link to="/shop">View All →</Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {newArrivals.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <ProductCardEnhanced product={product} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Bestsellers */}
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-primary font-medium tracking-wider uppercase mb-2">Most Loved</p>
                <h2 className="font-serif text-3xl md:text-4xl font-semibold">Bestsellers</h2>
              </div>
              <Button variant="ghost" asChild>
                <Link to="/shop">Shop All →</Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {bestsellers.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <ProductCardEnhanced product={product} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
      <MobileBottomNav />
    </div>
  );
};

export default Index;
