import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Share2, Truck, Shield, RotateCcw, Minus, Plus, Check } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { getProductById, products } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";
import { toast } from "sonner";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const ProductDetail = () => {
  const { id } = useParams();
  const product = getProductById(id || "");
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const isWishlisted = product ? isInWishlist(product.id) : false;

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-3xl mb-4">Product Not Found</h1>
          <Button variant="hero" asChild>
            <Link to="/shop">Back to Shop</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      toast.error("Please select a size");
      return;
    }

    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      size: selectedSize || undefined,
    }, quantity);
    toast.success(`${product.name} added to bag`);
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <MainLayout>
      {/* Breadcrumb */}
      <div className="bg-secondary/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-foreground">Home</Link>
            <span className="text-muted-foreground">/</span>
            <Link to="/shop" className="text-muted-foreground hover:text-foreground">Shop</Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Section */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Product Gallery */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative">
                <motion.div
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="aspect-square rounded-3xl overflow-hidden bg-secondary/30 shadow-medium"
                >
                  <img
                    src={product.images[activeImage]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${activeImage === idx ? "border-primary" : "border-transparent"
                      }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  {product.subcategory}
                </p>
                <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 leading-tight">
                  {product.name}
                </h1>
                <div className="flex items-center gap-3">
                  <span className="font-serif text-2xl md:text-3xl font-semibold text-primary">
                    {product.price.toLocaleString()} TND
                  </span>
                  {product.originalPrice && (
                    <span className="text-lg text-muted-foreground line-through opacity-60">
                      {product.originalPrice.toLocaleString()} TND
                    </span>
                  )}
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed text-lg italic font-serif opacity-80">
                "{product.description}"
              </p>

              {/* Colors */}
              {product.colors && product.colors.length > 0 && (
                <div className="space-y-4">
                  <p className="font-medium text-sm">COLOR / <span className="text-muted-foreground uppercase">{selectedColor || product.colors[0].name}</span></p>
                  <div className="flex gap-4">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`w-10 h-10 rounded-full border-2 transition-all p-0.5 ${(selectedColor || product.colors![0].name) === color.name
                          ? "border-primary scale-110"
                          : "border-transparent"
                          }`}
                        title={color.name}
                      >
                        <div className="w-full h-full rounded-full border border-black/10 shadow-inner" style={{ backgroundColor: color.hex }} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes */}
              {product.sizes && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-sm text-foreground">SIZE</p>
                    <button className="text-xs text-primary underline font-medium">Size Guide</button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 rounded-lg border font-medium transition-all text-sm ${selectedSize === size
                          ? "border-primary bg-primary text-primary-foreground shadow-medium"
                          : "border-border hover:border-primary/50 hover:bg-primary/5"
                          }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & Stock */}
              <div className="space-y-4">
                <p className="font-medium text-sm">QUANTITY</p>
                <div className="flex items-center gap-6">
                  <div className="flex items-center border border-border rounded-xl bg-secondary/20 p-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-lg h-10 w-10 hover:bg-background"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="w-10 text-center font-semibold">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-lg h-10 w-10 hover:bg-background"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-sm">
                    {product.inStock ? (
                      <span className="flex items-center gap-1.5 text-green-600 font-medium">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        In Stock & Ready to Ship
                      </span>
                    ) : (
                      <span className="text-destructive font-medium">Out of Stock</span>
                    )}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-6">
                <Button
                  variant="hero"
                  size="lg"
                  className="flex-1 h-14 text-base font-semibold shadow-medium"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                >
                  Add to Bag — {(product.price * quantity).toLocaleString()} TND
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className={`h-14 w-14 p-0 shadow-soft transition-all ${isWishlisted ? "border-primary/50 bg-primary/5" : ""}`}
                  onClick={() => {
                    if (isWishlisted) {
                      removeFromWishlist(product.id);
                    } else {
                      addToWishlist(product);
                    }
                  }}
                >
                  <Heart className={`w-6 h-6 ${isWishlisted ? "fill-primary text-primary" : "text-foreground"}`} />
                </Button>
              </div>

              {/* Shipping & Security */}
              <div className="grid grid-cols-3 gap-6 pt-10 border-t border-border/50">
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-secondary/30 flex items-center justify-center">
                    <Truck className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-[10px] uppercase tracking-wider font-bold">Free Express Shipping</p>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-secondary/30 flex items-center justify-center">
                    <RotateCcw className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-[10px] uppercase tracking-wider font-bold">30-Day Free Returns</p>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-secondary/30 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-[10px] uppercase tracking-wider font-bold">Secure Global Payment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-20 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-3">
                You May Also Like
              </h2>
              <div className="h-1 w-20 bg-primary/20 rounded-full" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </MainLayout>
  );
};

export default ProductDetail;
