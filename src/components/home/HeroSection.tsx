import { Button } from "@/components/ui/button";
import ProductViewer3D from "@/components/product/ProductViewer3D";
import { products } from "@/data/products";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const featuredProduct = products.find(p => p.id === "shoe-1") || products[0];

  return (
    <section className="min-h-screen pt-20 md:pt-0 flex items-center">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left - Text Content */}
          <div className="order-2 md:order-1 text-center md:text-left">
            <p
              className="text-sm font-medium tracking-[0.3em] uppercase text-primary mb-4 animate-fade-up"
              style={{ animationDelay: "0.1s" }}
            >
              New Collection 2024
            </p>

            <h1
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] mb-6 animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              Shoes that
              <br />
              <span className="italic text-primary">speak style</span>
            </h1>

            <p
              className="text-muted-foreground text-base md:text-lg max-w-md mx-auto md:mx-0 mb-8 leading-relaxed animate-fade-up"
              style={{ animationDelay: "0.3s" }}
            >
              Discover our curated collection of premium handbags and sneakers,
              crafted for those who appreciate timeless elegance.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-fade-up"
              style={{ animationDelay: "0.4s" }}
            >
              <Button variant="hero" size="xl" asChild>
                <Link to="/shop">Shop Collection</Link>
              </Button>
              <Button variant="hero-outline" size="xl" asChild>
                <Link to="/about">Our Story</Link>
              </Button>
            </div>

            {/* Stats */}
            <div
              className="flex items-center justify-center md:justify-start gap-8 mt-12 pt-8 border-t border-border animate-fade-up"
              style={{ animationDelay: "0.5s" }}
            >
              <div>
                <p className="font-serif text-2xl md:text-3xl font-semibold text-foreground">50+</p>
                <p className="text-sm text-muted-foreground">Products</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="font-serif text-2xl md:text-3xl font-semibold text-foreground">1K+</p>
                <p className="text-sm text-muted-foreground">Happy Clients</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="font-serif text-2xl md:text-3xl font-semibold text-foreground">5★</p>
                <p className="text-sm text-muted-foreground">Rating</p>
              </div>
            </div>
          </div>

          {/* Right - 3D Viewer */}
          <div
            className="order-1 md:order-2 relative animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="relative bg-secondary/30 rounded-3xl overflow-hidden">
              <ProductViewer3D
                productImage={featuredProduct.image}
                productName={featuredProduct.name}
              />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 md:bottom-8 md:-left-8 glass px-4 py-2 rounded-full shadow-medium animate-float">
              <span className="text-sm font-medium">✨ Premium Quality</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
