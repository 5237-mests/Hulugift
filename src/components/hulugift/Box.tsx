import { AnimatePresence, motion } from "framer-motion";
import React, { useMemo } from "react";
interface AccessibleBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  isOpen: boolean;
  size: number;
  transition: { duration: number };
  showBox: boolean;
}

// Define core colors
const BOX_COLOR = "bg-[#1d4ed8]"; // Deep, vibrant blue (Tailwind blue-700 equivalent)
const BOX_SHADE = "bg-[#1e40af]"; // Darker shade (Tailwind blue-800 equivalent)
const RIBBON_COLOR = "bg-white"; // Pure white ribbon

const AccessibleBox = React.forwardRef<HTMLDivElement, AccessibleBoxProps>(
  (
    { isOpen, size, transition, showBox, onClick, onKeyDown, ...props },
    ref
  ) => {
    const half = size / 2;

    const boxTransform = useMemo(
      () => ({
        initial: `rotateX(-20deg) rotateY(-20deg)`,
        open: `rotateX(-50deg) rotateY(-10deg) translateY(-${size * 0.1}rem)`, // Added slight lift when open
      }),
      [size]
    );

    return (
      <AnimatePresence>
        {showBox && (
          <motion.div
            ref={ref}
            tabIndex={0}
            role="button"
            aria-label="Open gift box"
            aria-pressed={isOpen}
            aria-expanded={isOpen}
            onClick={onClick}
            onKeyDown={onKeyDown}
            className="relative cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:rounded-xl"
            style={{
              width: `${size}rem`,
              height: `${size}rem`,
              transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 1, transform: boxTransform.initial }}
            animate={{
              transform: isOpen ? boxTransform.open : boxTransform.initial,
              transition: {
                type: "spring",
                stiffness: 50,
                damping: 10,
                duration: transition.duration,
              },
            }}
            exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
            {...props}
          >
            <BoxFaces half={half} />
            {/* CORRECTED: We must pass 'half' (size/2) here for the lid to rest on the box. */}
            <Lid half={half} isOpen={isOpen} transition={transition} />
          </motion.div>
        )}
      </AnimatePresence>
    );
  }
);
AccessibleBox.displayName = "AccessibleBox";

// Reusable BoxFaces component (static 3D faces)
interface BoxFacesProps {
  half: number;
}

const BoxFaces = ({ half }: BoxFacesProps) => (
  <>
    {/* Bottom - Darker blue */}
    <div
      className={`absolute w-full h-full ${BOX_SHADE} shadow-xl rounded-b-xl`}
      style={{ transform: `rotateX(90deg) translateZ(-${half}rem)` }}
    />
    {/* Front - Vibrant Blue with White Ribbon Strip */}
    <div
      className={`absolute w-full h-full ${BOX_COLOR} shadow-lg rounded-t-xl`}
      style={{ transform: `translateZ(${half}rem)` }}
    >
      <div
        className={`absolute left-1/2 top-0 w-3 h-full ${RIBBON_COLOR} transform -translate-x-1/2 shadow-lg opacity-90`}
      />
    </div>
    {/* Left - Slightly Darker Blue with White Ribbon Strip for shading */}
    <div
      className={`absolute w-full h-full ${BOX_SHADE} shadow-lg rounded-l-xl`}
      style={{ transform: `rotateY(-90deg) translateZ(${half}rem)` }}
    >
      <div
        className={`absolute left-1/2 top-0 w-3 h-full ${RIBBON_COLOR} transform -translate-x-1/2 shadow-lg opacity-90`}
      />
    </div>
    {/* Right - Slightly Darker Blue with White Ribbon Strip for shading */}
    <div
      className={`absolute w-full h-full ${BOX_SHADE} shadow-lg rounded-r-xl`}
      style={{ transform: `rotateY(90deg) translateZ(${half}rem)` }}
    >
      <div
        className={`absolute left-1/2 top-0 w-3 h-full ${RIBBON_COLOR} transform -translate-x-1/2 shadow-lg opacity-90`}
      />
    </div>
    {/* Back - Darkest Blue with White Ribbon Strip */}
    <div
      className={`absolute w-full h-full ${BOX_SHADE} shadow-lg`}
      style={{ transform: `rotateY(180deg) translateZ(${half}rem)` }}
    >
      <div
        className={`absolute left-1/2 top-0 w-3 h-full ${RIBBON_COLOR} transform -translate-x-1/2 shadow-lg opacity-90`}
      />
    </div>
  </>
);

