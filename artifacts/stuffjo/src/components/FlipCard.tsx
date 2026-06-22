import React, { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

interface FlipCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  onCardClick?: () => void;
  className?: string;
}

export function FlipCard({ front, back, onCardClick, className = "" }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isMobile = () => window.matchMedia("(hover: none)").matches;

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const startAutoFlipBack = () => {
    clearTimer();
    timerRef.current = setTimeout(() => setFlipped(false), 7000);
  };

  const flipToBack = () => {
    setFlipped(true);
  };

  const flipToFront = () => {
    clearTimer();
    setFlipped(false);
  };

  useEffect(() => () => clearTimer(), []);

  const handleMouseEnter = () => {
    if (!isMobile()) { clearTimer(); flipToBack(); }
  };

  const handleMouseLeave = () => {
    if (!isMobile()) startAutoFlipBack();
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
          transition: "transform 0.55s cubic-bezier(0.4, 0, 0.2, 1)",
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
          {!flipped && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                clearTimer();
                flipToBack();
                startAutoFlipBack();
              }}
              aria-label="Flip card"
              className="md:hidden absolute bottom-3 ltr:right-3 rtl:left-3 w-8 h-8 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow flex items-center justify-center text-gray-500 hover:text-primary transition-colors z-10"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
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

interface ModalFlipCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
}

export function ModalFlipCard({ front, back, className = "" }: ModalFlipCardProps) {
  const [flipped, setFlipped] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const startAutoFlipBack = () => {
    clearTimer();
    timerRef.current = setTimeout(() => setFlipped(false), 7000);
  };

  const flip = () => {
    if (!flipped) {
      setFlipped(true);
      startAutoFlipBack();
    } else {
      clearTimer();
      setFlipped(false);
    }
  };

  useEffect(() => () => clearTimer(), []);

  return (
    <div
      className={`relative cursor-pointer select-none ${className}`}
      style={{ perspective: 1100 }}
      onMouseEnter={() => {
        if (!window.matchMedia("(hover: none)").matches && !flipped) {
          setFlipped(true);
          startAutoFlipBack();
        }
      }}
      onMouseLeave={() => {
        if (!window.matchMedia("(hover: none)").matches) startAutoFlipBack();
      }}
      onClick={flip}
    >
      <div
        style={{
          transformStyle: "preserve-3d",
          transition: "transform 0.55s cubic-bezier(0.4, 0, 0.2, 1)",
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
