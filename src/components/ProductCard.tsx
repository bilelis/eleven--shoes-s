import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  isNew?: boolean;
}

const ProductCard = ({ name, price, category, image, isNew }: ProductCardProps) => {
  return (
    <div className="group relative">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-secondary/50 mb-4">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* New Badge */}
        {isNew && (
          <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-medium tracking-wide uppercase px-3 py-1.5 rounded-full">
            New
          </span>
        )}
        
        {/* Quick Add Button */}
        <div className="absolute bottom-4 left-4 right-4">
          <Button 
            variant="quick-add" 
            className="w-full backdrop-blur-sm bg-background/80 text-foreground hover:bg-background"
          >
            <Plus className="w-4 h-4 mr-1" />
            Quick Add
          </Button>
        </div>
      </div>
      
      {/* Product Info */}
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{category}</p>
        <h3 className="font-serif text-lg font-medium text-foreground group-hover:text-primary transition-colors">
          {name}
        </h3>
        <p className="text-base font-semibold text-foreground">
          {price.toLocaleString("fr-TN")} TND
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
