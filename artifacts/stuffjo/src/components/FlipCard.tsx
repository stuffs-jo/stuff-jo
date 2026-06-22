import React, { useState } from "react";
import { RotateCcw } from "lucide-react";

interface FlipCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  onCardClick?: () => void;
  className?: string;
}

export function FlipCard({ front, back, onCardClick, className = "" }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  const isMobile = () => window.matchMedia("(hover: none)").matches;

  const handleMouseEnter = () => {
    if (!isMobile()) setFlipped(true);
  };

  const handleMouseLeave = () => {
    if (!isMobile()) setFlipped(false);
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onCardClick?.();
  };

  return (
    <div
      className={`relative ${className}`}
      style={{ perspective: 1100 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      <div
        style={{
          transformStyle: "preserve-3d",
          transition: "transform 0.45s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          position: "relative",
          width: "100%",
          height: "100%",
        }}
      >
        {/* Front face */}
        <div
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
          className="absolute inset-0 w-full h-full"
        >
          {front}
          {/* Mobile tap button — toggles to back */}
          {!flipped && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                setFlipped(true);
              }}
              aria-label="Reveal specs"
              className="md:hidden absolute bottom-3 ltr:right-3 rtl:left-3 w-8 h-8 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow flex items-center justify-center text-gray-500 hover:text-primary transition-colors z-10"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Back face */}
        <div
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          className="absolute inset-0 w-full h-full"
        >
          {back}
          {/* Mobile tap button — returns to front */}
          {flipped && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                setFlipped(false);
              }}
              aria-label="Back to product"
              className="md:hidden absolute bottom-3 ltr:right-3 rtl:left-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm shadow flex items-center justify-center text-white/70 hover:text-white transition-colors z-10"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ModalFlipCard — kept for future use */
interface ModalFlipCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
}

export function ModalFlipCard({ front, back, className = "" }: ModalFlipCardProps) {
  const [flipped, setFlipped] = useState(false);
  const isMobile = () => window.matchMedia("(hover: none)").matches;

  return (
    <div
      className={`relative cursor-pointer select-none ${className}`}
      style={{ perspective: 1100 }}
      onMouseEnter={() => { if (!isMobile()) setFlipped(true); }}
      onMouseLeave={() => { if (!isMobile()) setFlipped(false); }}
      onClick={() => setFlipped((f) => !f)}
    >
      <div
        style={{
          transformStyle: "preserve-3d",
          transition: "transform 0.45s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          position: "relative",
          width: "100%",
          height: "100%",
        }}
      >
        <div
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
          className="absolute inset-0 w-full h-full"
        >
          {front}
        </div>
        <div
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          className="absolute inset-0 w-full h-full"
        >
          {back}
        </div>
      </div>
    </div>
  );
}
