import { motion } from 'framer-motion';

export default function Sticker({ label, color = 'sky', rotate = 0 }) {
  return (
    <motion.div
      className={`sticker sticker--${color}`}
      style={{ '--r': `${rotate}deg` }}
      whileHover={{ rotate: rotate + (rotate >= 0 ? 6 : -6), scale: 1.08, y: -3 }}
      transition={{ type: 'spring', stiffness: 300, damping: 12 }}
    >
      {label}
    </motion.div>
  );
}
