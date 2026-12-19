
import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      className="site-loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
    >
      <motion.div
        className="loader-flower"
        animate={{
          rotate: [0, 12, -12, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        🌸
      </motion.div>
    </motion.div>
  );
}
