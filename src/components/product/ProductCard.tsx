import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, Heart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Product } from "@/data/products";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [isHovered, setIsHovered] = useState(false);

  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const defaultSize = product.sizes?.[0];
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      size: defaultSize,
    });
    toast.success(`${product.name} added to bag`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <Link to={`/product/${product.id}`}>
      <motion.div
        className="group relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
      >
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-secondary/50 mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.isNew && (
              <span className="bg-primary text-primary-foreground text-xs font-medium tracking-wide uppercase px-3 py-1.5 rounded-full">
                New
              </span>
            )}
            {product.isBestseller && (
              <span className="bg-gold text-foreground text-xs font-medium tracking-wide uppercase px-3 py-1.5 rounded-full">
                Bestseller
              </span>
            )}
            {product.originalPrice && (
              <span className="bg-destructive text-destructive-foreground text-xs font-medium tracking-wide uppercase px-3 py-1.5 rounded-full">
                Sale
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <motion.button
            className="absolute top-4 right-4 p-2.5 rounded-full bg-background/80 backdrop-blur-sm shadow-soft"
            onClick={handleWishlist}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${isWishlisted ? "fill-primary text-primary" : "text-foreground"}`}
            />
          </motion.button>

          {/* Quick Actions */}
          <motion.div
            className="absolute bottom-4 left-4 right-4 flex gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
            transition={{ duration: 0.2 }}
          >
            <Button
              variant="glass"
              className="flex-1 backdrop-blur-md bg-background/90 text-foreground hover:bg-background h-10"
              onClick={handleAddToCart}
            >
              <Plus className="w-4 h-4 mr-1" />
              Add to Bag
            </Button>
            <Button
              variant="glass"
              size="icon"
              className="backdrop-blur-md bg-background/90 text-foreground hover:bg-background h-10 w-10"
              asChild
            >
              <Link to={`/product/${product.id}`} onClick={(e) => e.stopPropagation()}>
                <Eye className="w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>

        {/* Product Info */}
        <div className="space-y-1 px-1">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">{product.subcategory}</p>
          <h3 className="font-serif text-lg font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            <p className="text-base font-semibold text-foreground">
              {product.price.toLocaleString()} TND
            </p>
            {product.originalPrice && (
              <p className="text-xs text-muted-foreground line-through opacity-70">
                {product.originalPrice.toLocaleString()} TND
              </p>
            )}
          </div>

          {/* Color swatches */}
          {product.colors && product.colors.length > 1 && (
            <div className="flex items-center gap-1.5 pt-2">
              {product.colors.map((color) => (
                <div
                  key={color.name}
                  className="w-3.5 h-3.5 rounded-full border border-border/50"
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </Link>
  );
};

export default ProductCard;
