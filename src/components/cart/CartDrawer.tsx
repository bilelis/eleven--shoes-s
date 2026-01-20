import { X, Minus, Plus, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { Link } from "react-router-dom";

const CartDrawer = () => {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-[100]"
            onClick={() => setIsCartOpen(false)}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-background z-[101] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-border background/80 backdrop-blur-md sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-semibold">Shopping Bag</h2>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{totalItems} Boutique Items</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-secondary" onClick={() => setIsCartOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-8 py-6 space-y-8">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="w-24 h-24 rounded-full bg-secondary/30 flex items-center justify-center mb-6">
                    <ShoppingBag className="w-10 h-10 text-muted-foreground/30" />
                  </div>
                  <h3 className="font-serif text-2xl mb-4">Your bag is empty</h3>
                  <p className="text-muted-foreground max-w-[240px] mb-8 leading-relaxed">
                    Explore our collection and find the perfect pieces for your style.
                  </p>
                  <Button variant="hero" size="lg" className="rounded-full px-10" onClick={() => setIsCartOpen(false)} asChild>
                    <Link to="/shop">Shop Collection</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-8">
                  {items.map((item, idx) => (
                    <motion.div
                      key={`${item.id}-${item.size}`}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex gap-5 group"
                    >
                      <div className="w-24 h-32 rounded-2xl overflow-hidden bg-secondary/50 flex-shrink-0 relative shadow-soft">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="flex-1 flex flex-col py-1">
                        <div className="flex justify-between items-start mb-1">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">{item.category}</p>
                            <h3 className="font-serif font-semibold text-lg hover:text-primary transition-colors cursor-pointer">{item.name}</h3>
                            {item.size && (
                              <span className="inline-block px-2.5 py-1 bg-secondary text-[10px] font-bold rounded-md mt-2">
                                SIZE: {item.size}
                              </span>
                            )}
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full"
                            onClick={() => removeFromCart(item.id, item.size)}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>

                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center bg-secondary/30 rounded-lg p-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 rounded-md hover:bg-background"
                              onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 rounded-md hover:bg-background"
                              onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>
                          <p className="font-serif font-bold text-lg">
                            {(item.price * item.quantity).toLocaleString()} <span className="text-[10px]">TND</span>
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-8 py-8 border-t border-border space-y-6 bg-secondary/10">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="text-sm font-medium">Subtotal</span>
                    <span className="font-medium">{totalPrice.toLocaleString()} TND</span>
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="text-sm font-medium">Delivery</span>
                    <span className="text-xs uppercase font-bold text-green-600">Calculated later</span>
                  </div>
                  <div className="flex items-center justify-between text-xl pt-2 border-t border-border/50">
                    <span className="font-serif font-semibold">Grand Total</span>
                    <span className="font-serif font-bold text-primary">{totalPrice.toLocaleString()} TND</span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <Button variant="hero" className="w-full h-14 text-base font-bold shadow-medium group" size="lg" asChild>
                    <Link to="/checkout" onClick={() => setIsCartOpen(false)}>
                      Checkout Securely
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full h-12 rounded-xl"
                    onClick={() => setIsCartOpen(false)}
                    asChild
                  >
                    <Link to="/shop">Continue Browsing</Link>
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
