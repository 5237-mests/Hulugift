import { motion, AnimatePresence } from "framer-motion";
interface GiftAnimationProps {
  giftFlying: boolean;
  giftLanded: boolean;
  giftEmoji: string;
  transition: { type: string; stiffness: number; damping: number };
}

const GiftAnimation = ({
  giftFlying,
  giftLanded,
  giftEmoji,
  transition,
}: GiftAnimationProps) => (
  <AnimatePresence>
    {(giftFlying || giftLanded) && (
      <motion.div
        className="absolute flex flex-col items-center justify-center pointer-events-none"
        initial={{ y: 0, scale: 0 }}
        animate={
          giftFlying
            ? { y: -200, scale: 2, rotate: 720 }
            : { y: -100, scale: 1.5, rotate: 360 }
        }
        whileHover={giftLanded ? { scale: 1.7, rotate: 20, y: -105 } : {}}
        drag={giftLanded}
        dragConstraints={{ top: -150, bottom: -100, left: -100, right: 100 }}
        exit={{ opacity: 0, scale: 1.75, transition: { duration: 0.92 } }}
        transition={transition}
      >
        {/* Surprise message */}
        {giftLanded && (
          <motion.div
            className="mb-4 text-4xl font-black text-indigo-700 bg-white p-3 rounded-xl shadow-xl whitespace-nowrap"
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.59, type: "spring" }}
          >
            🎉 You Got the Gift!
          </motion.div>
        )}

        <span className="text-8xl">{giftEmoji}</span>
      </motion.div>
    )}
  </AnimatePresence>
);

export default GiftAnimation;
