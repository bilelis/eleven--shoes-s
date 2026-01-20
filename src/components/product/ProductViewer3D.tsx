import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductViewer3DProps {
  productImage: string;
  productName: string;
}

const ProductViewer3D = ({ productImage, productName }: ProductViewer3DProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState(0);
  const [scale, setScale] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [lastX, setLastX] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setLastX(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const delta = e.clientX - lastX;
    setRotation((prev) => prev + delta * 0.5);
    setLastX(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setLastX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const delta = e.touches[0].clientX - lastX;
    setRotation((prev) => prev + delta * 0.5);
    setLastX(e.touches[0].clientX);
  };

  const resetView = () => {
    setRotation(0);
    setScale(1);
  };

  return (
    <div className="relative w-full h-full min-h-[400px] md:min-h-[500px] bg-gradient-to-br from-secondary via-background to-secondary/50 rounded-3xl overflow-hidden shadow-medium border border-border/50">
      {/* Decorative circles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] border border-border/10 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] border border-primary/5 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] border border-primary/10 rounded-full animate-pulse" />
      </div>

      {/* 3D Product Container */}
      <div
        ref={containerRef}
        className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
        style={{ perspective: "1000px" }}
      >
        <motion.div
          className="relative"
          style={{
            transform: `rotateY(${rotation}deg) scale(${scale})`,
            transformStyle: "preserve-3d",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {/* Shadow */}
          <div
            className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-48 h-6 bg-burgundy/10 rounded-full blur-2xl"
            style={{
              transform: `translateY(${20 + Math.abs(Math.sin(rotation * 0.01) * 10)}px) scaleX(${0.8 + Math.abs(Math.cos(rotation * 0.01) * 0.4)})`,
            }}
          />

          {/* Product Image with 3D effect */}
          <motion.img
            src={productImage}
            alt={productName}
            className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
            style={{
              filter: `brightness(${1 + Math.sin(rotation * 0.02) * 0.1})`,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        </motion.div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 p-1.5 bg-background/60 backdrop-blur-md rounded-full border border-border/50 shadow-soft">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full h-10 w-10 hover:bg-background"
          onClick={() => setScale((s) => Math.max(0.5, s - 0.1))}
        >
          <ZoomOut className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full h-10 w-10 hover:bg-background"
          onClick={resetView}
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full h-10 w-10 hover:bg-background"
          onClick={() => setScale((s) => Math.min(1.5, s + 0.1))}
        >
          <ZoomIn className="w-4 h-4" />
        </Button>
      </div>

      {/* 360 indicator */}
      <div className="absolute top-6 right-6 flex items-center gap-2.5 text-muted-foreground text-xs bg-background/60 backdrop-blur-md px-4 py-2 rounded-full border border-border/50 shadow-soft">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="text-primary"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </motion.div>
        <span className="font-semibold tracking-wider uppercase">Drag to explore</span>
      </div>
    </div>
  );
};

export default ProductViewer3D;
