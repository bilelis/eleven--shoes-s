import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Grid3X3, LayoutGrid, ChevronDown, SlidersHorizontal, X } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import ProductCard from "@/components/product/ProductCard";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { useSearchParams } from "react-router-dom";

const sortOptions = [
  { id: "featured", name: "Featured" },
  { id: "newest", name: "Newest" },
  { id: "price-low", name: "Price: Low to High" },
  { id: "price-high", name: "Price: High to Low" },
];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q");
  const categoryParam = searchParams.get("category");

  const [activeCategory, setActiveCategory] = useState(categoryParam || "all");
  const [sortBy, setSortBy] = useState("featured");
  const [gridSize, setGridSize] = useState<2 | 3>(3);
  const [showFilters, setShowFilters] = useState(false);

  // Get unique categories from data
  const dynamicCategories = useMemo(() => {
    const cats = Array.from(new Set(products.map((p) => p.category)));
    return [{ id: "all", name: "All Collections" }, ...cats.map(c => ({ id: c, name: c.charAt(0).toUpperCase() + c.slice(1) }))];
  }, []);

  useEffect(() => {
    if (categoryParam) {
      setActiveCategory(categoryParam);
    } else {
      setActiveCategory("all");
    }
  }, [categoryParam]);

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    if (catId === "all") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", catId);
    }
    setSearchParams(searchParams);
  };

  const clearAllFilters = () => {
    setActiveCategory("all");
    setSortBy("featured");
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (activeCategory !== "all") {
      filtered = filtered.filter((p) => p.category === activeCategory.toLowerCase());
    }

    if (query) {
      const q = query.toLowerCase();
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "newest":
        filtered = filtered.filter((p) => p.isNew).concat(filtered.filter((p) => !p.isNew));
        break;
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      default:
        filtered.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
    }

    return filtered;
  }, [activeCategory, sortBy, query]);

  return (
    <MainLayout>
      {/* Hero Banner */}
      <section className="pt-24 md:pt-32 pb-12 bg-cream/30 border-b border-border/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <p className="text-primary font-bold tracking-[0.3em] uppercase mb-4 text-xs">Curated Selection</p>
            <h1 className="font-serif text-5xl md:text-7xl font-semibold mb-6">
              The Collection
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl font-serif italic italic leading-relaxed">
              Explore our range of artisanal luxury pieces, designed for those who appreciate the finer details of craftsmanship and style.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters Toolbar */}
      <section className="py-6 border-b border-border sticky top-16 md:top-20 bg-background/90 backdrop-blur-md z-30 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-6">
            {/* Categories */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
              {dynamicCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all whitespace-nowrap ${activeCategory === cat.id
                      ? "bg-primary text-white shadow-medium"
                      : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4 ml-auto">
              <div className="hidden lg:flex items-center gap-1 border border-border rounded-xl p-1 bg-secondary/20">
                <Button
                  variant="ghost"
                  size="icon"
                  className={`h-9 w-9 rounded-lg transition-colors ${gridSize === 2 ? "bg-white shadow-soft text-primary" : "text-muted-foreground"}`}
                  onClick={() => setGridSize(2)}
                >
                  <LayoutGrid className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`h-9 w-9 rounded-lg transition-colors ${gridSize === 3 ? "bg-white shadow-soft text-primary" : "text-muted-foreground"}`}
                  onClick={() => setGridSize(3)}
                >
                  <Grid3X3 className="w-5 h-5" />
                </Button>
              </div>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-border rounded-xl px-4 py-2.5 pr-10 text-xs font-bold tracking-widest uppercase focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-soft cursor-pointer"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>{opt.name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-muted-foreground" />
              </div>
            </div>
          </div>

          {/* Active Filters / Results Info */}
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-border/10">
            <p className="text-sm font-medium text-muted-foreground">
              Showing <span className="text-foreground font-bold">{filteredProducts.length}</span> individual pieces
            </p>
            {(activeCategory !== "all" || query) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="h-8 text-[10px] font-bold uppercase tracking-widest text-primary hover:bg-primary/5 rounded-full"
              >
                Clear all filters <X className="w-3 h-3 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 md:py-24 min-h-[600px]">
        <div className="container mx-auto px-4">
          <AnimatePresence mode="popLayout">
            {filteredProducts.length > 0 ? (
              <motion.div
                layout
                className={`grid gap-x-6 gap-y-12 ${gridSize === 2
                  ? "grid-cols-1 sm:grid-cols-2"
                  : "grid-cols-2 lg:grid-cols-3 xl:grid-cols-3"
                  }`}
              >
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-32 text-center"
              >
                <div className="w-20 h-20 rounded-full bg-secondary/50 flex items-center justify-center mb-6">
                  <X className="w-10 h-10 text-muted-foreground/30" />
                </div>
                <h3 className="font-serif text-2xl mb-2">No matching pieces found</h3>
                <p className="text-muted-foreground max-w-sm mx-auto mb-8">
                  Try adjusting your filters or search query to find what you're looking for.
                </p>
                <Button variant="hero" onClick={clearAllFilters} className="rounded-full px-10">
                  Reset Collections
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </MainLayout>
  );
};

export default Shop;
