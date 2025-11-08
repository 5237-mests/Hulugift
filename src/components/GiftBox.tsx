import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import AccessibleBox from "./hulugift/Box";
import GiftAnimation from "./hulugift/GiftAnimation";

interface GiftBoxProps {
  isOpen: boolean;
  onClick: () => void;
  onOpen?: () => void;
  giftEmoji?: string;
}

// Main GiftBox component - orchestrates state and composition
const GiftBox = ({
  isOpen,
  onClick,
  onOpen,
  giftEmoji = "⭐", // Changed default to fit a surprise
}: GiftBoxProps) => {
  const prefersReducedMotion = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const prevIsOpenRef = useRef(false);

  const [showBox, setShowBox] = useState(true);
  const [giftFlying, setGiftFlying] = useState(false);
  const [giftLanded, setGiftLanded] = useState(false);

  const size = 16;
  // const half = size / 2;
  const transition = prefersReducedMotion
    ? { duration: 0.3 }
    : { duration: 0.6 };

  // Handle box open/close logic
  useEffect(() => {
    if (isOpen && !prevIsOpenRef.current) {
      if (onOpen) onOpen();
      // NEW: Play sound when the box opens
    }
    prevIsOpenRef.current = isOpen;

    if (!isOpen) {
      // Immediate reset of gift state when closing the box
      setShowBox(true);
      setGiftFlying(false);
      setGiftLanded(false);
    }
  }, [isOpen, onOpen]);

  // Start gift flying when box opens
  useEffect(() => {
    if (isOpen) {
      setGiftFlying(true);
      const timer = setTimeout(() => {
        setGiftFlying(false);
        setGiftLanded(true);
        // Keep the box visible for a smoother transition instead of hiding it instantly
        // setShowBox(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Keydown to open box
  const handleKeyDown = (e) => {
    if (["Enter", " "].includes(e.key)) {
      e.preventDefault();
      onClick();
    }
  };

  // Focus box on mount
  useEffect(() => {
    // Only focus if the box is visible and not yet open
    if (boxRef.current && !isOpen) boxRef.current.focus();
  }, [isOpen]);

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <div
        className="relative flex items-center justify-center mb-4"
        style={{ perspective: 1200 }}
      >
        <AccessibleBox
          ref={boxRef}
          onClick={onClick}
          onKeyDown={handleKeyDown}
          isOpen={isOpen}
          size={size}
          transition={transition}
          showBox={showBox}
        />

        <GiftAnimation
          giftFlying={giftFlying}
          giftLanded={giftLanded}
          giftEmoji={giftEmoji}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        />
      </div>
    </div>
  );
};

export default GiftBox;
