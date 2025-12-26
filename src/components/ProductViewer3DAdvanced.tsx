import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductViewer3DAdvancedProps {
  productImage: string;
  productName: string;
}

const ProductViewer3DAdvanced = ({ productImage, productName }: ProductViewer3DAdvancedProps) => {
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
    <div className="relative w-full h-full min-h-[400px] md:min-h-[500px] bg-gradient-to-br from-secondary via-background to-secondary/50 rounded-3xl overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] border border-border/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] border border-primary/10 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] border border-primary/20 rounded-full animate-pulse" />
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
          transition={{ type: "spring", stiffness: 300 }}
        >
          {/* Shadow */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-4 bg-foreground/10 rounded-full blur-xl"
            style={{
              transform: `translateY(${20 + Math.abs(Math.sin(rotation * 0.01) * 10)}px) scaleX(${0.8 + Math.abs(Math.cos(rotation * 0.01) * 0.4)})`,
            }}
          />
          
          {/* Product Image with 3D effect */}
          <motion.img
            src={productImage}
            alt={productName}
            className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-2xl"
            style={{
              filter: `brightness(${1 + Math.sin(rotation * 0.02) * 0.1})`,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
        <Button
          variant="glass"
          size="icon"
          className="rounded-full"
          onClick={() => setScale((s) => Math.max(0.5, s - 0.1))}
        >
          <ZoomOut className="w-4 h-4" />
        </Button>
        <Button
          variant="glass"
          size="icon"
          className="rounded-full"
          onClick={resetView}
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
        <Button
          variant="glass"
          size="icon"
          className="rounded-full"
          onClick={() => setScale((s) => Math.min(1.5, s + 0.1))}
        >
          <ZoomIn className="w-4 h-4" />
        </Button>
      </div>

      {/* 360 indicator */}
      <div className="absolute top-4 right-4 flex items-center gap-2 text-muted-foreground text-sm bg-background/50 backdrop-blur-sm px-3 py-1.5 rounded-full">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        >
          <RotateCcw className="w-4 h-4" />
        </motion.div>
        <span className="font-medium">Drag to rotate</span>
      </div>
    </div>
  );
};

export default ProductViewer3DAdvanced;