// Reusable Lid component (top face with ribbon and bow)
interface LidProps {
  half: number;
  isOpen: boolean;
  transition: { duration: number };
}

const Lid = ({ half, isOpen, transition }: LidProps) => (
  <motion.div
    className={`absolute w-full h-full ${BOX_COLOR} shadow-2xl rounded-t-xl border-4 border-white/30 overflow-hidden`}
    style={{
      transformOrigin: "0% 50%", // Rotation origin is the left edge (0% X, 50% Y)
    }}
    // Set the initial (closed) state here
    initial={{
      rotateX: 90, // Stays flat
      rotateY: 0, // No rotation on Y-axis when closed
      y: `-${half}rem`, // Lifts the lid to sit exactly on the top edge of the box body
    }}
    animate={{
      // Keep X-rotation at 90 degrees to maintain the horizontal plane of the lid
      rotateX: 90,
      // Use Y-rotation to swing open to the left side
      rotateY: isOpen ? -110 : 0,
      // Open: Lift higher. Closed: Return to resting height.
      y: isOpen ? `-${half}rem` : `-${half}rem`,
      transition: {
        type: "spring",
        stiffness: 150,
        damping: 15,
        // Closing transition is fast for a snap effect
        duration: isOpen ? 0.6 : 0.1,
        delay: isOpen ? 0.2 : 0, // No delay when closing
      },
    }}
  >
    <Ribbon />
    <Bow />
  </motion.div>
);

// Reusable Ribbon component
const Ribbon = () => (
  <>
    {/* Ribbon horizontal (Increased thickness to 1rem) */}
    <div
      className={`absolute top-1/2 left-0 w-full h-3 ${RIBBON_COLOR} transform -translate-y-1/2 shadow-md`}
    />
    {/* Ribbon vertical (Increased thickness to 1rem) */}
    <div
      className={`absolute left-1/2 top-0 w-3 h-full ${RIBBON_COLOR} transform -translate-x-1/2 shadow-md`}
    />
  </>
);

// Reusable Bow component (SVG bow) - Designed to mimic the smooth, white look
const Bow = () => (
  <div className="absolute top-1/2 left-1/2 w-1/3 h-1/3 transform -translate-x-1/2 -translate-y-1/2 z-10">
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Central Knot */}
      <circle
        cx="50"
        cy="50"
        r="12"
        fill="#e5e7eb"
        stroke="#d1d5db"
        strokeWidth="2"
      />

      {/* Left Loop - White with subtle shading */}
      <path
        d="M50 40 C 20 10, 10 30, 30 50 C 10 70, 20 90, 50 60 Z"
        fill="#ffffff"
        stroke="#f3f4f6"
        strokeWidth="1.5"
        style={{ filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.2))" }}
      />

      {/* Right Loop - White with subtle shading */}
      <path
        d="M50 40 C 80 10, 90 30, 70 50 C 90 70, 80 90, 50 60 Z"
        fill="#ffffff"
        stroke="#f3f4f6"
        strokeWidth="1.5"
        style={{ filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.2))" }}
      />

      {/* Tail Left (New: Added the dangling tails) */}
      <path
        d="M45 60 L35 90 L50 85 Z"
        fill="#ffffff"
        stroke="#f3f4f6"
        strokeWidth="1.5"
        opacity={0.9}
      />
      {/* Tail Right (New: Added the dangling tails) */}
      <path
        d="M55 60 L65 90 L50 85 Z"
        fill="#ffffff"
        stroke="#f3f4f6"
        strokeWidth="1.5"
        opacity={0.9}
      />
    </svg>
  </div>
);

export default AccessibleBox;
