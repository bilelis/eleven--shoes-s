import ProductCard from "./ProductCard";
import handbagBurgundy from "@/assets/handbag-burgundy.jpg";
import handbagCream from "@/assets/handbag-cream.jpg";
import sneakerCream from "@/assets/sneaker-cream.jpg";
import sneakerBlack from "@/assets/sneaker-black.jpg";

const products = [
  {
    id: "1",
    name: "Bordeaux Signature Bag",
    price: 289,
    category: "Handbags",
    image: handbagBurgundy,
    isNew: true,
  },
  {
    id: "2",
    name: "Crème Élégance Bag",
    price: 269,
    category: "Handbags",
    image: handbagCream,
    isNew: true,
  },
  {
    id: "3",
    name: "Urban Runner Cream",
    price: 189,
    category: "Sneakers",
    image: sneakerCream,
    isNew: false,
  },
  {
    id: "4",
    name: "Classic Noir Sneaker",
    price: 179,
    category: "Sneakers",
    image: sneakerBlack,
    isNew: false,
  },
];

const ProductGrid = () => {
  return (
    <section id="new-arrivals" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-primary mb-3">
            Curated Selection
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-medium">
            Featured Products
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-2 mb-12">
          {["All", "Handbags", "Sneakers"].map((tab, index) => (
            <button
              key={tab}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                index === 0
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-up"
              style={{ animationDelay: `${0.1 * index}s` }}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12 md:mt-16">
          <button className="group inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-300">
            View All Products
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
