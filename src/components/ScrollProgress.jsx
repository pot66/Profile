import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * GPU-accelerated reading progress bar pinned to the top edge of the navbar.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-[#7657E8] via-[#A78BFA] to-[#38BDF8]"
    />
  );
}
