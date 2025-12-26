import { useEffect, useRef } from "react";

const ProductViewer3D = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    let rotation = 0;
    let animationId: number;

    const drawBag = () => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;
      const centerX = width / 2;
      const centerY = height / 2;

      ctx.clearRect(0, 0, width, height);

      // Calculate 3D effect based on rotation
      const skew = Math.sin(rotation) * 0.15;
      const scale = 0.85 + Math.abs(Math.cos(rotation)) * 0.15;
      
      ctx.save();
      ctx.translate(centerX, centerY);

      // Shadow
      ctx.fillStyle = "rgba(74, 14, 14, 0.1)";
      ctx.beginPath();
      ctx.ellipse(0, 100 * scale, 80 * scale, 15, 0, 0, Math.PI * 2);
      ctx.fill();

      // Bag body
      const bagWidth = 140 * scale;
      const bagHeight = 120 * scale;
      
      ctx.transform(1, 0, skew, 1, 0, 0);
      
      // Main bag body - burgundy gradient
      const gradient = ctx.createLinearGradient(-bagWidth/2, -bagHeight/2, bagWidth/2, bagHeight/2);
      gradient.addColorStop(0, "#5A1818");
      gradient.addColorStop(0.5, "#4A0E0E");
      gradient.addColorStop(1, "#3A0A0A");
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.roundRect(-bagWidth/2, -bagHeight/2 + 20, bagWidth, bagHeight, 8);
      ctx.fill();

      // Flap
      ctx.fillStyle = "#4A0E0E";
      ctx.beginPath();
      ctx.roundRect(-bagWidth/2, -bagHeight/2 + 20, bagWidth, bagHeight * 0.4, [8, 8, 0, 0]);
      ctx.fill();

      // Gold clasp
      ctx.fillStyle = "#D4AF37";
      ctx.shadowColor = "rgba(212, 175, 55, 0.4)";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.roundRect(-15, 10, 30, 25, 3);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Handle
      ctx.strokeStyle = "#4A0E0E";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-40, -bagHeight/2 + 20);
      ctx.quadraticCurveTo(-40, -bagHeight/2 - 30, 0, -bagHeight/2 - 40);
      ctx.quadraticCurveTo(40, -bagHeight/2 - 30, 40, -bagHeight/2 + 20);
      ctx.stroke();

      // Highlight
      ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
      ctx.beginPath();
      ctx.roundRect(-bagWidth/2 + 10, -bagHeight/2 + 30, bagWidth * 0.3, bagHeight * 0.6, 4);
      ctx.fill();

      ctx.restore();

      rotation += 0.01;
      animationId = requestAnimationFrame(drawBag);
    };

    drawBag();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[300px] md:min-h-[400px] flex items-center justify-center">
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-gradient-radial from-secondary/50 to-transparent opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-80 md:h-80 border border-border/30 rounded-full animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 md:w-64 md:h-64 border border-primary/20 rounded-full" />
      
      <canvas
        ref={canvasRef}
        className="w-full h-full max-w-[400px] max-h-[400px]"
        style={{ aspectRatio: "1/1" }}
      />
      
      {/* 360 indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-muted-foreground text-sm">
        <svg className="w-4 h-4 animate-spin" style={{ animationDuration: "3s" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
        <span className="font-medium">360° View</span>
      </div>
    </div>
  );
};

export default ProductViewer3D;
