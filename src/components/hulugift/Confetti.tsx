import { motion } from "framer-motion";

interface ConfettiProps {
  isOpen: boolean;
  confettiColors: string[];
}

export const Confetti = ({ isOpen, confettiColors }: ConfettiProps) =>
  isOpen ? (
    <>
      {confettiColors.map((color, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            backgroundColor: color,
            left: `${Math.random() * 100}%`, // Random horizontal start across width
          }}
          initial={{
            y: -300, // Start well above the container (top of "screen" relative to box)
            x: 0,
            opacity: 0, // Fade in as they start falling
            rotate: 0,
          }}
          animate={{
            y: 400, // Fall down past the box
            x: (Math.random() - 0.5) * 100, // Gentle sway left/right
            opacity: [0, 1, 0], // Fade in, peak, fade out
            rotate: Math.random() * 360, // Tumble rotation
          }}
          transition={{
            duration: 2 + Math.random() * 3, // Varied fall times for layering
            ease: "easeInOut",
            delay: Math.random() * 0.5, // Staggered start
          }}
        />
      ))}
    </>
  ) : null;

export default Confetti;
